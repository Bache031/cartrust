import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

/*
 * Vehicle lookup — 3 levels with permanent Supabase cache:
 * 1. Supabase vehicles_cache (instant, free, grows over time)
 * 2. Biluppgifter.se API (if key is set)
 * 3. car.info JSON API (free, rate limited)
 *
 * Every successful lookup is saved to vehicles_cache permanently.
 * Over time, the database builds itself — no external API needed for repeat lookups.
 */

const API_KEY = process.env.BILUPPGIFTER_API_KEY;

// ── Level 1: Check our own database ──
async function checkCache(reg: string) {
  const supabase = createServiceClient();
  const { data } = await supabase
    .from("vehicles_cache")
    .select("*")
    .eq("reg", reg)
    .single();

  if (!data) return null;

  return {
    mode: "cached",
    source: data.source || "cache",
    reg: reg.length === 6 ? `${reg.slice(0, 3)} ${reg.slice(3)}` : reg,
    make: data.make,
    model: data.model,
    year: data.year,
    fuel: data.fuel,
    power: data.power,
    transmission: data.transmission,
    color: data.color,
    weight: data.weight,
    mileage: data.mileage,
    status: data.status || "I trafik",
    engineSize: data.engine_size,
    co2: data.co2,
    nextInspection: data.next_inspection,
    vin: null,
    totalWeight: null,
    owners: null,
  };
}

// ── Save to our database ──
async function saveToCache(reg: string, data: Record<string, unknown>, source: string) {
  const supabase = createServiceClient();
  await supabase.from("vehicles_cache").upsert({
    reg,
    make: data.make || null,
    model: data.model || null,
    year: data.year || null,
    fuel: data.fuel || null,
    power: data.power || null,
    transmission: data.transmission || null,
    color: data.color || null,
    weight: data.weight || null,
    mileage: data.mileage || null,
    status: data.status || null,
    engine_size: data.engineSize || null,
    co2: data.co2 || null,
    next_inspection: data.nextInspection || null,
    source,
    updated_at: new Date().toISOString(),
  }, { onConflict: "reg" });
}

// ── Level 2: Biluppgifter.se (paid) ──
async function fetchBiluppgifter(reg: string) {
  if (!API_KEY) return null;
  try {
    const res = await fetch(
      `https://api.biluppgifter.se/api/v1/vehicle/regno/${encodeURIComponent(reg)}`,
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    );
    if (!res.ok) return null;
    const d = await res.json();
    return {
      mode: "live", source: "biluppgifter",
      reg: d.registration_number || reg,
      make: d.make, model: d.model, year: d.model_year,
      fuel: d.fuel, power: d.power_hp ? `${d.power_hp} hk` : null,
      mileage: d.mileage, color: d.color, vin: d.vin,
      status: d.status, nextInspection: d.next_inspection_date,
      transmission: null, engineSize: null, co2: null,
      weight: null, totalWeight: null, owners: null,
    };
  } catch { return null; }
}

// ── Level 3: car.info JSON API (free) ──
async function fetchCarInfo(reg: string) {
  try {
    const res = await fetch(
      `https://www.car.info/sv-se/valuation/getdata?license_plate=${encodeURIComponent(reg)}&license_code=S`,
      {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "application/json, text/javascript, */*; q=0.01",
          "X-Requested-With": "XMLHttpRequest",
          "Referer": "https://www.car.info/sv-se/",
        },
      }
    );
    if (!res.ok) return null;

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("json")) return null;

    const d = await res.json();
    if (!d.success || !d.name) return null;

    const parts = d.name.split(",").map((s: string) => s.trim());
    const mainPart = parts[0] || "";
    const hkPart = parts.find((p: string) => p.includes("hk")) || "";
    const yearPart = parts[parts.length - 1] || "";

    const words = mainPart.split(" ");
    const make = words[0] || "";
    const model = words.slice(1).join(" ");
    const power = hkPart || null;
    const yearMatch = yearPart.match(/\d{4}/);
    const year = yearMatch ? parseInt(yearMatch[0]) : null;

    const modelLower = model.toLowerCase();
    let fuel = "Bensin";
    if (modelLower.match(/d[3-5]|tdi|cdi|dci|\bd\d/) || modelLower.includes("diesel")) fuel = "Diesel";
    else if (modelLower.includes("hybrid") || modelLower.includes("phev")) fuel = "Hybrid";
    else if (modelLower.includes("electric") || modelLower.includes("ev") || modelLower.includes("bev")) fuel = "El";

    let transmission = null;
    if (modelLower.match(/automat|geartronic|aut|dct|tiptronic|steptronic|aisin/)) transmission = "Automat";
    else if (modelLower.match(/manuell|man/)) transmission = "Manuell";

    const formatted = reg.length === 6 ? `${reg.slice(0, 3)} ${reg.slice(3)}` : reg;

    return {
      mode: "live", source: "car.info",
      reg: formatted, make, model, year, fuel, power, transmission,
      mileage: d.mileage || null, status: "I trafik",
      color: null, vin: null, weight: null, totalWeight: null,
      co2: null, owners: null, engineSize: null, nextInspection: null,
    };
  } catch { return null; }
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ reg: string }> }
) {
  const { reg } = await params;
  const clean = reg.replace(/[\s-]/g, "").toUpperCase();

  if (!clean || clean.length < 5) {
    return NextResponse.json({ error: "Ange ett giltigt registreringsnummer" }, { status: 400 });
  }

  // 1. Check our own database first (instant, free)
  const cached = await checkCache(clean);
  if (cached) return NextResponse.json(cached);

  // 2. Biluppgifter.se (paid, best data)
  const biluppgifter = await fetchBiluppgifter(clean);
  if (biluppgifter) {
    await saveToCache(clean, biluppgifter, "biluppgifter");
    return NextResponse.json(biluppgifter);
  }

  // 3. car.info (free, rate limited)
  const carInfo = await fetchCarInfo(clean);
  if (carInfo) {
    await saveToCache(clean, carInfo, "car.info");
    return NextResponse.json(carInfo);
  }

  return NextResponse.json({
    error: "Fordonet hittades inte. Försök igen om en stund."
  }, { status: 404 });
}
