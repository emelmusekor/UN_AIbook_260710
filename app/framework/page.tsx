import Link from "next/link";
import { ArrowRight, Layers, Cog, Sparkles, Workflow } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AXIS_INFO, type Axis } from "@/lib/content";
import { AXIS_COLOR, TILE_BG_CLASSES } from "@/lib/theme";
import { AXIS_ICON } from "@/lib/icons";
import {
  FRAMEWORK_SOURCE,
  AI_THINKING_ELEMENTS,
  COGNITIVE_LEVELS,
  EDUCATION_AREA_DETAILS,
  PERSONAS,
} from "@/lib/framework";

const AXES: Axis[] = ["이해", "협력", "가치"];

const THINKING_ICONS = [Layers, Cog, Sparkles, Workflow];

const DIAGRAM_NODES: { axis: Axis; x: number; y: number }[] = [
  { axis: "이해", x: 50, y: 10 },
  { axis: "협력", x: 14, y: 72 },
  { axis: "가치", x: 86, y: 72 },
];

export default function FrameworkPage() {
  return (
    <div>
      {/* Hero */}
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">프레임워크</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          AI를 이해하고,
          <br />
          협력하고, 가치를 만든다
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          하나의 핵심 교육이 세 영역으로 나뉘고, 다시 AI사고력으로 통합됩니다.
        </p>
      </section>

      {/* Diagram */}
      <section className="container-page py-16 sm:py-24">
        <div className="relative mx-auto aspect-square w-full max-w-lg">
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <circle cx="200" cy="200" r="186" fill="none" stroke="var(--color-ink-200)" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round" />
            {DIAGRAM_NODES.map((n) => (
              <line
                key={n.axis}
                x1="200"
                y1="200"
                x2={(n.x / 100) * 400}
                y2={(n.y / 100) * 400}
                stroke="var(--color-ink-200)"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink text-center text-white shadow-xl sm:h-28 sm:w-28">
            <span className="text-[13px] font-bold leading-tight sm:text-[15px]">AI
              <br />
              기본교육
            </span>
          </div>

          {DIAGRAM_NODES.map((n) => {
            const Icon = AXIS_ICON[n.axis];
            return (
              <div
                key={n.axis}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lg sm:h-20 sm:w-20 ${TILE_BG_CLASSES[AXIS_COLOR[n.axis]]}`}>
                  <Icon size={26} strokeWidth={1.75} />
                </div>
                <span className="text-[13px] font-bold text-ink sm:text-[15px]">{AXIS_INFO[n.axis].title}</span>
              </div>
            );
          })}

          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink-50 px-3 py-1 text-[12px] font-semibold text-ink-400">
            디지터시
          </span>
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink-50 px-3 py-1 text-[12px] font-semibold text-ink-400">
            메타협력주의 · 공진주의
          </span>
        </div>
      </section>

      {/* 3 areas */}
      <section className="bg-ink-50 py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading eyebrow="세 영역" title="이해 · 협력 · 가치" center />
          <div className="grid gap-4 lg:grid-cols-3">
            {AXES.map((axis) => {
              const d = EDUCATION_AREA_DETAILS[axis];
              const Icon = AXIS_ICON[axis];
              return (
                <Card key={axis} className="bg-white">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${TILE_BG_CLASSES[AXIS_COLOR[axis]]}`}>
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-h3 text-ink">{AXIS_INFO[axis].title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{d.question}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {d.competencies.map((c) => (
                      <span key={c.title} className="rounded-full bg-ink-50 px-3 py-1 text-[13px] font-medium text-ink-600">
                        {c.title}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Thinking 4 steps */}
      <section className="container-page py-24 sm:py-32">
        <SectionHeading eyebrow="AI Thinking" title="AI사고력, 네 단계로 완성됩니다" center />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_THINKING_ELEMENTS.map((el, i) => {
            const Icon = THINKING_ICONS[i];
            return (
              <div key={el.key} className="relative flex flex-col items-center gap-4 rounded-3xl bg-ink-50 px-6 py-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-ink shadow-sm">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-[17px] font-bold text-ink">{el.key}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-400">{el.oneLine}</p>
                </div>
                {i < AI_THINKING_ELEMENTS.length - 1 && (
                  <ArrowRight size={16} className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-ink-200 lg:block" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Cognitive levels stepper */}
      <section className="bg-ink-50 py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading eyebrow="학습자 인지 수준" title="일곱 단계로 성장합니다" center />
          <div className="flex flex-wrap items-start justify-center gap-x-2 gap-y-8">
            {COGNITIVE_LEVELS.map((lv, i) => (
              <div key={lv.step} className="flex items-center">
                <div className="flex w-20 flex-col items-center gap-2 text-center sm:w-24">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[14px] font-bold text-white">
                    {lv.step}
                  </span>
                  <span className="text-[13px] font-semibold text-ink">{lv.key}</span>
                </div>
                {i < COGNITIVE_LEVELS.length - 1 && (
                  <div className="mx-1 h-px w-4 bg-ink-200 sm:w-6" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personas */}
      <section className="container-page py-24 sm:py-32">
        <SectionHeading eyebrow="추구하는 인재상" title="세 가지 모습으로 성장합니다" center />
        <div className="grid gap-4 lg:grid-cols-3">
          {PERSONAS.map((p) => (
            <Card key={p.title} className="text-center">
              <h3 className="text-h3 text-ink">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA + source */}
      <section className="container-page pb-24 text-center sm:pb-32">
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-semibold text-white transition hover:bg-ink-800"
        >
          이 프레임워크를 반영한 교육과정 보기
          <ArrowRight size={16} />
        </Link>
        <p className="mt-8 text-[13px] text-ink-400">
          {FRAMEWORK_SOURCE.publisher} · {FRAMEWORK_SOURCE.reportType} ({FRAMEWORK_SOURCE.published})
        </p>
      </section>
    </div>
  );
}
