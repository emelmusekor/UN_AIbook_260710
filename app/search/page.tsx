import { CardLink } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKS,
  RESOURCES,
  PRACTICE_ITEMS,
  RESEARCH_DOCS,
  type Appendix,
  type Book,
  type Chapter,
  type ResourceCard,
  type PracticeItem,
  type ResearchDoc,
} from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

interface BookMatch {
  book: Book;
  unit: Chapter | Appendix;
}

function includesQuery(text: string, q: string): boolean {
  return text.toLowerCase().includes(q.toLowerCase());
}

function searchBookUnits(q: string): BookMatch[] {
  const matches: BookMatch[] = [];
  for (const book of BOOKS) {
    for (const chapter of book.chapters) {
      if (includesQuery(chapter.title, q)) matches.push({ book, unit: chapter });
    }
    for (const appendix of book.appendices) {
      if (includesQuery(appendix.title, q)) matches.push({ book, unit: appendix });
    }
  }
  return matches;
}

function searchResources(q: string): ResourceCard[] {
  return RESOURCES.filter((r) => includesQuery(r.title, q));
}

function searchPractice(q: string): PracticeItem[] {
  return PRACTICE_ITEMS.filter((p) => includesQuery(p.appendix.title, q));
}

function searchResearch(q: string): ResearchDoc[] {
  return RESEARCH_DOCS.filter((d) => includesQuery(d.title, q));
}

function unitLabel(book: Book, unit: Chapter | Appendix): string {
  return unit.kind === "chapter" ? `${book.code} · ${unit.number}장` : `${book.code} · ${unit.code} 부록`;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q: rawQ } = await searchParams;
  const q = (rawQ ?? "").trim();

  const bookMatches = q ? searchBookUnits(q) : [];
  const resourceMatches = q ? searchResources(q) : [];
  const practiceMatches = q ? searchPractice(q) : [];
  const researchMatches = q ? searchResearch(q) : [];
  const totalCount =
    bookMatches.length + resourceMatches.length + practiceMatches.length + researchMatches.length;

  return (
    <div className="container-page py-24 sm:py-32">
      <SectionHeading eyebrow="검색" title="자료 검색" desc="교재, 수업자료, 실습, 연구자료를 한 번에 찾습니다." />

      <form action="/search" className="flex max-w-xl items-center gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="자료 검색 (예: 데이터, 신경망, 프롬프트)"
          className="w-full rounded-full bg-ink-50 px-5 py-3 text-[15px] text-ink outline-none placeholder:text-ink-400 focus:bg-ink-100"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-ink-800"
        >
          검색
        </button>
      </form>

      {!q ? (
        <p className="mt-10 text-[15px] text-ink-400">검색어를 입력해 주세요.</p>
      ) : totalCount === 0 ? (
        <p className="mt-10 text-[15px] text-ink-400">
          <span className="font-semibold text-ink">“{q}”</span>에 대한 검색 결과가 없습니다.
        </p>
      ) : (
        <>
          <p className="mt-8 text-[15px] text-ink-600">
            <span className="font-semibold text-ink">“{q}”</span>에 대한 검색 결과 {totalCount}건
          </p>

          {bookMatches.length > 0 && (
            <section className="mt-16">
              <h3 className="text-h3 text-ink">
                교재 <span className="ml-1.5 text-[15px] font-medium text-ink-400">{bookMatches.length}건</span>
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bookMatches.map((m) => {
                  const Icon = AREA_ICON[m.unit.area];
                  return (
                    <CardLink key={`${m.book.slug}-${m.unit.slug}`} href={`/curriculum/${m.book.slug}/${m.unit.slug}`}>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[m.unit.area]]}`}>
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <p className="mt-5 text-xs font-semibold text-ink-400">{unitLabel(m.book, m.unit)}</p>
                      <p className="mt-1 text-[18px] font-bold leading-snug text-ink">{m.unit.title}</p>
                    </CardLink>
                  );
                })}
              </div>
            </section>
          )}

          {resourceMatches.length > 0 && (
            <section className="mt-16">
              <h3 className="text-h3 text-ink">
                수업자료 <span className="ml-1.5 text-[15px] font-medium text-ink-400">{resourceMatches.length}건</span>
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {resourceMatches.map((r) => {
                  const Icon = AREA_ICON[r.area];
                  return (
                    <CardLink key={r.id} href="/resources">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[r.area]]}`}>
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <p className="mt-5 text-xs font-semibold text-ink-400">{r.type}</p>
                      <p className="mt-1 text-[18px] font-bold leading-snug text-ink">{r.title}</p>
                    </CardLink>
                  );
                })}
              </div>
            </section>
          )}

          {practiceMatches.length > 0 && (
            <section className="mt-16">
              <h3 className="text-h3 text-ink">
                실습 <span className="ml-1.5 text-[15px] font-medium text-ink-400">{practiceMatches.length}건</span>
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {practiceMatches.map((p) => {
                  const Icon = AREA_ICON[p.appendix.area];
                  return (
                    <CardLink key={p.slug} href={`/practice/${p.slug}`}>
                      <div className="flex items-center justify-between">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[p.appendix.area]]}`}>
                          <Icon size={20} strokeWidth={1.75} />
                        </span>
                        <Badge color="coral">{p.appendix.code}</Badge>
                      </div>
                      <p className="mt-5 text-[18px] font-bold leading-snug text-ink">{p.appendix.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.estimatedTime}</p>
                    </CardLink>
                  );
                })}
              </div>
            </section>
          )}

          {researchMatches.length > 0 && (
            <section className="mt-16">
              <h3 className="text-h3 text-ink">
                연구자료 <span className="ml-1.5 text-[15px] font-medium text-ink-400">{researchMatches.length}건</span>
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {researchMatches.map((d) => (
                  <CardLink key={d.id} href="/research">
                    <p className="text-xs font-semibold text-ink-400">{d.category}</p>
                    <p className="mt-2 text-[18px] font-bold leading-snug text-ink">{d.title}</p>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-400">{d.summary}</p>
                  </CardLink>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
