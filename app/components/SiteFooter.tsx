import Link from "next/link";
import { navLinks, site } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="font-semibold">{site.name}</div>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/55">{site.description}</p>
          {site.contactEmail && (
            <a href={`mailto:${site.contactEmail}`} className="mt-4 inline-block text-sm text-emerald-300 hover:text-emerald-200">
              {site.contactEmail}
            </a>
          )}
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-white/40">Explore</div>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-white/40">Product</div>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            <li>
              <Link href="/demo" className="hover:text-white">
                Interactive demo
              </Link>
            </li>
            <li>
              <Link href="/#privacy" className="hover:text-white">
                Privacy by design
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} {site.name} · Research prototype
      </div>
    </footer>
  );
}
