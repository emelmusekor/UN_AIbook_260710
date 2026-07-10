// 이 파일의 내용은 한국인공지능교육학회 2025 정책연구보고서
// 《AI기본사회, 교육의 대전환 — AI교육 2.0 미래를 설계하다》(2025년 8월,
// 개발진 한선관·천종필·류미영, www.aied.or.kr)를 근거로 정리했다.
// 원문 표현을 최대한 살리되 웹 페이지에 맞게 축약했다.

import type { Axis } from "./content";

export const FRAMEWORK_SOURCE = {
  title: "AI기본사회, 교육의 대전환 — AI교육 2.0 미래를 설계하다",
  reportType: "한국AI교육학회 2025 정책연구보고서",
  publisher: "한국인공지능교육학회",
  authors: "한선관, 천종필, 류미영",
  published: "2025년 8월",
  site: "www.aied.or.kr",
};

export interface ModelTerm {
  code: string;
  term: string;
  role: string;
  definition: string;
}

// AI교육 2.0 모형도 — 핵심(AI기본교육) · 3영역(이해·협력·가치) ·
// 통합 사고(AI사고력) · 외곽 소양(디지터시) · 기저 학습이론(메타협력주의·공진주의)
export const MODEL_TERMS: ModelTerm[] = [
  { code: "①", term: "AI기본교육", role: "핵심", definition: "AI시대를 살아가는 모든 시민이 갖추어야 할 기초 역량을 기르는 교육으로, AI에 대한 이해·협력·가치의 세 영역을 아우르는 핵심 기반 교육." },
  { code: "②", term: "AI이해교육", role: "3영역", definition: "AI는 무엇이며 어떻게 작동하는지를 이해하고, 알고리즘·데이터·인공지능 시스템의 원리를 비판적으로 분석하는 능력을 기르는 교육." },
  { code: "③", term: "AI협력교육", role: "3영역", definition: "AI를 단순한 도구가 아니라 협력의 파트너로 인식하고, 인간과 AI가 함께 문제를 해결하며 과제를 수행하는 능력을 기르는 교육." },
  { code: "④", term: "AI가치교육", role: "3영역", definition: "AI기술이 사회에 미치는 영향과 인간 중심 가치의 중요성을 이해하고, 공존·책임·윤리·공동체 의식을 바탕으로 행동하는 역량을 기르는 교육." },
  { code: "⑤", term: "디지터시 (Digitacy)", role: "외곽 소양", definition: "ICT, 소프트웨어, 데이터, AI를 기반으로 디지털 환경에 비판적으로 적응하고 문제를 창의적으로 해결하는 역량. 모형 전체를 둘러싸는 기초 토대." },
  { code: "⑥", term: "AI사고력 (AI Thinking)", role: "통합 사고", definition: "AI의 판단과 학습 방식까지 고려하는 고차 사고로, 문제를 인식하고 AI적 관점에서 재구성하며 인간-AI 협력 기반의 해결 방안을 탐색하는 사고 능력. 세 영역을 통합한다." },
  { code: "⑦", term: "메타협력주의 (Meta-Collaborativism)", role: "기저 학습이론", definition: "인간과 AI 간의 지속적·상호 진화적 협력 학습을 핵심으로, 학습자가 메타인지적 성찰을 통해 AI와 지식·문제 해결 과정을 공동 구성해 나가는 학습 패러다임." },
  { code: "⑧", term: "공진주의 (Symbiotism)", role: "기저 학습이론", definition: "인간과 AI가 단순히 공존하는 것을 넘어 상호 감응하며 함께 진화해가는 관계성을 강조하는 관점. AGI 이후 시대를 전제로 메타협력주의가 심화된 학습이론." },
];

export interface ThinkingElement {
  key: string;
  en: string;
  oneLine: string;
  detail: string;
}

