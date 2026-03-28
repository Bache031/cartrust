import Link from "next/link";
import { MekkaWordmark } from "@/components/MekkaLogo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-5">
      <div className="text-center max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <MekkaWordmark className="text-lg text-foreground" />
        </div>

        <h1 className="text-3xl font-bold text-foreground">
          404 — Sidan hittades inte
        </h1>
        <p className="mt-3 text-muted text-sm">
          Sidan du letar efter finns inte eller har flyttats.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block bg-primary text-white px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Tillbaka till startsidan
        </Link>

        <div className="mt-10 flex items-center justify-center gap-6 text-sm">
          <Link href="/tjanster" className="text-muted hover:text-primary transition-colors">
            Tjänster
          </Link>
          <Link href="/faq" className="text-muted hover:text-primary transition-colors">
            FAQ
          </Link>
          <Link href="/om" className="text-muted hover:text-primary transition-colors">
            Kontakt
          </Link>
        </div>
      </div>
    </div>
  );
}
