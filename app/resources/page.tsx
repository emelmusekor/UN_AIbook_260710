"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Presentation,
  ClipboardList,
  ClipboardCheck,
  NotebookPen,
  Video,
  type LucideIcon,
} from "lucide-react";
import { CardLink } from "@/components/ui/Card";
import {
  RESOURCES,
  SCHOOL_LEVELS,
  bookBySlug,
  type ResourceType,
  type SchoolLevel,
} from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";

const TYPE_ORDER: ResourceType[] = [
  "학생용 교재",
  "수업 PPT",
  "교사용 지도서",
  "평가 루브릭",
  "부록 워크북",
  "실습 영상",
];

const RESOURCE_TYPE_ICON: Record<ResourceType, LucideIcon> = {
  "학생용 교재": BookOpen,
  "수업 PPT": Presentation,
  "교사용 지도서": ClipboardList,
  "평가 루브릭": ClipboardCheck,
  "부록 워크북": NotebookPen,
  "실습 영상": Video,
};

const RESOURCE_TYPES = TYPE_ORDER.filter((t) => RESOURCES.some((r) => r.type === t));

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? "bg-ink text-white" : "bg-white text-ink-600 hover:bg-ink-100"
      }`}
    >
      {children}
    </button>
  );
}

export default function ResourcesPage() {
  const [level, setLevel] = useState<SchoolLevel | null>(null);
  const [type, setType] = useState<ResourceType | null>(null);

  const filtered = useMemo(() => {
    return RESOURCES.filter((r) => {
      if (level && r.schoolLevel !== level) return false;
      if (type && r.type !== type) return false;
      return true;
    });
  }, [level, type]);

  const hasActiveFilter = level !== null || type !== null;

  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">수업자료실</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          학교급과 자료 유형으로 찾아보세요
        </h1>
      </section>

      <section className="container-page pt-8 pb-24 sm:pb-32">
        <div className="rounded-3xl bg-ink-50 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-ink">필터</p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setLevel(null);
                  setType(null);
                }}
                className="text-xs font-semibold text-ink-400 underline-offset-2 hover:text-ink hover:underline"
              >
                초기화
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              <Chip active={level === null} onClick={() => setLevel(null)}>
                전체
              </Chip>
              {SCHOOL_LEVELS.map((sl) => (
                <Chip key={sl} active={level === sl} onClick={() => setLevel(level === sl ? null : sl)}>
                  {sl}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Chip active={type === null} onClick={() => setType(null)}>
                전체 유형
              </Chip>
              {RESOURCE_TYPES.map((t) => (
                <Chip key={t} active={type === t} onClick={() => setType(type === t ? null : t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm font-semibold text-ink-400">{filtered.length}건</p>

        {filtered.length === 0 ? (
          <div className="mt-4 rounded-3xl bg-ink-50 py-16 text-center text-sm text-ink-400">
            조건에 맞는 자료가 없습니다.
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => {
              const book = bookBySlug(r.bookSlug);
              const Icon = RESOURCE_TYPE_ICON[r.type];
              return (
                <CardLink key={r.id} href={`/curriculum/${r.bookSlug}/${r.unitSlug}`}>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[r.area]]}`}
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <p className="mt-5 text-xs font-semibold text-ink-400">
                    {r.schoolLevel} · {book?.code}
                  </p>
                  <p className="mt-1 text-[17px] font-bold leading-snug text-ink">{r.title}</p>
                </CardLink>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
