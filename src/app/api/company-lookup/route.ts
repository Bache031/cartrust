import { NextRequest, NextResponse } from "next/server";

/*
 * Swedish company search via FöretagsAPI.se (free, data from Bolagsverket + SCB)
 * Search by company name or org number — returns name, org nr, address, city etc.
 */

const FORETAGSAPI_URL = "https://data.foretagsapi.se/v1/search";

interface ForetagsApiCompany {
  name: string;
  orgNumber: string;
  legalForm: string;
  postalAddress?: { street?: string; city?: string; postalCode?: string };
  registrationDate?: string;
  deregistrationDate?: string | null;
  businessDescription?: string;
}

const legalFormMap: Record<string, string> = {
  "AB-ORGFO": "Aktiebolag",
  "HB-ORGFO": "Handelsbolag",
  "KB-ORGFO": "Kommanditbolag",
  "EF-ORGFO": "Enskild firma",
  "EK-ORGFO": "Ekonomisk förening",
};

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim();
  if (!q || q.length < 2) return NextResponse.json({ companies: [] });

  try {
    const clean = q.replace(/\D/g, "");
    const isOrgNumber = clean.length === 10;

    const body = isOrgNumber ? { org_number: clean } : { q, limit: 8 };

    const res = await fetch(FORETAGSAPI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return NextResponse.json({ companies: [] });

    const data = await res.json();

    const companies = (data.companies || [])
      .filter((c: ForetagsApiCompany) => !c.deregistrationDate)
      .map((c: ForetagsApiCompany) => ({
        name: c.name,
        orgNumber: c.orgNumber ? `${c.orgNumber.slice(0, 6)}-${c.orgNumber.slice(6)}` : "",
        orgNumberClean: c.orgNumber,
        companyType: legalFormMap[c.legalForm] || c.legalForm || "Okänd",
        address: c.postalAddress?.street || "",
        city: c.postalAddress?.city || "",
        zipCode: c.postalAddress?.postalCode || "",
      }));

    return NextResponse.json({ companies });
  } catch {
    return NextResponse.json({ companies: [] });
  }
}
