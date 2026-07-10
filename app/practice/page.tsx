"use client";

import { useMemo, useState } from "react";
import { CardLink } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AREAS, BOOKS, PRACTICE_ITEMS, type Appendix, type Area } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

type BookFilter = "all" | "ai1" | "ai2";
type AreaFilter = "all" | Area;
type Difficulty = Appendix["difficulty"];
type DifficultyFilter = "all" | Difficulty;

const DIFFICULTIES: Difficulty[] = ["중", "중상", "상", "최상"];

function chipClass(active: boolean) {
  return `rounded-full px-4 py-2 text-[14px] font-semibold transition ${
    active ? "bg-ink text-white" : "bg-white text-ink-600 hover:bg-ink-100"
  }`;
}

export default function PracticePage() {
  const [book, setBook] = useState<BookFilter>("all");
  const [area, setArea] = useState<AreaFilter>("all");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");

  const filtered = useMemo(() => {
    return PRACTICE_ITEMS.filter((p) => {
      if (book !== "all" && p.book.slug !== book) return false;
      if (area !== "all" && p.appendix.area !== area) return false;
      if (difficulty !== "all" && p.appendix.difficulty !== difficulty) return false;
      return true;
    });
  }, [book, area, difficulty]);

  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <h1 className="text-display max-w-2xl text-balance text-ink">실습체험</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          부록 워크북 12권을 실습 단위로 모았습니다.
        </p>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="flex flex-col gap-5 rounded-3xl bg-ink-50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">책</span>
            <button type="button" className={chipClass(book === "all")} onClick={() => setBook("all")}>
              전체
            </button>
            {BOOKS.map((b) => (
              <button key={b.slug} type="button" className={chipClass(book === b.slug)} onClick={() => setBook(b.slug)}>
                {b.code}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">영역</span>
            <button type="button" className={chipClass(area === "all")} onClick={() => setArea("all")}>
              전체
            </button>
            {AREAS.map((a) => (
              <button key={a} type="button" className={chipClass(area === a)} onClick={() => setArea(a)}>
                {a}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">난도</span>
            <button type="button" className={chipClass(difficulty === "all")} onClick={() => setDifficulty("all")}>
              전체
            </button>
            {DIFFICULTIES.map((d) => (
              <button key={d} type="button" className={chipClass(difficulty === d)} onClick={() => setDifficulty(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[14px] text-ink-400">{filtered.length}개 실습</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const Icon = AREA_ICON[p.appendix.area];
            return (
              <CardLink key={p.slug} href={`/practice/${p.slug}`}>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[p.appendix.area]]}`}
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <Badge color={AREA_COLOR[p.appendix.area]}>{p.appendix.code}</Badge>
                </div>
                <p className="mt-5 text-[18px] font-bold leading-snug text-ink">{p.appendix.title}</p>
                <p className="mt-2 line-clamp-1 text-sm leading-relaxed text-ink-400">{p.appendix.concept}</p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-ink-400">
                  <span>{p.estimatedTime}</span>
                  <span className="h-1 w-1 rounded-full bg-ink-200" />
                  <span>난도 {p.appendix.difficulty}</span>
                </div>
              </CardLink>
            );
          })}
          {filtered.length === 0 && (
            <p className="col-span-full py-16 text-center text-[15px] text-ink-400">조건에 맞는 실습이 없습니다.</p>
          )}
        </div>
      </section>
    </div>
  );
}
