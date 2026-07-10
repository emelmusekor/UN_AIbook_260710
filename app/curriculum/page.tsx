import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CardLink } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  BOOKS,
  AREAS,
  SCHOOL_LEVELS,
  type SchoolLevel,
  type Book,
  type Chapter,
  type Appendix,
  type Area,
} from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";
import {
  GRADE_BANDS,
  GRADE_BAND_LABEL,
  GRADE_BAND_FOCUS,
  GRADE_BAND_PORTRAIT,
  GRADE_BAND_PERIODS,
  GRADE_BAND_TOOLS,
  AREA_CORE_IDEAS,
  standardsFor,
  type GradeBand,
} from "@/lib/curriculum-standards";

const ELEMENTARY_BANDS = GRADE_BANDS.filter((b) => b !== "중학교");
const MIDDLE_BANDS = GRADE_BANDS.filter((b) => b === "중학교");

export default async function CurriculumPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string; band?: string }>;
}) {
  const { level: rawLevel, band: rawBand } = await searchParams;
  const level: SchoolLevel = (SCHOOL_LEVELS as string[]).includes(rawLevel ?? "")
    ? (rawLevel as SchoolLevel)
    : "고등학교";

  const bands = level === "초등학교" ? ELEMENTARY_BANDS : MIDDLE_BANDS;
  const band: GradeBand = (bands as string[]).includes(rawBand ?? "") ? (rawBand as GradeBand) : bands[0];

  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">교육과정</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          초등학교부터 고등학교까지
          <br />
          여섯 영역이 나선형으로 이어집니다
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          학교급을 선택해 교육과정 구성을 확인하세요.
        </p>
      </section>

      <section className="container-page pt-6 pb-10 sm:pb-14">
        <div className="inline-flex rounded-full bg-ink-50 p-1">
          {SCHOOL_LEVELS.map((sl) => {
            const active = sl === level;
            return (
              <Link
                key={sl}
                href={`/curriculum?level=${encodeURIComponent(sl)}`}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active ? "bg-ink text-white" : "text-ink-600 hover:text-ink"
                }`}
              >
                {sl}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-page pb-24 sm:pb-32">
        {level === "고등학교" ? (
          <HighSchoolContent />
        ) : (
          <StandardsContent level={level} bands={bands} band={band} />
        )}
      </section>
    </div>
  );
}

function HighSchoolContent() {
  return (
    <div className="flex flex-col gap-20">
      {BOOKS.map((book) => (
        <section key={book.slug}>
          <BookCover book={book} />

          <div className="mt-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">장</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {book.chapters.map((chapter) => (
                <ChapterCard key={chapter.slug} book={book} chapter={chapter} />
              ))}
            </div>
          </div>

          <div className="mt-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">부록 워크북</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {book.appendices.map((appendix) => (
                <AppendixCard key={appendix.slug} book={book} appendix={appendix} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

function BookCover({ book }: { book: Book }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-12">
      <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/50">{book.grade}</p>
      <h2 className="mt-3 text-h1 text-white">{book.code}</h2>
      <p className="mt-2 text-lg text-white/70">{book.title}</p>
      <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
        <div>
          <p className="text-2xl font-extrabold text-white">{book.totalPeriods}</p>
          <p className="text-[13px] text-white/50">총 차시</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-white">{book.chapters.length}</p>
          <p className="text-[13px] text-white/50">개 장</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-white">{book.appendices.length}</p>
          <p className="text-[13px] text-white/50">권 부록</p>
        </div>
        <div>
          <p className="text-2xl font-extrabold text-white">{book.printPageCount}</p>
          <p className="text-[13px] text-white/50">쪽</p>
        </div>
      </div>
    </div>
  );
}

function ChapterCard({ book, chapter }: { book: Book; chapter: Chapter }) {
  const Icon = AREA_ICON[chapter.area];
  return (
    <CardLink href={`/curriculum/${book.slug}/${chapter.slug}`}>
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[chapter.area]]}`}>
        <Icon size={20} strokeWidth={1.75} />
      </span>
      <p className="mt-5 text-xs font-semibold text-ink-400">
        {chapter.number}장 · {chapter.periods}차시
      </p>
      <p className="mt-1 text-[18px] font-bold leading-snug text-ink">{chapter.title}</p>
    </CardLink>
  );
}

function AppendixCard({ book, appendix }: { book: Book; appendix: Appendix }) {
  const Icon = AREA_ICON[appendix.area];
  return (
    <CardLink href={`/curriculum/${book.slug}/${appendix.slug}`}>
      <div className="flex items-center justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[appendix.area]]}`}>
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <Badge color="coral">{appendix.code}</Badge>
      </div>
      <p className="mt-5 text-xs font-semibold text-ink-400">
        부록 · {appendix.periods}차시 · 난도 {appendix.difficulty}
      </p>
      <p className="mt-1 text-[18px] font-bold leading-snug text-ink">{appendix.title}</p>
    </CardLink>
  );
}

function StandardsContent({
  level,
  bands,
  band,
}: {
  level: SchoolLevel;
  bands: GradeBand[];
  band: GradeBand;
}) {
  return (
    <div>
      {bands.length > 1 && (
        <div className="inline-flex rounded-full bg-ink-50 p-1">
          {bands.map((b) => {
            const active = b === band;
            return (
              <Link
                key={b}
                href={`/curriculum?level=${encodeURIComponent(level)}&band=${encodeURIComponent(b)}`}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  active ? "bg-ink text-white" : "text-ink-600 hover:text-ink"
                }`}
              >
                {GRADE_BAND_LABEL[b]}
              </Link>
            );
          })}
        </div>
      )}

      <div className={bands.length > 1 ? "mt-8" : ""}>
        <div className="overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-12">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/50">
            교육 중점 · {GRADE_BAND_FOCUS[band]}
          </p>
          <h2 className="mt-3 text-h1 text-white">{GRADE_BAND_LABEL[band]}</h2>
          <p className="mt-3 max-w-2xl text-white/70">{GRADE_BAND_PORTRAIT[band]}</p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {GRADE_BAND_PERIODS[band] && (
              <div>
                <p className="text-2xl font-extrabold text-white">{GRADE_BAND_PERIODS[band]}</p>
                <p className="text-[13px] text-white/50">총 차시(안)</p>
              </div>
            )}
            <div>
              <p className="text-[13px] text-white/50">주요 도구</p>
              <p className="mt-1 max-w-xs text-[14px] text-white/80">{GRADE_BAND_TOOLS[band]}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <AreaStandardsCard key={area} band={band} area={area} />
          ))}
        </div>
      </div>
    </div>
  );
}

function AreaStandardsCard({ band, area }: { band: GradeBand; area: Area }) {
  const data = standardsFor(band, area);
  if (!data) return null;
  const Icon = AREA_ICON[area];
  const coreIdea = AREA_CORE_IDEAS.find((a) => a.area === area);

  return (
    <details className="group rounded-3xl bg-ink-50 p-7 open:bg-ink-100">
      <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[area]]}`}>
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <span className="flex-1">
          <p className="text-[16px] font-bold leading-snug text-ink">{area}</p>
          <p className="mt-0.5 text-[13px] text-ink-400">성취기준 {data.standards.length}개</p>
        </span>
        <ChevronDown size={18} className="shrink-0 text-ink-400 transition group-open:rotate-180" />
      </summary>
      <div className="mt-5 flex flex-col gap-2 border-t border-ink-200 pt-5">
        {data.standards.map((s) => (
          <p key={s} className="text-[13px] leading-relaxed text-ink-600">
            {s}
          </p>
        ))}
        {coreIdea && (
          <div className="mt-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-400">핵심 아이디어</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {coreIdea.ideas.map((idea) => (
                <li key={idea} className="text-[13px] leading-relaxed text-ink-400">
                  · {idea}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}
