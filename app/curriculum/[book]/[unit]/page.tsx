import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, ClipboardList, Presentation, ClipboardCheck, ArrowRight, NotebookPen } from "lucide-react";
import { Card, CardLink } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BOOKS,
  STANDARDS,
  AXIS_BY_AREA,
  AXIS_INFO,
  bookBySlug,
  unitBySlug,
  chapterForAppendix,
  datasetById,
  allUnits,
  type Book,
  type Chapter,
  type Appendix,
  type Dataset,
} from "@/lib/content";
import { AREA_COLOR, AXIS_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

export function generateStaticParams() {
  return BOOKS.flatMap((book) =>
    allUnits(book).map((unit) => ({ book: book.slug, unit: unit.slug }))
  );
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ book: string; unit: string }>;
}) {
  const { book: bookSlug, unit: unitSlug } = await params;
  const book = bookBySlug(bookSlug);
  if (!book) notFound();
  const unit = unitBySlug(bookSlug, unitSlug);
  if (!unit) notFound();

  return unit.kind === "chapter" ? (
    <ChapterDetail book={book} chapter={unit} />
  ) : (
    <AppendixDetail book={book} appendix={unit} />
  );
}

function Breadcrumb({ book, unitLabel }: { book: Book; unitLabel: string }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink-400">
      <Link href="/curriculum?level=고등학교" className="hover:text-ink">
        교육과정
      </Link>
      <span>/</span>
      <Link href="/curriculum?level=고등학교" className="hover:text-ink">
        {book.code}
      </Link>
      <span>/</span>
      <span className="text-ink-600">{unitLabel}</span>
    </nav>
  );
}

function StepList({ items }: { items: { label: string; title: string }[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={item.label} className="flex items-center gap-4 rounded-2xl bg-ink-50 p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-ink">
            {i + 1}
          </span>
          <div>
            <p className="text-[12px] font-semibold text-ink-400">{item.label}</p>
            <p className="mt-0.5 font-bold text-ink">{item.title}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ActivityList({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-4 rounded-2xl bg-ink-50 p-5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-ink">
            {i + 1}
          </span>
          <p className="font-medium text-ink">{item}</p>
        </li>
      ))}
    </ol>
  );
}

const MATERIAL_TYPES = [
  { title: "학생용 교재", icon: BookOpen },
  { title: "교사용 지도서", icon: ClipboardList },
  { title: "수업 PPT", icon: Presentation },
  { title: "평가 루브릭", icon: ClipboardCheck },
];

