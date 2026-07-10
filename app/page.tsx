import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardLink } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOKS, PRACTICE_ITEMS, SITE } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AREA_ICON, PILLAR_ICON } from "@/lib/icons";

const PILLARS = [
  {
    href: "/framework",
    icon: PILLAR_ICON.framework,
    title: "프레임워크",
    desc: "AI를 이해하고, 협력하고, 가치를 만드는 세 가지 교육으로 설계된 사고의 틀.",
    color: "sky" as const,
  },
  {
    href: "/curriculum",
    icon: PILLAR_ICON.curriculum,
    title: "교육과정",
    desc: "초등학교부터 고등학교까지, 6개 영역으로 이어지는 나선형 교과서.",
    color: "navy" as const,
  },
  {
    href: "/practice",
    icon: PILLAR_ICON.practice,
    title: "실습체험",
    desc: "손을 움직여 익히는 실습 워크북과 프로젝트.",
    color: "mint" as const,
  },
];

const STATS = [
  { value: "6", label: "교육과정 영역" },
  { value: "4", label: "학년군 (초·중·고)" },
  { value: "12", label: "고등 교과서 장" },
  { value: "12", label: "실습 워크북" },
];

const featuredChapters = [BOOKS[0].chapters[0], BOOKS[0].chapters[3], BOOKS[1].chapters[2], BOOKS[1].chapters[3]];
const featuredPractice = PRACTICE_ITEMS.slice(0, 3);

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(50rem 28rem at 12% -10%, rgba(56,189,248,0.25), transparent), radial-gradient(45rem 24rem at 105% 15%, rgba(124,111,239,0.25), transparent)",
          }}
        />
        <div className="container-page relative py-28 sm:py-40">
          <h1 className="text-display max-w-4xl text-balance">{SITE.tagline}</h1>
          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-white/60 sm:text-xl">
            {SITE.subTagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-ink-100"
            >
              교육과정 둘러보기
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/framework"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10"
            >
              프레임워크 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="container-page py-24 sm:py-32">
        <div className="grid gap-4 lg:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <CardLink key={p.href} href={p.href} className="flex min-h-[19rem] flex-col justify-between p-9">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${TILE_BG_CLASSES[p.color]}`}>
                  <Icon size={26} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-h3 text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{p.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:gap-2.5">
                    자세히 보기 <ArrowRight size={15} />
                  </span>
                </div>
              </CardLink>
            );
          })}
        </div>
      </section>

      {/* Stat bar */}
      <section className="border-y border-ink-100 bg-ink-50">
        <div className="container-page grid grid-cols-2 gap-8 py-16 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-h1 text-ink">{s.value}</p>
              <p className="mt-1 text-[14px] text-ink-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum spotlight */}
      <section className="container-page py-24 sm:py-32">
        <SectionHeading
          eyebrow="교육과정"
          title="장 단위로 완결된 수업 패키지"
          action={
            <Link href="/curriculum" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink">
              전체 보기 <ArrowRight size={15} />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredChapters.map((ch) => {
            const Icon = AREA_ICON[ch.area];
            return (
              <CardLink key={`${ch.bookSlug}-${ch.slug}`} href={`/curriculum/${ch.bookSlug}/${ch.slug}`}>
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[ch.area]]}`}>
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <p className="mt-5 text-xs font-semibold text-ink-400">
                  {ch.bookSlug === "ai1" ? "인공지능1" : "인공지능2"} · {ch.number}장
                </p>
                <p className="mt-1 text-[18px] font-bold leading-snug text-ink">{ch.title}</p>
              </CardLink>
            );
          })}
        </div>
      </section>

      {/* Practice spotlight */}
      <section className="bg-ink-50 py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="실습체험"
            title="손으로 계산하고, 직접 만들며 익힙니다"
            action={
              <Link href="/practice" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                전체 보기 <ArrowRight size={15} />
              </Link>
            }
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {featuredPractice.map((p) => {
              const Icon = AREA_ICON[p.appendix.area];
              return (
                <CardLink key={p.slug} href={`/practice/${p.slug}`} className="bg-white hover:bg-white">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[AREA_COLOR[p.appendix.area]]}`}>
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <Badge color="coral">{p.appendix.code}</Badge>
                  </div>
                  <p className="mt-5 text-[18px] font-bold leading-snug text-ink">{p.appendix.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.appendix.concept}</p>
                </CardLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-page py-24 text-center sm:py-32">
        <h2 className="text-h1 mx-auto max-w-2xl text-balance text-ink">
          AI와 함께 생각하는 수업, 지금 시작하세요
        </h2>
        <Link
          href="/curriculum"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-semibold text-white transition hover:bg-ink-800"
        >
          교육과정 둘러보기
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
