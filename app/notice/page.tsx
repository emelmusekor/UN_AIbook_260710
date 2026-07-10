"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TILE_BG_CLASSES } from "@/lib/theme";

const INQUIRY_TYPES = ["교육청 도입 문의", "학회·연구 협력", "교사 연수 요청", "기타"] as const;
type InquiryType = (typeof INQUIRY_TYPES)[number];

interface InquiryForm {
  name: string;
  affiliation: string;
  type: InquiryType;
  message: string;
}

const EMPTY_FORM: InquiryForm = {
  name: "",
  affiliation: "",
  type: INQUIRY_TYPES[0],
  message: "",
};

const FIELD_CLASS =
  "border-0 border-b border-ink-200 bg-transparent px-0 py-2 text-xl font-medium text-ink outline-none transition placeholder:text-ink-200 focus:border-ink sm:text-2xl";

export default function NoticePage() {
  const [form, setForm] = useState<InquiryForm>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleChange<K extends keyof InquiryForm>(key: K, value: InquiryForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <section className="container-page pt-20 pb-4 sm:pt-28">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-400">문의</p>
        <h1 className="text-display mt-4 max-w-3xl text-balance text-ink">
          궁금한 점을
          <br />
          남겨 주세요
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">
          교육청 도입, 학회 협력, 교사 연수까지 편하게 문의해 주세요.
        </p>
      </section>

      <section className="container-page py-16 sm:py-24">
        <Card className="mx-auto max-w-2xl p-8 sm:p-12">
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <span className={`flex h-14 w-14 items-center justify-center rounded-full text-white ${TILE_BG_CLASSES.mint}`}>
                <Check size={26} strokeWidth={2.25} />
              </span>
              <h3 className="text-h3 text-ink">문의가 접수되었습니다</h3>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setSubmitted(false);
                }}
                className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink"
              >
                새 문의 작성하기
                <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-9">
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-ink-400">이름</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="홍길동"
                    className={FIELD_CLASS}
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-ink-400">소속</span>
                  <input
                    type="text"
                    required
                    value={form.affiliation}
                    onChange={(e) => handleChange("affiliation", e.target.value)}
                    placeholder="학교 / 교육청 / 학회"
                    className={FIELD_CLASS}
                  />
                </label>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-[13px] font-semibold text-ink-400">구분</span>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => handleChange("type", t)}
                      className={`rounded-full px-4 py-2 text-[14px] font-semibold transition ${
                        form.type === t ? "bg-ink text-white" : "bg-ink-100 text-ink-600 hover:bg-ink-200"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold text-ink-400">문의 내용</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="문의하실 내용을 적어 주세요"
                  className={`resize-none leading-relaxed ${FIELD_CLASS}`}
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-semibold text-white transition hover:bg-ink-800"
              >
                문의 보내기
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </Card>
      </section>
    </div>
  );
}
