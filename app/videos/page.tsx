import Link from "next/link";
import type { Metadata } from "next";
import { PlayCircle, GraduationCap, Users, Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKS, PRACTICE_ITEMS, SITE } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES, type BrandColor } from "@/lib/theme";
import { AREA_ICON } from "@/lib/icons";

export const metadata: Metadata = {
  title: `영상자료 | ${SITE.name}`,
  description: "교사용 수업 준비, 학생용 실습 안내, 연수용 영상을 카테고리별로 제공합니다.",
};

const CATEGORIES: { title: string; desc: string; icon: typeof PlayCircle; color: BrandColor }[] = [
  { title: "교사용 수업 준비 영상", desc: "장별 수업 흐름과 발문 포인트를 안내합니다.", icon: PlayCircle, color: "navy" },
  { title: "학생용 실습 안내 영상", desc: "워크북 실습을 단계별로 따라 합니다.", icon: GraduationCap, color: "mint" },
  { title: "연수용 영상", desc: "AI교육 2.0 모형과 교재 활용법을 다룹니다.", icon: Users, color: "sky" },
];

const teacherEpisodes = [BOOKS[0].chapters[0], BOOKS[0].chapters[3], BOOKS[1].chapters[1], BOOKS[1].chapters[4]];
const studentEpisodes = PRACTICE_ITEMS.slice(0, 4);

export default function VideosPage() {
  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">영상자료</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          보고 따라 하는
          <br />
          AI 수업 영상
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          교사·학생·연수 대상별로 정리된 수업 영상입니다.
        </p>
      </section>

      <section className="container-page py-24 sm:py-32">
        <div className="grid gap-4 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="overflow-hidden rounded-3xl bg-ink-50">
                <div className={`relative flex aspect-video items-center justify-center ${TILE_BG_CLASSES[c.color]}`}>
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                    <Play size={26} strokeWidth={0} fill="currentColor" />
                  </span>
                </div>
                <div className="p-7">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[c.color]}`}>
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-h3 text-ink">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{c.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink-50 py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading eyebrow="교사용" title="장별 수업 준비 영상" center />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {teacherEpisodes.map((ch) => {
              const Icon = AREA_ICON[ch.area];
              return (
                <Link
                  key={`${ch.bookSlug}-${ch.slug}`}
                  href={`/curriculum/${ch.bookSlug}/${ch.slug}`}
                  className="group block overflow-hidden rounded-3xl bg-white transition hover:bg-ink-100"
                >
                  <div className={`relative flex aspect-video items-center justify-center ${TILE_BG_CLASSES[AREA_COLOR[ch.area]]}`}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition group-hover:bg-white/35">
                      <Play size={16} strokeWidth={0} fill="currentColor" />
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-50 text-ink-600">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <p className="mt-3 text-xs font-semibold text-ink-400">
                      {ch.bookSlug === "ai1" ? "인공지능1" : "인공지능2"} · {ch.number}장
                    </p>
                    <p className="mt-1 text-[15px] font-bold leading-snug text-ink">{ch.title}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-24 sm:py-32">
        <SectionHeading eyebrow="학생용" title="실습 워크북 안내 영상" center />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {studentEpisodes.map((p) => {
            const Icon = AREA_ICON[p.appendix.area];
            return (
              <Link
                key={p.slug}
                href={`/practice/${p.slug}`}
                className="group block overflow-hidden rounded-3xl bg-ink-50 transition hover:bg-ink-100"
              >
                <div className={`relative flex aspect-video items-center justify-center ${TILE_BG_CLASSES[AREA_COLOR[p.appendix.area]]}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition group-hover:bg-white/35">
                    <Play size={16} strokeWidth={0} fill="currentColor" />
                  </span>
                </div>
                <div className="p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-ink-600">
                    <Icon size={16} strokeWidth={1.75} />
                  </span>
                  <p className="mt-3 text-xs font-semibold text-ink-400">{p.appendix.code}</p>
                  <p className="mt-1 text-[15px] font-bold leading-snug text-ink">{p.appendix.title}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