function ChapterDetail({ book, chapter }: { book: Book; chapter: Chapter }) {
  const axis = AXIS_BY_AREA[chapter.area];
  const relatedAppendices = book.appendices.filter((a) => a.relatedChapterSlug === chapter.slug);
  const Icon = AREA_ICON[chapter.area];

  return (
    <div className="container-page py-20 sm:py-28">
      <Breadcrumb book={book} unitLabel={`${chapter.number}장 ${chapter.title}`} />

      <span className={`mt-6 flex h-14 w-14 items-center justify-center rounded-2xl text-white ${TILE_BG_CLASSES[AREA_COLOR[chapter.area]]}`}>
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <p className="mt-5 text-[13px] font-semibold text-ink-400">
        {book.code} · {chapter.number}장 · {chapter.periods}차시
      </p>
      <h1 className="text-h1 mt-1 text-ink">{chapter.title}</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge color={AREA_COLOR[chapter.area]}>{chapter.area}</Badge>
        <Badge color={AXIS_COLOR[axis]}>{AXIS_INFO[axis].title}</Badge>
      </div>

      <section className="mt-16">
        <SectionHeading eyebrow="수업 흐름" title="핵심 개념" />
        <StepList items={chapter.subunits} />
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="교육과정 연계" title="성취기준" />
        <div className="grid gap-4 sm:grid-cols-2">
          {chapter.standards.map((code) => (
            <Card key={code}>
              <p className="text-[13px] font-bold text-ink-400">{code}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{STANDARDS[code]}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-ink-400">융합 진로</p>
          <p className="mt-2 text-h3 text-ink">{chapter.careerLink}</p>
        </Card>
        <Card>
          <p className="text-[13px] font-semibold uppercase tracking-wide text-ink-400">융합 프로젝트</p>
          <p className="mt-2 text-h3 text-ink">{chapter.project}</p>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="수업 자료" title="이 장의 자료" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_TYPES.map((m) => (
            <Card key={m.title} className="flex flex-col items-center gap-3 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink">
                <m.icon size={20} strokeWidth={1.75} />
              </span>
              <p className="font-bold text-ink">{m.title}</p>
            </Card>
          ))}
        </div>
      </section>

      {relatedAppendices.length > 0 && (
        <section className="mt-16">
          <SectionHeading eyebrow="관련 실습" title="이 장과 연결된 실습" />
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedAppendices.map((a) => {
              const AIcon = AREA_ICON[a.area];
              return (
                <CardLink key={a.slug} href={`/practice/${a.slug}`}>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[a.area]]}`}>
                    <AIcon size={20} strokeWidth={1.75} />
                  </span>
                  <p className="mt-4 text-[17px] font-bold leading-snug text-ink">{a.title}</p>
                  <p className="mt-2 text-sm text-ink-400">{a.concept}</p>
                </CardLink>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function AppendixDetail({ book, appendix }: { book: Book; appendix: Appendix }) {
  const chapter = chapterForAppendix(appendix);
  const datasets = appendix.datasetIds
    .map((id) => datasetById(id))
    .filter((d): d is Dataset => Boolean(d));
  const Icon = AREA_ICON[appendix.area];

  return (
    <div className="container-page py-20 sm:py-28">
      <Breadcrumb book={book} unitLabel={`${appendix.code} ${appendix.title}`} />

      <span className={`mt-6 flex h-14 w-14 items-center justify-center rounded-2xl text-white ${TILE_BG_CLASSES[AREA_COLOR[appendix.area]]}`}>
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <p className="mt-5 text-[13px] font-semibold text-ink-400">
        {book.code} · 부록 {appendix.code} · 난도 {appendix.difficulty}
      </p>
      <h1 className="text-h1 mt-1 text-ink">{appendix.title}</h1>

      {chapter && (
        <Link
          href={`/curriculum/${book.slug}/${chapter.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink"
        >
          관련 장 · {chapter.number}장 {chapter.title}
          <ArrowRight size={14} />
        </Link>
      )}

      <section className="mt-16">
        <SectionHeading eyebrow="핵심 개념" title="이 실습에서 배우는 것" />
        <Card>
          <p className="text-[16px] leading-relaxed text-ink-600">{appendix.concept}</p>
        </Card>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="활동" title="실습 활동" />
        <ActivityList items={appendix.activities} />
        {appendix.challenge && (
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-brand-amber-100/70 p-5">
            <NotebookPen size={20} className="shrink-0 text-[#8a5c07]" strokeWidth={1.75} />
            <p className="font-bold text-ink">{appendix.challenge}</p>
          </div>
        )}
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="데이터셋" title="사용 데이터셋" />
        {datasets.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {datasets.map((d) => (
              <Card key={d.id}>
                <p className="font-mono text-[13px] font-bold text-ink">{d.filename}</p>
                <p className="mt-2 text-sm text-ink-600">{d.purpose}</p>
                <p className="mt-2 text-[13px] text-ink-400">
                  {d.format} · {d.size}
                </p>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <p className="text-[15px] text-ink-400">이 실습은 별도 데이터셋 없이 진행합니다.</p>
          </Card>
        )}
      </section>

      <div className="mt-16">
        <Link
          href={`/practice/${appendix.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-ink-800"
        >
          실습 상세로 이동
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
