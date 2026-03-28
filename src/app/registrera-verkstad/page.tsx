"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { MekkaWordmark } from "@/components/MekkaLogo";

interface Company {
  name: string;
  orgNumber: string;
  orgNumberClean: string;
  companyType: string;
  address: string;
  city: string;
  zipCode: string;
}

const serviceOptions = ["Service & underhåll", "Bromsar", "Däck & hjul", "Oljebyte", "AC-service", "Besiktning", "Motordiagnos", "Lackering"];
const plans = [
  { id: "start", name: "Start", price: "Gratis", provision: "12%", desc: "3 kategorier, 10 offerter/mån" },
  { id: "plus", name: "Plus", price: "695 kr/mån", provision: "8%", desc: "6 kategorier, obegränsade offerter" },
  { id: "pro", name: "Pro", price: "1 295 kr/mån", provision: "5%", desc: "Alla kategorier, prioriterad" },
  { id: "enterprise", name: "Enterprise", price: "2 995 kr/mån", provision: "0%", desc: "Fast pris, ingen provision" },
];

export default function RegisterWorkshopPage() {
  const router = useRouter();

  // Company search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Company[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selected, setSelected] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Form data
  const [company, setCompany] = useState({ name: "", orgNumber: "", companyType: "", address: "", zipCode: "", city: "" });
  const [contact, setContact] = useState({ name: "", email: "", phone: "", password: "" });
  const [services, setServices] = useState<string[]>([]);
  const [plan, setPlan] = useState("start");
  const [terms, setTerms] = useState(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // Close dropdown on click outside
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowResults(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const searchCompanies = useCallback(async (query: string) => {
    if (query.length < 2) { setSearchResults([]); setShowResults(false); return; }
    setSearching(true);
    try {
      const res = await fetch(`/api/company-lookup?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setSearchResults(data.companies || []);
      setShowResults(true);
    } catch { setSearchResults([]); }
    setSearching(false);
  }, []);

  function handleSearchInput(value: string) {
    setSearchQuery(value);
    setSelected(false);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => searchCompanies(value), 300);
  }

  function selectCompany(c: Company) {
    setCompany({ name: c.name, orgNumber: c.orgNumber, companyType: c.companyType, address: c.address, zipCode: c.zipCode, city: c.city });
    setSearchQuery(c.name);
    setShowResults(false);
    setSelected(true);
  }

  function toggleService(s: string) {
    setServices((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!terms || !company.name || !contact.email || !contact.password) return;

    setSubmitting(true);
    setServerError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          password: contact.password,
          role: "workshop",
          workshopData: {
            name: company.name,
            org_number: company.orgNumber,
            address: company.address,
            zip_code: company.zipCode,
            city: company.city,
            services,
            plan,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          setServerError("E-postadressen är redan registrerad");
        } else {
          setServerError(data.error || "Något gick fel, försök igen");
        }
        setSubmitting(false);
        return;
      }

      // Sign in client-side so cookies are set
      const supabase = createClient();
      await supabase.auth.signInWithPassword({
        email: contact.email,
        password: contact.password,
      });

      // If paid plan, redirect to Stripe Checkout
      if (plan !== "start" && data.workshop?.id) {
        const stripeRes = await fetch("/api/stripe/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan, workshopId: data.workshop.id, email: contact.email }),
        });
        const stripeData = await stripeRes.json();
        if (stripeData.url) {
          window.location.href = stripeData.url;
          return;
        }
      }

      router.push("/verkstad/dashboard");
    } catch {
      setServerError("Något gick fel, försök igen");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-5 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <MekkaWordmark className="text-[15px] text-foreground" />
          </a>
          <a href="/logga-in" className="text-xs text-muted hover:text-foreground transition-colors">Har redan konto? Logga in</a>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-5 py-8">
        <h1 className="text-xl font-bold text-center mb-1">Registrera din verkstad</h1>
        <p className="text-sm text-muted text-center mb-6">Sök på ditt företagsnamn — vi fyller i uppgifterna automatiskt.</p>

        {serverError && (
          <div className="mb-5 px-3 py-2 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Company search */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h2 className="text-sm font-bold mb-3">Företagsuppgifter</h2>

            <div ref={searchRef} className="relative mb-4">
              <label className="text-xs font-medium text-muted uppercase tracking-wide">Sök företag</label>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Skriv företagsnamn eller org.nummer..."
                  className="w-full h-11 px-3 pr-10 rounded-md border border-gray-200 text-sm outline-none focus:border-primary"
                />
                {searching && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                {selected && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                )}
              </div>

              {/* Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                  {searchResults.map((c, i) => (
                    <button
                      key={c.orgNumberClean || i}
                      type="button"
                      onClick={() => selectCompany(c)}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 cursor-pointer"
                    >
                      <div className="text-sm font-medium text-foreground">{c.name}</div>
                      <div className="text-xs text-muted mt-0.5">
                        {c.orgNumber} &middot; {c.companyType} &middot; {c.city}
                      </div>
                      {c.address && <div className="text-xs text-muted">{c.address}, {c.zipCode} {c.city}</div>}
                    </button>
                  ))}
                </div>
              )}
              {showResults && searchResults.length === 0 && !searching && searchQuery.length >= 2 && (
                <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center text-sm text-muted">
                  Inget företag hittades. Fyll i uppgifterna manuellt nedan.
                </div>
              )}
            </div>

            {/* Auto-filled fields */}
            {selected && (
              <div className="p-3 bg-accent/5 border border-accent/10 rounded-lg mb-4">
                <div className="text-xs text-accent font-medium mb-1">Uppgifter hämtade automatiskt</div>
                <div className="text-sm font-semibold">{company.name}</div>
                <div className="text-xs text-muted mt-0.5">{company.orgNumber} &middot; {company.companyType}</div>
                {company.address && <div className="text-xs text-muted">{company.address}, {company.zipCode} {company.city}</div>}
              </div>
            )}

            {/* Manual fields if not selected */}
            {!selected && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Verkstadsnamn</label>
                  <input type="text" value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} required
                    className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Organisationsnummer</label>
                  <input type="text" value={company.orgNumber} onChange={(e) => setCompany({ ...company, orgNumber: e.target.value })} placeholder="XXXXXX-XXXX" required
                    className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">Adress</label>
                  <input type="text" value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })}
                    className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Postnummer</label>
                    <input type="text" value={company.zipCode} onChange={(e) => setCompany({ ...company, zipCode: e.target.value })}
                      className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted uppercase tracking-wide">Ort</label>
                    <input type="text" value={company.city} onChange={(e) => setCompany({ ...company, city: e.target.value })}
                      className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Contact person */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h2 className="text-sm font-bold mb-3">Kontaktperson</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Namn</label>
                <input type="text" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} required
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">E-post</label>
                <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} required
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Telefon</label>
                <input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} required
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted uppercase tracking-wide">Lösenord (minst 8 tecken)</label>
                <input type="password" value={contact.password} onChange={(e) => setContact({ ...contact, password: e.target.value })} required minLength={8}
                  placeholder="Välj ett lösenord"
                  className="mt-1 w-full h-10 px-3 border border-gray-200 rounded-md text-sm outline-none focus:border-primary" />
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h2 className="text-sm font-bold mb-3">Vilka tjänster erbjuder ni?</h2>
            <div className="grid grid-cols-2 gap-2">
              {serviceOptions.map((s) => (
                <label key={s} className="flex items-center gap-2 p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <input type="checkbox" checked={services.includes(s)} onChange={() => toggleService(s)} className="w-4 h-4 accent-accent" />
                  <span className="text-xs font-medium">{s}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Plan */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h2 className="text-sm font-bold mb-3">Välj abonnemang</h2>
            <div className="space-y-2">
              {plans.map((p) => (
                <label key={p.id} className={`flex items-center justify-between p-3 rounded-md border cursor-pointer transition-colors ${plan === p.id ? "border-accent bg-accent/5" : "border-gray-200 hover:bg-gray-50"}`}>
                  <div className="flex items-center gap-2.5">
                    <input type="radio" name="plan" checked={plan === p.id} onChange={() => setPlan(p.id)} className="accent-accent" />
                    <div>
                      <div className="text-sm font-semibold">{p.name} <span className="font-normal text-muted">— {p.price}</span></div>
                      <div className="text-xs text-muted">{p.desc} &middot; {p.provision} provision</div>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2.5 cursor-pointer px-1">
            <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="w-4 h-4 accent-accent mt-0.5" />
            <span className="text-xs text-muted leading-relaxed">
              Jag godkänner <a href="/villkor" className="text-primary hover:underline">användarvillkoren</a> och <a href="/integritetspolicy" className="text-primary hover:underline">integritetspolicyn</a>.
            </span>
          </label>

          {/* Validation hints */}
          {(!company.name || !contact.email || !contact.password || contact.password.length < 8 || !terms) && (
            <div className="text-xs text-red-500 space-y-1 bg-red-50 border border-red-100 rounded-lg p-3">
              {!company.name && <p>Verkstadsnamn saknas — sök eller fyll i manuellt ovan.</p>}
              {!contact.email && <p>E-postadress saknas.</p>}
              {!contact.password && <p>Lösenord saknas.</p>}
              {contact.password && contact.password.length < 8 && <p>Lösenordet måste vara minst 8 tecken (nu {contact.password.length}).</p>}
              {!terms && <p>Du måste godkänna villkoren.</p>}
            </div>
          )}

          <button
            type="submit"
            disabled={!terms || !company.name || !contact.email || !contact.password || contact.password.length < 8 || submitting}
            className="w-full h-11 bg-accent hover:bg-accent-light text-white font-semibold text-sm rounded-md transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Skapar konto...
              </span>
            ) : (
              "Skapa verkstadskonto"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
