import type { Metadata } from "next";
import { FileSpreadsheet, ClipboardList, ScrollText, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RESEARCH_DOCS, SITE, type ResearchDoc } from "@/lib/content";
import { AREA_COLOR, TILE_BG_CLASSES, type BrandColor } from "@/lib/theme";

export const metadata: Metadata = {
  title: `연구·보고서 · ${SITE.shortName}`,
  description: "교과서를 집필하며 만든 교육과정 연계표, 교재 설계, 집필 원칙 문서를 공개합니다.",
};

const CATEGORY_COLOR: Record<string, BrandColor> = {
  "교육과정 연계": AREA_COLOR["컴퓨팅과 인공지능"],
  "교재 설계": AREA_COLOR["인공지능 설계와 구현"],
  "집필 원칙": AREA_COLOR["지식과 데이터"],
};

const CATEGORY_ICON: Record<string, LucideIcon> = {
  "교육과정 연계": FileSpreadsheet,
  "교재 설계": ClipboardList,
  "집필 원칙": ScrollText,
};

function groupByCategory(docs: ResearchDoc[]) {
  const order: string[] = [];
  const map = new Map<string, ResearchDoc[]>();
  for (const doc of docs) {
    if (!map.has(doc.category)) {
      map.set(doc.category, []);
      order.push(doc.category);
    }
    map.get(doc.category)!.push(doc);
  }
  return order.map((category) => ({ category, docs: map.get(category)! }));
}

const GROUPS = groupByCategory(RESEARCH_DOCS);

export default function ResearchPage() {
  return (
    <div className="container-page">
      <section className="pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">연구·보고서</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          수업자료 뒤에 있는
          <br />
          근거를 공개합니다
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          교육과정 연계표부터 집필 원칙까지, 교과서를 만든 문서 그대로입니다.
        </p>
      </section>

      <section className="flex flex-col gap-16 py-16 sm:py-24">
        {GROUPS.map(({ category, docs }) => {
          const CategoryIcon = CATEGORY_ICON[category] ?? FileSpreadsheet;
          const color = CATEGORY_COLOR[category] ?? "navy";
          return (
            <div key={category}>
              <SectionHeading eyebrow={`${docs.length}건`} title={category} />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {docs.map((doc) => (
                  <Card key={doc.id} className="flex flex-col">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${TILE_BG_CLASSES[color]}`}>
                      <CategoryIcon size={20} strokeWidth={1.75} />
                    </span>
                    <p className="mt-5 text-[18px] font-bold leading-snug text-ink">{doc.title}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{doc.summary}</p>
                    <p className="mt-5 text-xs text-ink-400">{doc.sourceFile}</p>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
