import Link from "next/link";
import { NAV_ITEMS, UTILITY_LINKS, SITE } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-ink-100 bg-ink-50">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-3 lg:grid-cols-4">
        <div className="sm:col-span-3 lg:col-span-1">
          <p className="flex items-center gap-2 text-base font-bold text-ink">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[11px] text-white">
              AI
            </span>
            {SITE.shortName}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-400">{SITE.tagline}</p>
        </div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-ink-400">둘러보기</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-600 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-ink-400">자료</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            {UTILITY_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink-600 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-100 py-6">
        <p className="container-page text-[13px] text-ink-400">© 2026 {SITE.shortName}</p>
      </div>
    </footer>
  );
}
