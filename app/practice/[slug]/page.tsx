import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, GraduationCap, BookOpen, Database, CheckCircle2, Flame } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PRACTICE_ITEMS, datasetById, practiceBySlug } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

export function generateStaticParams() {
  return PRACTICE_ITEMS.map((p) => ({ slug: p.slug }));
}

export default async function PracticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = practiceBySlug(slug);
  if (!item) notFound();

  const { appendix, book, chapter, estimatedTime, checklist } = item;
  const datasets = appendix.datasetIds
    .map((id) => datasetById(id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const Icon = AREA_ICON[appendix.area];

  return (
    <div>
      <section className="container-page pt-20 pb-10 sm:pt-28">
        <Link
          href="/practice"
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-400 transition hover:text-ink"
        >
          <ArrowLeft size={15} /> 실습체험
        </Link>

        <div className="mt-8 flex items-start gap-5">
          <span
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white ${TILE_BG_CLASSES[AREA_COLOR[appendix.area]]}`}
          >
            <Icon size={28} strokeWidth={1.75} />
          </span>
          <div>
            <Badge color={AREA_COLOR[appendix.area]}>{appendix.code}</Badge>
            <h1 className="text-h1 mt-3 max-w-2xl text-balance text-ink">{appendix.title}</h1>
          </div>
        </div>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">{appendix.concept}</p>
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-4 rounded-3xl bg-ink-50 p-6 sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-ink">
              <Clock size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[13px] text-ink-400">예상 시간</p>
              <p className="text-[15px] font-bold text-ink">{estimatedTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-ink">
              <GraduationCap size={18} strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-[13px] text-ink-400">대상</p>
              <p className="text-[15px] font-bold text-ink">
                {book.grade} · {book.code}
              </p>
            </div>
          </div>

          {chapter ? (
            <Link href={`/curriculum/${book.slug}/${chapter.slug}`} className="group flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-ink">
                <BookOpen size={18} strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-[13px] text-ink-400">관련 단원</p>
                <p className="text-[15px] font-bold text-ink group-hover:underline">
                  {chapter.number}장 {chapter.title}
                </p>
              </div>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-ink">
                <BookOpen size={18} strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-[13px] text-ink-400">영역</p>
                <p className="text-[15px] font-bold text-ink">{appendix.area}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="container-page pb-24 sm:pb-32">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Card>
              <h2 className="text-h3 text-ink">학생 활동</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {appendix.activities.map((a, i) => (
                  <li key={a} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink-600">{a}</p>
                  </li>
                ))}
              </ul>

              {appendix.challenge && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES.amber}`}
                  >
                    <Flame size={18} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">도전 과제</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-600">{appendix.challenge}</p>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <div className="flex flex-col gap-4">
            <Card>
              <h2 className="text-h3 text-ink">준비물</h2>
              {datasets.length > 0 ? (
                <ul className="mt-5 flex flex-col gap-3">
                  {datasets.map((d) => (
                    <li key={d.id} className="flex items-start gap-3 rounded-2xl bg-white p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-100 text-ink-600">
                        <Database size={16} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="font-mono text-[13px] font-semibold text-ink">{d.filename}</p>
                        <p className="mt-0.5 text-[13px] text-ink-400">
                          {d.format} · {d.size}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 text-[15px] text-ink-400">별도 데이터셋 없음</p>
              )}
            </Card>

            <Card>
              <h2 className="text-h3 text-ink">교사용 체크리스트</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {checklist.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-600">
                    <CheckCircle2 size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-ink-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
