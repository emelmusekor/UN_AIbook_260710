"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/80 backdrop-blur-xl">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
            AI
          </span>
          <span className="text-[15px] tracking-tight">{SITE.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-ink-600 transition hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-600 transition hover:bg-ink-50 hover:text-ink"
            aria-label="검색"
          >
            <Search size={18} />
          </button>
          <Link
            href="/notice"
            className="hidden rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-ink-800 lg:inline-block"
          >
            문의하기
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-600 hover:bg-ink-50 lg:hidden"
            aria-label="메뉴 열기"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-ink-100 bg-white px-5 py-4">
          <form action="/search" className="container-page flex items-center">
            <input
              autoFocus
              type="search"
              name="q"
              placeholder="찾으시는 내용을 입력하세요"
              className="w-full border-b-2 border-ink-800 bg-transparent py-2 text-lg outline-none placeholder:text-ink-400"
            />
          </form>
        </div>
      )}

      {open && (
        <div className="border-t border-ink-100 bg-white px-5 pb-6 lg:hidden">
          <nav className="mt-4 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink-100 py-3.5 text-[17px] font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/notice"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-ink px-4 py-3 text-center text-[15px] font-semibold text-white"
          >
            문의하기
          </Link>
        </div>
      )}
    </header>
  );
}
