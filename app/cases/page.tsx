import { ArrowRight } from "lucide-react";
import { CardLink } from "@/components/ui/Card";
import { bookBySlug, SCENARIO_CASES } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

export default function CasesPage() {
  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <h1 className="text-display max-w-2xl text-balance text-ink">수업사례</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          교과서 융합 프로젝트를 수업 시나리오로 풀었습니다.
        </p>
      </section>

      <section className="container-page pb-24 pt-16 sm:pb-32 sm:pt-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCENARIO_CASES.map((c) => {
            const book = bookBySlug(c.bookSlug);
            const chapter = book?.chapters.find((ch) => ch.slug === c.chapterSlug);
            if (!book || !chapter) return null;
            const Icon = AREA_ICON[chapter.area];
            return (
              <CardLink key={c.id} href={`/curriculum/${c.bookSlug}/${c.chapterSlug}`} className="flex flex-col">
                <div
                  className={`-mx-7 -mt-7 mb-6 flex h-40 items-center justify-center rounded-t-3xl sm:h-48 ${TILE_BG_CLASSES[AREA_COLOR[chapter.area]]}`}
                >
                  <Icon size={44} strokeWidth={1.5} className="text-white/90" />
                </div>
                <p className="text-xs font-semibold text-ink-400">
                  {book.code} · {chapter.number}장
                </p>
                <p className="mt-1.5 text-[18px] font-bold leading-snug text-ink">{c.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{c.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:gap-2.5">
                  수업 보기 <ArrowRight size={15} />
                </span>
              </CardLink>
            );
          })}
        </div>
      </section>
    </div>
  );
}