// AI사고력의 4가지 구성 요소: 추상화 → 자동화 → 지능화 → 자율화
export const AI_THINKING_ELEMENTS: ThinkingElement[] = [
  { key: "추상화", en: "Abstraction", oneLine: "문제를 단순화하고 본질을 도출하여 표현하는 능력", detail: "현실의 복잡한 현상에서 불필요한 요소를 제거하고 핵심 구조만 도출해, AI가 인식·처리할 수 있는 형식(언어·수치·도식)으로 전환한다." },
  { key: "자동화", en: "Automation", oneLine: "알고리즘과 코드를 통해 사고 과정을 실행 가능하게 전환하는 능력", detail: "추상화된 문제 구조를 알고리즘·규칙·코드로 논리화하고 구현해, 반복 가능한 방식으로 실행되도록 만든다." },
  { key: "지능화", en: "Intelligentization", oneLine: "AI의 학습·추론·인지·예측 능력을 문제 해결에 통합하는 과정", detail: "AI의 판단 과정과 학습 구조를 이해하고, 인간의 감각·직관 중심 사고와 AI의 분석·예측 중심 사고를 융합해 고차원적으로 문제를 해결한다." },
  { key: "자율화", en: "Autonomization", oneLine: "AI와 인간이 공동으로 자율적 판단과 실행을 하도록 조율하는 능력", detail: "AI의 실행 결과를 맹목적으로 수용하지 않고 인간이 목표·가치·책임을 고려해 조율하는 '협력적 자율성(co-agency)'을 뜻한다." },
];

export interface CognitiveLevel {
  step: number;
  key: string;
  en: string;
  concept: string;
  aiResponse: string;
  eduResponse: string;
}

// AI교육 2.0 인지 수준 7단계
export const COGNITIVE_LEVELS: CognitiveLevel[] = [
  { step: 1, key: "인지", en: "Perceive", concept: "데이터나 상황을 감각적으로 인식하고 주의 집중", aiResponse: "센서 입력, 데이터 감지", eduResponse: "관찰, 감각적 포착" },
  { step: 2, key: "탐색", en: "Explore", concept: "다양한 상황을 조작하거나 시도하면서 직접 체험", aiResponse: "입력 다양화, 시뮬레이션 초기화", eduResponse: "경험 중심 학습" },
  { step: 3, key: "이해", en: "Comprehend", concept: "정보를 분류, 구조화하고 개념적으로 이해", aiResponse: "특징 추출, 벡터화", eduResponse: "개념 도식화, 분류 능력" },
  { step: 4, key: "추론", en: "Reason", concept: "원리나 규칙을 도출하며 의미 관계를 파악", aiResponse: "규칙 기반 판단, 조건 추론", eduResponse: "논리적 사고, 원리 이해" },
  { step: 5, key: "적용", en: "Apply", concept: "배운 지식을 새로운 문제에 활용함", aiResponse: "모델 적용, 테스트 수행", eduResponse: "문제 해결, 응용력" },
  { step: 6, key: "예측", en: "Predict", concept: "패턴을 기반으로 미래 상황이나 결과 예상", aiResponse: "딥러닝 예측, 출력값 도출", eduResponse: "시뮬레이션, 예측적 사고" },
  { step: 7, key: "성찰", en: "Metacognize", concept: "자신의 판단, AI의 한계, 윤리성을 검토하고 조정", aiResponse: "피드백 루프, 자기 최적화", eduResponse: "성찰, 윤리적 사고, 비판적 사고" },
];

export interface EducationAreaDetail {
  axis: Axis;
  question: string;
  definition: string;
  goals: string[];
  competencies: { title: string; desc: string }[];
}

export const EDUCATION_AREA_DETAILS: Record<Axis, EducationAreaDetail> = {
  이해: {
    axis: "이해",
    question: "AI는 '무엇'이고, '어떻게' 작동하는가?",
    definition: "디지터시를 기반으로 한 AI소양과 비판적 사고 능력을 기르는 교육. AI의 개념·원리·작동 메커니즘에 대한 과학적이고 구조적인 이해를 바탕으로 한다.",
    goals: [
      "인공지능의 개념, 원리, 작동 메커니즘에 대한 이해",
      "AI시스템의 구조와 논리를 파악하고 설명할 수 있는 능력 함양",
      "AI기술의 한계와 오류를 인식하고 맹신을 줄이는 비판적 태도 형성",
      "향후 AI와의 협업과 소통을 위한 기초 역량 구축",
    ],
    competencies: [
      { title: "디지터시 기반 기술 이해력", desc: "데이터·알고리즘·모델 등 핵심 구성 요소를 정보로 이해하고 판단하는 기술적 식견을 기른다." },
      { title: "AI사고력 및 구조적 분석 능력", desc: "인과관계·조건과 결과의 반복 패턴·정보 흐름을 구조적으로 분석해 AI 작동 방식을 스스로 모델링한다." },
      { title: "AI기술 수용에 대한 비판적 태도", desc: "데이터 편향·알고리즘 오류 가능성을 인식하고, AI 결과를 무비판적으로 수용하지 않고 검토·질문하는 태도를 지닌다." },
    ],
  },
  협력: {
    axis: "협력",
    question: "AI와 우리는 '무엇을', '어떻게', '함께' 할 수 있는가?",
    definition: "AI를 단순한 도구 활용 수준을 넘어 인간과 AI가 협력적 파트너로서 문제를 함께 해결하는 경험을 중심에 두는 실천적 교육.",
    goals: [
      "인간 주도의 문제 인식과 AI와의 협력적 문제 해결 과정 체험",
      "인간의 창의성·감정·직관을 AI의 연산 능력·속도·정확성과 결합하는 학습",
      "AI를 도구이자 협력자(파트너)로 체험하며 적절히 구분해 활용하는 능력",
      "'AI를 활용하는 나'에서 'AI와 함께 해결하는 우리'로의 사고 확장",
    ],
    competencies: [
      { title: "문제 해결 중심 협업 역량", desc: "AI의 분석력·계산력과 인간의 감성·창의력을 통합해 복잡한 문제에 접근한다." },
      { title: "AI기반 창의적 설계 역량", desc: "AI 기능을 활용해 새로운 아이디어를 구체화하고 설계할 수 있는 능력을 갖춘다." },
      { title: "인간-기계 협업에 대한 주체적 태도", desc: "AI를 맹신하거나 거부하지 않고, 인간이 중심이 되어 기술을 선택·조율하는 주체성을 기른다." },
    ],
  },
  가치: {
    axis: "가치",
    question: "인간은 AI와 '어떻게' 가치로운 사회로 나아가는가?",
    definition: "AI기술이 인간과 사회에 미치는 의미를 성찰하고, 기술 발전 속에서도 인간의 존엄성과 공동체 가치를 지켜나가는 방향을 모색하는 교육. 규범 준수형 '윤리교육'을 넘어 방향을 함께 고민하는 '가치교육'을 지향한다.",
    goals: [
      "AI를 단순한 유용한 수단이 아닌 윤리적·철학적 성찰 대상으로 인식",
      "AI와 인간의 관계를 고찰하며 기술과 가치의 균형에 대한 사고 형성",
      "인간 중심 가치(존엄성·공정성·공공성 등)를 AI활용의 기준으로 삼는 태도 함양",
      "AI기술이 사회적 선(Social Good)을 추구하도록 유도하는 비전 제시",
    ],
    competencies: [
      { title: "기술 윤리 및 철학적 사고력", desc: "기술의 사회적 영향과 윤리적 쟁점에 대해 깊이 있게 사고할 수 있는 능력을 기른다." },
      { title: "디지털 시민성과 책임 의식", desc: "AI를 사용하는 시민으로서 공동체에 대한 책임과 공감 능력을 갖춘다." },
      { title: "공익 지향적 기술 활용 능력", desc: "기술이 사회적 가치를 증진하는 데 사용되도록 비판적으로 판단하고 활용하는 능력을 함양한다." },
    ],
  },
};

export interface Persona {
  title: string;
  desc: string;
  competencies: string[];
}

// AI교육 2.0이 추구하는 인재상 3가지
export const PERSONAS: Persona[] = [
  {
    title: "성찰하는 탐구자",
    desc: "기술과 인간, 사회에 대한 깊은 성찰을 바탕으로 본질을 이해하고, 끊임없는 탐구를 통해 더 나은 방향을 모색하는 인재.",
    competencies: ["성찰적 사고 역량 — 경험·지식·감정을 되돌아보며 문제의 본질을 통찰하는 능력", "본질적 탐구 역량 — 복잡한 현상 속에서 핵심 원리와 구조를 파악하는 능력"],
  },
  {
    title: "창조적인 협력자",
    desc: "AI와 사람, 환경과 협력하여 새로운 아이디어와 관점을 통해 창의적으로 문제를 해결하는 인재.",
    competencies: ["창의적 협업 역량 — 다양한 자원과 사람, AI의 관점을 융합해 문제를 해결하는 능력", "공감 소통 역량 — 타인의 감정과 관점을 이해하며 열린 자세로 소통·조율하는 능력"],
  },
  {
    title: "책임 있는 실천가",
    desc: "AI와 연결된 사회 속에서 인간 중심의 가치를 존중하고, 윤리적 판단과 실천으로 공동체에 기여하는 인재.",
    competencies: ["가치 판단 역량 — 사회적·도덕적 관점에서 상황을 해석하고 올바른 방향을 결정하는 능력", "윤리적 실천 역량 — 결정한 가치와 판단에 따라 책임 있게 행동하는 능력"],
  },
];

export interface Stage {
  key: string;
  perception: string;
  concept: string;
  purpose: string;
}

// 인간과 AI가 문제를 해결하는 5가지 관계 유형 (경쟁→활용→협력→상생→공존)
export const RELATIONSHIP_STAGES: Stage[] = [
  { key: "경쟁", perception: "AI가 나를 대체할지도 모른다", concept: "인간 vs AI, 비교, 불안", purpose: "경계와 이해" },
  { key: "활용", perception: "AI는 나를 도와주는 도구야", concept: "도구적 사용, 효율, 자동화", purpose: "수단적 가치 인식" },
  { key: "협력", perception: "AI와 함께 문제를 해결할 수 있어", concept: "역할 분담, 공동 기획, 문제해결", purpose: "실천적 협업" },
  { key: "상생", perception: "AI와 나는 서로 강점을 살려야 해", concept: "공존 전략, 윤리적 설계, 역량 증강", purpose: "상호보완 인식" },
  { key: "공존", perception: "AI와 함께 미래를 설계할 수 있어", concept: "AI의 자율성, 인간의 책임, 공진화", purpose: "지속가능한 미래 구상" },
];

export const AI_EDU_1_VS_2 = {
  v1: {
    label: "AI교육 1.0 (한국인공지능교육학회, 2020)",
    flow: ["인간과 인공지능 기반 교육 (수학·과학·컴퓨터과학)", "AI이해교육", "AI활용교육", "AI융합교육"],
    summary: "AI에 대한 이해를 바탕으로 도구로서 활용하고, 타 분야와 창의적으로 융합하는 점진적 학습 과정을 강조했다.",
  },
  v2: {
    label: "AI교육 2.0 (한국인공지능교육학회, 2025)",
    flow: ["AI기본교육 (핵심)", "AI이해교육 · AI협력교육 · AI가치교육 (3영역)", "AI사고력으로 통합"],
    summary: "AI를 협력의 대상으로 인식하는 전환적 사고를 기반으로, 이해·협력·가치 세 교육이 AI사고력으로 통합되는 구조다.",
  },
};

export const EX_TRANSFORMATION = {
  title: "EX (Education Transformation, 교육의 대전환)",
  desc: "DX(디지털 전환)가 자동화 중심이고 AX(AI 전환)가 지능화·자율화 중심이듯, 교육도 'AI기술을 잘 쓰는 법'을 넘어 'AI와 함께 어떻게 존재할 것인가'를 다루는 EX로 전환되어야 한다.",
  rows: [
    { factor: "학습의 대상", before: "인간 vs 기술", after: "인간 + AI (공진적 파트너십)" },
    { factor: "교육의 목표", before: "디지털 활용 역량", after: "AI이해 → 협력 → 가치 실천" },
    { factor: "교육의 방식", before: "정답 중심, 콘텐츠 주입형", after: "질문 기반, 관계 중심, 의미 창출형" },
    { factor: "기술의 역할", before: "도구 (automation)", after: "동반자 (co-agency, augmentation)" },
    { factor: "학습자상", before: "지식 소비자", after: "성찰적 탐구자, 공진적 협력자, 창조적 실천가" },
  ],
};

export const TARGET_STAGES = [
  { title: "초·중등교육 (K-12)", desc: "AI에 대한 기초적인 이해와 바람직한 태도 형성. 기초 디지터시와 AI 협력 감각을 자연스럽게 익히는 출발점." },
  { title: "고등교육", desc: "AI기술의 구조와 한계를 비판적으로 이해하고, 다양한 학문·사회 문제 해결에 AI를 활용. 협력적 문제해결과 가치판단 능력 강조." },
  { title: "직업교육", desc: "산업·직무 환경에서 AI와의 실질적 협업을 위한 구조적 이해와 실용적 적용 능력, 직무별 AI 활용·적응 역량 강화." },
  { title: "평생교육", desc: "기술 변화에 지속적으로 대응하며 자기 주도적 삶과 사회적 책임을 수행. 디지털 소외 방지와 AI 기본 권한·이해 확보." },
];
