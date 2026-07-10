// 이 파일의 모든 교재 콘텐츠(장·부록 제목, 성취기준, 데이터셋)는
// "Sejahtera AI" 프로젝트의 실제 확정 커리큘럼(curriculum/G1_CONFIRMED.md,
// G2_CONFIRMED.md, achievement_standards.md, datasets/README.md)과
// 실제 집필 소스(textbook/build_ai*_ch*.py의 소단원 제목)에서 그대로 가져왔다.
// 연구·보고서/영상/사례/공지는 아직 실제 산출물이 없으므로 각 항목에 status로 표시한다.

export type Area =
  | "컴퓨팅과 인공지능"
  | "지식과 데이터"
  | "지능과 알고리즘"
  | "인공지능 설계와 구현"
  | "인공지능과 상호작용"
  | "사회와 인공지능";

export const AREAS: Area[] = [
  "컴퓨팅과 인공지능",
  "지식과 데이터",
  "지능과 알고리즘",
  "인공지능 설계와 구현",
  "인공지능과 상호작용",
  "사회와 인공지능",
];

// AI교육 2.0 세 축(이해·협력·가치)과 교육과정 6개 영역의 매핑.
// 세 축은 브랜드/포지셔닝 언어이고, 6개 영역은 교육과정 공식 명칭이다.
export type Axis = "이해" | "협력" | "가치";

export const AXIS_BY_AREA: Record<Area, Axis> = {
  "컴퓨팅과 인공지능": "이해",
  "지식과 데이터": "이해",
  "지능과 알고리즘": "이해",
  "인공지능 설계와 구현": "협력",
  "인공지능과 상호작용": "협력",
  "사회와 인공지능": "가치",
};

export const AXIS_INFO: Record<Axis, { title: string; desc: string; color: string }> = {
  이해: {
    title: "AI 이해교육",
    desc: "AI는 무엇이고 어떻게 작동하는가 — 원리·데이터·알고리즘에 대한 비판적 이해를 기른다.",
    color: "sky",
  },
  협력: {
    title: "AI 협력교육",
    desc: "AI와 무엇을, 어떻게, 함께 할 수 있는가 — AI를 협력 파트너로 삼아 문제를 함께 해결한다.",
    color: "mint",
  },
  가치: {
    title: "AI 가치교육",
    desc: "AI와 어떻게 가치로운 사회로 나아가는가 — 존엄성·공정성·책임을 판단 기준으로 삼는다.",
    color: "amber",
  },
};

export type SchoolLevel = "초등학교" | "중학교" | "고등학교";
export const SCHOOL_LEVELS: SchoolLevel[] = ["초등학교", "중학교", "고등학교"];

export interface SubUnit {
  label: string; // 예: "개념 학습 ①"
  title: string;
}

export interface Chapter {
  kind: "chapter";
  slug: string; // ch01 등
  bookSlug: "ai1" | "ai2";
  number: number;
  title: string;
  periods: number;
  area: Area;
  standards: string[];
  subunits: SubUnit[];
  careerLink: string; // 융합 진로
  project: string; // 융합 프로젝트
}

export interface Appendix {
  kind: "appendix";
  slug: string; // a1, b3 등
  bookSlug: "ai1" | "ai2";
  code: string; // A1, B3
  relatedChapterSlug: string;
  title: string;
  periods: number;
  area: Area;
  concept: string;
  datasetIds: string[];
  difficulty: "중" | "상" | "중상" | "최상";
  activities: string[]; // 실습 1, 2, 3...
  challenge?: string; // 도전 과제
}

export type Unit = Chapter | Appendix;

export interface Book {
  slug: "ai1" | "ai2";
  code: string; // 인공지능1
  grade: string; // 고등학교 1학년
  schoolLevel: SchoolLevel;
  title: string;
  tagline: string;
  totalPeriods: number;
  bodyPageCount: number;
  printPageCount: number;
  appendixPageCount: number;
  chapters: Chapter[];
  appendices: Appendix[];
}

// ---------------------------------------------------------------------------
// 데이터셋
// ---------------------------------------------------------------------------

export interface Dataset {
  id: string;
  filename: string;
  format: "CSV" | "JSON" | "JSONL";
  size: string;
  usedBy: string; // 어느 장/부록에서 쓰는지 (한글 설명)
  purpose: string;
  curated: boolean;
}

export const DATASETS: Dataset[] = [
  { id: "school_complaints", filename: "school_complaints.csv", format: "CSV", size: "민원 40건", usedBy: "인공지능2 2장", purpose: "민원 분류, 개인정보 필터링 — 중복 4·이상값 2·결측 3·표기 혼용 8건 내장", curated: true },
  { id: "ai_infra_cost", filename: "ai_infra_cost.csv", format: "CSV", size: "인프라 옵션 5종", usedBy: "인공지능1 A1 부록", purpose: "인프라 비용·성능·위험 비교, 제약식·파레토·가중 점수", curated: true },
  { id: "club_applications", filename: "club_applications.csv", format: "CSV", size: "동아리 신청 60건", usedBy: "인공지능1 A2 부록 · 인공지능2 B1·B3 부록", purpose: "지식 그래프, 벡터·행렬, 추천, 규칙 엔진 vs 결정 트리, 편향 분석", curated: true },
  { id: "route_graph", filename: "route_graph.json", format: "JSON", size: "학교 경로 그래프", usedBy: "인공지능1 A3 부록", purpose: "BFS, 탐욕법, A* 탐색 손추적", curated: false },
  { id: "menu_images_manifest", filename: "menu_images_manifest.csv", format: "CSV", size: "메뉴판 OCR 12건", usedBy: "실습 소재", purpose: "OCR 후처리, 메뉴 정보 추출", curated: false },
  { id: "smartfarm_goseong", filename: "smartfarm_goseong.csv", format: "CSV", size: "스마트팜 센서 60건", usedBy: "인공지능1 2장", purpose: "벡터 표현, 코사인 유사도, 데이터 신뢰성", curated: true },
  { id: "menu_ocr_results", filename: "menu_ocr_results.json", format: "JSON", size: "카페 메뉴 OCR 5건", usedBy: "인공지능2 B2 부록", purpose: "OCR 오류 포렌식", curated: true },
  { id: "immigration_rules", filename: "immigration_rules.json", format: "JSON", size: "규칙 25개", usedBy: "실습 소재", purpose: "규칙 엔진 설계", curated: false },
  { id: "immigration_cases", filename: "immigration_cases.jsonl", format: "JSONL", size: "신청자 30명", usedBy: "실습 소재", purpose: "구조화 판정, JSONL 제출", curated: false },
  { id: "battle_simulation", filename: "battle_simulation.csv", format: "CSV", size: "전투 로그 200건", usedBy: "인공지능2 3장", purpose: "특징 추출, 승패 예측, 성능 평가 — 본문 수치 인용", curated: true },
  { id: "factcheck_sources", filename: "factcheck_sources.jsonl", format: "JSONL", size: "팩트체크 20건", usedBy: "인공지능1 A5 부록 · 인공지능2 B5 부록", purpose: "근거 기반 프롬프트, 팩트체크 프롬프트 설계", curated: false },
  { id: "hidden_pdf_manifest", filename: "hidden_pdf_manifest.csv", format: "CSV", size: "PDF 숨은 텍스트 15건", usedBy: "실습 소재", purpose: "PDF 숨은 텍스트 추적", curated: false },
  { id: "festival_booths", filename: "festival_booths.csv", format: "CSV", size: "축제 부스 18건", usedBy: "인공지능2 4장", purpose: "축제 부스 배치 최적화", curated: false },
  { id: "booth_coords", filename: "booth_coords.csv", format: "CSV", size: "부스 좌표 10건", usedBy: "인공지능2 B4 부록", purpose: "최근접 이웃·2-opt 부스 배치 휴리스틱", curated: true },
  { id: "montage_witness_statements", filename: "montage_witness_statements.jsonl", format: "JSONL", size: "목격 진술 6건", usedBy: "인공지능2 5장", purpose: "합성 목격 진술 구조화와 프롬프트 개선", curated: false },
];

export const datasetById = (id: string) => DATASETS.find((d) => d.id === id);

// ---------------------------------------------------------------------------
// 인공지능1 (고등학교 1학년)
// ---------------------------------------------------------------------------

const ai1Chapters: Chapter[] = [
  {
    kind: "chapter", slug: "ch01", bookSlug: "ai1", number: 1,
    title: "인공지능과 문제 해결", periods: 10, area: "컴퓨팅과 인공지능",
    standards: ["12AI01-01", "12AI01-02"],
    subunits: [
      { label: "개념 학습 ①", title: "인공지능과 문제 해결: 같은 문제, 다른 풀이" },
      { label: "개념 학습 ②", title: "AI 인프라: 인공지능은 어디에서 돌아갈까" },
    ],
    careerLink: "인공지능의 토대를 만드는 사람들",
    project: "학교 민원 분류 시스템 기획하기",
  },
  {
    kind: "chapter", slug: "ch02", bookSlug: "ai1", number: 2,
    title: "데이터와 지식 표현", periods: 12, area: "지식과 데이터",
    standards: ["12AI02-01", "12AI02-02"],
    subunits: [
      { label: "개념 학습 ①", title: "데이터 표현: 센서 값을 숫자로 바꾸기" },
      { label: "개념 학습 ②", title: "지식 구조: 흩어진 사실을 엮다" },
      { label: "개념 학습 ③", title: "데이터 신뢰성: 나쁜 데이터, 나쁜 판단" },
    ],
    careerLink: "데이터에 의미를 부여하는 사람들",
    project: "스마트팜 수확량 예측 시스템 설계하기",
  },
  {
    kind: "chapter", slug: "ch03", bookSlug: "ai1", number: 3,
    title: "컴퓨터는 어떻게 스스로 배우는가", periods: 12, area: "지능과 알고리즘",
    standards: ["12AI03-01", "12AI03-02", "12AI03-04"],
    subunits: [
      { label: "개념 학습 ①", title: "머신러닝이란 무엇일까?" },
      { label: "개념 학습 ②", title: "컴퓨터는 어떻게 스스로 학습할까?" },
      { label: "개념 학습 ③", title: "머신러닝 모델은 어떻게 평가할까?" },
    ],
    careerLink: "머신러닝으로 문제를 푸는 사람들",
    project: "나만의 머신러닝 모델 설계하기",
  },
  {
    kind: "chapter", slug: "ch04", bookSlug: "ai1", number: 4,
    title: "뇌에서 배운 인공지능", periods: 10, area: "지능과 알고리즘",
    standards: ["12AI03-02", "12AI03-04"],
    subunits: [
      { label: "개념 학습 ①", title: "딥러닝: 뇌에서 영감을 받은 인공지능" },
      { label: "개념 학습 ②", title: "신경망: 패턴을 인식하는 원리" },
      { label: "개념 학습 ③", title: "활용과 한계: 어디에 쓰고 무엇을 살필까" },
    ],
    careerLink: "딥러닝을 연구하고 적용하는 사람들",
    project: "우리 학교 안전 지킴이 카메라 기획하기",
  },
  {
    kind: "chapter", slug: "ch05", bookSlug: "ai1", number: 5,
    title: "언어를 이해하는 인공지능", periods: 10, area: "인공지능과 상호작용",
    standards: ["12AI05-01", "12AI05-02", "12AI05-03"],
    subunits: [
      { label: "개념 학습 ①", title: "언어 이해: 컴퓨터는 어떻게 언어를 처리하는가" },
      { label: "개념 학습 ②", title: "번역과 요약: 언어 AI는 어떻게 새 문장을 만들까" },
      { label: "개념 학습 ③", title: "언어 AI의 한계: 무엇을 조심해야 할까" },
    ],
    careerLink: "언어 AI를 만드는 사람들",
    project: "우리 학교 AI 알림장 검수 시스템 만들기",
  },
  {
    kind: "chapter", slug: "ch06", bookSlug: "ai1", number: 6,
    title: "AI 법제도와 윤리", periods: 10, area: "사회와 인공지능",
    standards: ["12AI06-01", "12AI06-02", "12AI06-04"],
    subunits: [
      { label: "개념 학습 ①", title: "AI 법제도: 위험에 맞는 규칙 정하기" },
      { label: "개념 학습 ②", title: "AI 사회 쟁점: 비판적으로 들여다보기" },
      { label: "개념 학습 ③", title: "인간과 책임: 내가 만든 AI의 영향 평가하기" },
    ],
    careerLink: "책임 있는 인공지능을 지키는 사람들",
    project: "내 AI의 영향 평가 보고서 쓰기",
  },
];

const ai1Appendices: Appendix[] = [
  {
    kind: "appendix", slug: "a1", bookSlug: "ai1", code: "A1", relatedChapterSlug: "ch01",
    title: "인프라 의사결정 심화", periods: 4, area: "컴퓨팅과 인공지능",
    concept: "제약식·파레토·가중 점수로 AI 인프라 옵션을 비교한다.",
    datasetIds: ["ai_infra_cost"], difficulty: "중",
    activities: ["실습 1 · 일일 비용 계산하기", "실습 2 · 제약으로 후보 거르기"],
  },
  {
    kind: "appendix", slug: "a2", bookSlug: "ai1", code: "A2", relatedChapterSlug: "ch02",
    title: "벡터와 행렬 워크북", periods: 4, area: "지식과 데이터",
    concept: "다중-hot 벡터, 내적, 코사인 유사도를 손으로 계산하며 익힌다.",
    datasetIds: ["club_applications"], difficulty: "중",
    activities: ["실습 1 · 문자열 관심사를 벡터로 바꾸기", "실습 2 · 학생-특성 행렬 만들기", "실습 3 · 코사인 유사도 손계산", "실습 4 · 추천하고 편향 분석하기"],
    challenge: "도전 과제 · 나를 벡터로 만들기",
  },
  {
    kind: "appendix", slug: "a3", bookSlug: "ai1", code: "A3", relatedChapterSlug: "ch03",
    title: "휴리스틱 탐색과 경사하강법", periods: 8, area: "지능과 알고리즘",
    concept: "A부 BFS·Dijkstra·A* 손추적 + B부 두 특징으로 긴급 민원 예측하는 경사하강 손계산 (구 A3+A4 합본).",
    datasetIds: ["route_graph"], difficulty: "상",
    activities: ["실습 1 · 휴리스틱 h 값 계산하기", "실습 2 · BFS 손으로 추적하기", "실습 3 · A* 추적표 읽고 완성하기", "실습 4 · 한 걸음 직접 계산하기", "실습 5 · 학습률 비교하기"],
    challenge: "도전 과제 · 탐색과 학습, 한계까지 밀어붙이기",
  },
  {
    kind: "appendix", slug: "a4", bookSlug: "ai1", code: "A4", relatedChapterSlug: "ch04",
    title: "설계 검토 스튜디오", periods: 4, area: "인공지능 설계와 구현",
    concept: "문제 정의서, 데이터·모델 설계, 평가 기준, 동료 심사로 12AI04-01~03을 심화한다.",
    datasetIds: [], difficulty: "중상",
    activities: ["실습 1 · 문제 정의서 작성하기", "실습 2 · 데이터·모델 후보 설계하기", "실습 3 · 평가 지표와 사람 검토 조건 정하기", "실습 4 · 동료 심사하고 개선하기"],
    challenge: "도전 과제 · 레드팀이 되어 설계 공격하기",
  },
  {
    kind: "appendix", slug: "a5", bookSlug: "ai1", code: "A5", relatedChapterSlug: "ch05",
    title: "근거 기반 프롬프트 실험", periods: 3, area: "인공지능과 상호작용",
    concept: "v1→v3로 이어지는 RAG식 프롬프트 설계와 근거 대조표 작성.",
    datasetIds: ["factcheck_sources"], difficulty: "중상",
    activities: ["실습 1 · v1 막연한 프롬프트 · 환각 관찰", "실습 2 · v2 근거 포함 프롬프트", "실습 3 · v3 RAG식 프롬프트 · 규칙 추가", "실습 4 · 근거 대조표 작성하기"],
    challenge: "도전 과제 · 모순된 근거 실험",
  },
  {
    kind: "appendix", slug: "a6", bookSlug: "ai1", code: "A6", relatedChapterSlug: "ch06",
    title: "고위험 판단 케이스북과 모델 카드", periods: 6, area: "사회와 인공지능",
    concept: "A부 고위험 AI 판단 케이스북(위험 등급 판정) + B부 책임 있는 모델 카드 작성 (구 A7+A8 합본).",
    datasetIds: [], difficulty: "상",
    activities: ["실습 1 · 위험 등급 판정하기", "실습 2 · 모델 카드 기본 정보 채우기", "실습 3 · 사용 금지 조건과 영향 평가 요약"],
    challenge: "도전 과제 · 우리 학교 AI 심사위원회",
  },
];

// ---------------------------------------------------------------------------
// 인공지능2 (고등학교 2학년)
// ---------------------------------------------------------------------------

const ai2Chapters: Chapter[] = [
  {
    kind: "chapter", slug: "ch01", bookSlug: "ai2", number: 1,
    title: "개발 환경과 플랫폼", periods: 8, area: "컴퓨팅과 인공지능",
    standards: ["12AI01-03"],
    subunits: [
      { label: "개념 학습 ①", title: "개발 환경: 누구나 다시 실행할 수 있게" },
      { label: "개념 학습 ②", title: "플랫폼 평가: 같은 일, 다른 방법 고르기" },
    ],
    careerLink: "데이터를 흐르게 하는 사람들",
    project: "학교 업무 자동화, 어디서 어떻게 돌릴까",
  },
  {
    kind: "chapter", slug: "ch02", bookSlug: "ai2", number: 2,
    title: "데이터를 모으고 다듬어 쓰기", periods: 12, area: "지식과 데이터",
    standards: ["12AI02-03", "12AI02-04"],
    subunits: [
      { label: "개념 학습 ①", title: "데이터 수집: 흩어진 원본을 표준 표로" },
      { label: "개념 학습 ②", title: "데이터 정제: 모델을 망치는 오류 걸러 내기" },
      { label: "개념 학습 ③", title: "데이터 분할: 정직하게 시험 보기" },
      { label: "개념 학습 ④", title: "데이터 개선: 정확도의 착시를 넘어" },
    ],
    careerLink: "데이터를 쓸 수 있게 만드는 사람들",
    project: "쓸 수 있는 데이터셋 만들기",
  },
  {
    kind: "chapter", slug: "ch03", bookSlug: "ai2", number: 3,
    title: "문제에 맞는 모델 고르고 다듬기", periods: 12, area: "지능과 알고리즘",
    standards: ["12AI03-03", "12AI03-04"],
    subunits: [
      { label: "개념 학습 ①", title: "모델 선택: 규칙 엔진과 학습 모델 사이에서" },
      { label: "개념 학습 ②", title: "특징 추출: 모델에게 무엇을 보여 줄까" },
      { label: "개념 학습 ③", title: "성능 평가: 정확도 너머를 보다" },
      { label: "개념 학습 ④", title: "모델 개선: 외운 모델을 이해한 모델로" },
    ],
    careerLink: "모델을 고르고 다듬는 사람들",
    project: "전투 승패 예측 모델 완성하기",
  },
  {
    kind: "chapter", slug: "ch04", bookSlug: "ai2", number: 4,
    title: "AI 프로젝트 수행하기", periods: 12, area: "인공지능 설계와 구현",
    standards: ["12AI04-01", "12AI04-02", "12AI04-03", "12AI04-04", "12AI04-05", "12AI03-04"],
    subunits: [
      { label: "개념 학습 ①", title: "프로젝트 기획: 만들 것을 분명히 하기" },
      { label: "개념 학습 ②", title: "협력 구조: 자동과 사람 검토의 경계 긋기" },
      { label: "개념 학습 ③", title: "프로토타입 구현: 실제로 돌려 보기" },
      { label: "개념 학습 ④", title: "반복 개선: 오류를 근거로 고치기" },
      { label: "개념 학습 ⑤", title: "포트폴리오 발표: 과정을 보여 주기" },
    ],
    careerLink: "프로젝트를 끝까지 끌고 가는 사람들",
    project: "학교 축제·동아리 자동화 한 바퀴 돌리기",
  },
  {
    kind: "chapter", slug: "ch05", bookSlug: "ai2", number: 5,
    title: "피드백 루프와 멀티모달 제작", periods: 8, area: "인공지능과 상호작용",
    standards: ["12AI05-03", "12AI05-04"],
    subunits: [
      { label: "개념 학습 ①", title: "피드백 루프: 근거로 묻고 다시 묻기" },
      { label: "개념 학습 ②", title: "멀티모달 제작: 진술을 구조화해 만들기" },
    ],
    careerLink: "AI와 함께 만들고 검증하는 사람들",
    project: "근거 기반 팩트체크 카드 만들기",
  },
  {
    kind: "chapter", slug: "ch06", bookSlug: "ai2", number: 6,
    title: "책임 점검과 영향 평가", periods: 8, area: "사회와 인공지능",
    standards: ["12AI06-03", "12AI06-04"],
    subunits: [
      { label: "개념 학습 ①", title: "책임 점검: 배포 전에 스스로 따지기" },
      { label: "개념 학습 ②", title: "영향 평가: 사회에 미칠 영향 따지기" },
    ],
    careerLink: "책임 있는 인공지능을 만드는 사람들",
    project: "우리 산출물 책임 보고서 쓰기",
  },
];

const ai2Appendices: Appendix[] = [
  {
    kind: "appendix", slug: "b1", bookSlug: "ai2", code: "B1", relatedChapterSlug: "ch01",
    title: "대회형 개발 환경 구축", periods: 4, area: "컴퓨팅과 인공지능",
    concept: "Python·Jupyter 설치를 검증하고 environment.yml로 팀원과 공유한다.",
    datasetIds: ["club_applications"], difficulty: "중",
    activities: ["실습 1 · Python·Jupyter 설치 확인", "실습 2 · 노트북 생성하고 데이터 불러오기", "실습 3 · 환경 파일 만들고 팀원과 공유하기", "실습 4 · 데이터 전처리 체크리스트"],
    challenge: "도전 과제 · 45분 인수인계 리허설",
  },
  {
    kind: "appendix", slug: "b2", bookSlug: "ai2", code: "B2", relatedChapterSlug: "ch02",
    title: "메뉴판 OCR과 문서 포렌식", periods: 4, area: "지식과 데이터",
    concept: "OCR 오류를 탐지·보정하는 규칙을 만들고 포렌식 보고서를 작성한다.",
    datasetIds: ["menu_ocr_results"], difficulty: "중",
    activities: ["실습 1 · OCR 오류 패턴 찾기", "실습 2 · 오류 자동 보정 규칙 만들기", "실습 3 · 포렌식 보고서 작성하기"],
    challenge: "도전 과제 · 보정 규칙의 부작용 찾기",
  },
  {
    kind: "appendix", slug: "b3", bookSlug: "ai2", code: "B3", relatedChapterSlug: "ch03",
    title: "규칙 엔진과 예측 모델", periods: 4, area: "지능과 알고리즘",
    concept: "if-else 규칙 엔진과 결정 트리를 직접 비교한다.",
    datasetIds: ["club_applications"], difficulty: "중상",
    activities: ["실습 1 · 규칙 엔진 직접 만들기", "실습 2 · 결정 트리로 자동 분류하기", "실습 3 · 두 방법 비교하기"],
    challenge: "도전 과제 · 60명 전체로 확장하기",
  },
  {
    kind: "appendix", slug: "b4", bookSlug: "ai2", code: "B4", relatedChapterSlug: "ch04",
    title: "축제 부스 배치 휴리스틱", periods: 4, area: "인공지능 설계와 구현",
    concept: "최근접 이웃과 2-opt 개선을 손으로 추적하며 부스 배치를 최적화한다.",
    datasetIds: ["booth_coords"], difficulty: "상",
    activities: ["실습 1 · 거리 계산 워밍업", "실습 2 · 최근접 이웃 경로 추적하기", "실습 3 · 2-opt 개선으로 경로 줄이기"],
    challenge: "도전 과제 · 현실 제약 추가하기",
  },
  {
    kind: "appendix", slug: "b5", bookSlug: "ai2", code: "B5", relatedChapterSlug: "ch05",
    title: "영상 팩트체크와 몽타주 프롬프트", periods: 4, area: "인공지능과 상호작용",
    concept: "딥페이크 단서를 찾고 팩트체크 프롬프트·이미지 생성 실험을 진행한다.",
    datasetIds: ["factcheck_sources", "montage_witness_statements"], difficulty: "중상",
    activities: ["실습 1 · 딥페이크 탐지 단서 찾기", "실습 2 · 팩트체크 프롬프트 설계하기", "실습 3 · 이미지 생성 프롬프트 실험"],
    challenge: "도전 과제 · 생성물 표시 규정 만들기",
  },
  {
    kind: "appendix", slug: "b6", bookSlug: "ai2", code: "B6", relatedChapterSlug: "ch06",
    title: "종합 캡스톤: 인수인계 보고서", periods: 6, area: "사회와 인공지능",
    concept: "시스템 개요부터 윤리 체크리스트까지 5파트로 인수인계 문서를 작성한다.",
    datasetIds: [], difficulty: "최상",
    activities: ["파트 1 · 시스템 개요", "파트 2 · 학습 데이터와 모델", "파트 3 · 성능과 한계", "파트 4 · 운영·모니터링 계획", "파트 5 · 윤리·책임 체크리스트"],
    challenge: "도전 과제 · 후배의 질문에 미리 답하기",
  },
];

export const BOOKS: Book[] = [
  {
    slug: "ai1", code: "인공지능1", grade: "고등학교 1학년", schoolLevel: "고등학교",
    title: "인공지능1 — 원리를 이해하다",
    tagline: "AI의 작동 원리를 개념부터 손계산까지 단계적으로 이해하는 1권.",
    totalPeriods: 64, bodyPageCount: 215, printPageCount: 282, appendixPageCount: 50,
    chapters: ai1Chapters, appendices: ai1Appendices,
  },
  {
    slug: "ai2", code: "인공지능2", grade: "고등학교 2학년", schoolLevel: "고등학교",
    title: "인공지능2 — 프로젝트로 수행하다",
    tagline: "데이터·모델·도구를 실제로 다뤄 AI 문제 해결을 끝까지 수행하는 2권.",
    totalPeriods: 60, bodyPageCount: 232, printPageCount: 293, appendixPageCount: 47,
    chapters: ai2Chapters, appendices: ai2Appendices,
  },
];

export const bookBySlug = (slug: string) => BOOKS.find((b) => b.slug === slug);

export const allUnits = (book: Book): Unit[] => [...book.chapters, ...book.appendices];

export const unitBySlug = (bookSlug: string, unitSlug: string): Unit | undefined => {
  const book = bookBySlug(bookSlug);
  if (!book) return undefined;
  return allUnits(book).find((u) => u.slug === unitSlug);
};

export const chapterForAppendix = (appendix: Appendix): Chapter | undefined => {
  const book = bookBySlug(appendix.bookSlug);
  return book?.chapters.find((c) => c.slug === appendix.relatedChapterSlug);
};

// ---------------------------------------------------------------------------
// 성취기준 전문 (교육부 2022 개정 고등학교 인공지능)
// ---------------------------------------------------------------------------

export const STANDARDS: Record<string, string> = {
  "12AI01-01": "인공지능 발전의 주요 전환점을 이해하고, 인공지능이 사회 변화와 문제 해결 방식에 미치는 영향을 설명할 수 있다.",
  "12AI01-02": "GPU, AI 반도체, 클라우드, 데이터센터 등 인공지능 인프라가 AI 성능과 확산에 미치는 영향을 이해하고, 기술 패권·디지털 주권·지속가능성과의 관계를 분석할 수 있다.",
  "12AI01-03": "문제 해결 목적에 적합한 AI 도구, 플랫폼, API, 컴퓨팅 자원을 선택하고, 프로젝트 수행 과정에서 그 활용 가능성과 한계를 평가할 수 있다.",
  "12AI02-01": "데이터의 구조와 관계를 분석하여 지식 그래프나 온톨로지 형태로 표현하고, 인공지능이 세계를 데이터와 지식으로 이해하는 방식을 설명할 수 있다.",
  "12AI02-02": "데이터의 품질, 편향, 대표성, 신뢰성이 인공지능의 판단과 사회적 수용성에 미치는 영향을 사례를 통해 분석할 수 있다.",
  "12AI02-03": "문제 해결 목적에 맞게 데이터를 수집·정제·분류·라벨링하고, 학습 데이터·검증 데이터·테스트 데이터로 구성할 수 있다.",
  "12AI02-04": "데이터의 구성 방식과 품질이 모델 성능에 미치는 영향을 평가하고, 편향과 오류를 줄이기 위한 개선 방안을 제시할 수 있다.",
  "12AI03-01": "문제의 특성에 따라 탐색, 분류, 예측, 추천, 최적화 등 알고리즘 전략의 차이를 설명하고, 각 전략의 효율성과 한계를 분석할 수 있다.",
  "12AI03-02": "신경망의 학습 과정을 순전파·역전파·최적화의 흐름으로 설명하고, 딥러닝과 트랜스포머 구조의 핵심 원리를 개념적으로 이해할 수 있다.",
  "12AI03-03": "문제 해결 목적에 적합한 알고리즘이나 인공지능 모델을 선택·적용하고, 선택한 모델의 작동 방식과 한계를 설명할 수 있다.",
  "12AI03-04": "모델의 성능, 오류, 과적합, 편향, 환각 등 기술적 한계를 분석하고, 문제 해결 목적에 맞게 모델이나 적용 방식을 개선할 수 있다.",
  "12AI04-01": "사회적·생활적 문제를 인공지능으로 해결 가능한 문제로 정의하고, 해결 대상과 사용자의 요구를 분석할 수 있다.",
  "12AI04-02": "문제 해결에 필요한 데이터, 모델, 평가 기준을 설정하고, 인공지능 기반 해결 설계안을 작성할 수 있다.",
  "12AI04-03": "인공지능 문제 해결 과정에서 AI가 수행할 역할과 인간이 판단해야 할 역할을 구분하고, 인간-AI 협력 구조를 설계할 수 있다.",
  "12AI04-04": "실제 문제를 해결하기 위해 데이터 수집, 모델 선택, 구현, 평가, 개선 과정을 포함한 인공지능 프로젝트를 수행할 수 있다.",
  "12AI04-05": "인공지능 기반 산출물을 완성하고, 수행 과정에서 나타난 실패, 개선, 인간-AI 협력, 자신의 사고 변화 과정을 성찰할 수 있다.",
  "12AI05-01": "사용자의 목적과 맥락을 고려하여 인간-AI 상호작용 방식을 분석하고, AI 응답의 품질과 신뢰성을 평가할 수 있다.",
  "12AI05-02": "생성형 AI, 멀티모달 AI, AI 에이전트, Physical AI가 인간의 의사소통, 창작, 자동화, 행동 방식에 미치는 영향을 설명할 수 있다.",
  "12AI05-03": "문제 해결 목적에 맞게 프롬프트, 입력 자료, 피드백, 검토 절차를 설계하여 인간-AI 상호작용 흐름을 구성할 수 있다.",
  "12AI05-04": "생성형 AI와 멀티모달 AI를 활용하여 복합 산출물을 제작하고, 인간의 기획·판단·책임과 AI의 생성·추천·자동화 역할을 구분하여 설명할 수 있다.",
  "12AI06-01": "AI 기본법, EU AI Act 등 인공지능 관련 법제도의 필요성과 한계를 이해하고, 고위험 AI 규제의 의미를 사례를 통해 설명할 수 있다.",
  "12AI06-02": "알고리즘 편향, 자동화와 노동, AI와 민주주의·불평등, 딥페이크와 허위정보 등 인공지능 사회의 주요 쟁점을 비판적으로 분석할 수 있다.",
  "12AI06-03": "자신이 설계하거나 구현한 인공지능 산출물이 개인정보, 저작권, 편향, 안전성, 책임 문제와 어떻게 관련되는지 평가할 수 있다.",
  "12AI06-04": "인공지능 프로젝트가 개인, 공동체, 노동, 문화, 환경, 민주주의에 미칠 수 있는 영향을 분석하고, 책임 있는 대응 방안을 제안할 수 있다.",
};

// ---------------------------------------------------------------------------
// 수업자료실 카드 (교재 콘텐츠에서 파생)
// ---------------------------------------------------------------------------

export type ResourceType = "학생용 교재" | "부록 워크북" | "교사용 지도서" | "수업 PPT" | "평가 루브릭" | "실습 영상";
export type ResourceStatus = "제공" | "준비 중";

export interface ResourceCard {
  id: string;
  title: string;
  bookSlug: "ai1" | "ai2";
  unitSlug: string;
  schoolLevel: SchoolLevel;
  type: ResourceType;
  area: Area;
  difficulty: "기초" | "표준" | "심화";
  status: ResourceStatus;
}

function buildResources(): ResourceCard[] {
  const cards: ResourceCard[] = [];
  for (const book of BOOKS) {
    for (const ch of book.chapters) {
      cards.push({ id: `${book.slug}-${ch.slug}-book`, title: `${ch.number}장 ${ch.title} · 학생용 교재`, bookSlug: book.slug, unitSlug: ch.slug, schoolLevel: book.schoolLevel, type: "학생용 교재", area: ch.area, difficulty: "표준", status: "제공" });
      cards.push({ id: `${book.slug}-${ch.slug}-ppt`, title: `${ch.number}장 ${ch.title} · 수업 PPT`, bookSlug: book.slug, unitSlug: ch.slug, schoolLevel: book.schoolLevel, type: "수업 PPT", area: ch.area, difficulty: "표준", status: "준비 중" });
      cards.push({ id: `${book.slug}-${ch.slug}-guide`, title: `${ch.number}장 ${ch.title} · 교사용 지도서`, bookSlug: book.slug, unitSlug: ch.slug, schoolLevel: book.schoolLevel, type: "교사용 지도서", area: ch.area, difficulty: "표준", status: "준비 중" });
      cards.push({ id: `${book.slug}-${ch.slug}-rubric`, title: `${ch.number}장 ${ch.title} · 융합 프로젝트 평가 루브릭`, bookSlug: book.slug, unitSlug: ch.slug, schoolLevel: book.schoolLevel, type: "평가 루브릭", area: ch.area, difficulty: "표준", status: "준비 중" });
    }
    for (const ap of book.appendices) {
      cards.push({ id: `${book.slug}-${ap.slug}-book`, title: `${ap.code} ${ap.title} · 부록 워크북`, bookSlug: book.slug, unitSlug: ap.slug, schoolLevel: book.schoolLevel, type: "부록 워크북", area: ap.area, difficulty: ap.difficulty === "중" ? "표준" : "심화", status: "제공" });
    }
  }
  return cards;
}

export const RESOURCES: ResourceCard[] = buildResources();

// ---------------------------------------------------------------------------
// 실습 플랫폼 (부록 12권을 "실습" 관점으로 재구성)
// ---------------------------------------------------------------------------

export interface PracticeItem {
  slug: string;
  appendix: Appendix;
  book: Book;
  chapter: Chapter | undefined;
  estimatedTime: string;
  checklist: string[];
}

export const PRACTICE_ITEMS: PracticeItem[] = [...ai1Appendices, ...ai2Appendices].map((ap) => {
  const book = bookBySlug(ap.bookSlug)!;
  return {
    slug: ap.slug,
    appendix: ap,
    book,
    chapter: chapterForAppendix(ap),
    estimatedTime: `${ap.periods}차시 (약 ${ap.periods * 50}분)`,
    checklist: [
      "학생 기기에서 데이터 파일(CSV/JSON)이 정상적으로 열리는지 사전 확인",
      "개인정보·저작권 유의사항을 실습 전 공지",
      "외부 AI 도구를 쓰는 경우 학교 계정 정책 확인",
      "접속 오류 발생 시 대체 활동(오프라인 손계산 워크시트) 준비",
    ],
  };
});

export const practiceBySlug = (slug: string) => PRACTICE_ITEMS.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// 연구·정책 자료 (curriculum/ 폴더 문서를 카드로 재구성 — 실제 문서 존재, 요약은 편집)
// ---------------------------------------------------------------------------

export interface ResearchDoc {
  id: string;
  title: string;
  category: string;
  summary: string;
  sourceFile: string;
  updated: string;
}

export const RESEARCH_DOCS: ResearchDoc[] = [
  { id: "curriculum-map", title: "인공지능1·2 성취기준 매핑표", category: "교육과정 연계", summary: "2022 개정 고등학교 인공지능 성취기준 6개 영역·23개 항목을 인공지능1(원리 이해)·인공지능2(프로젝트 수행) 12개 장에 전량 매핑했다.", sourceFile: "curriculum/achievement_standards.md", updated: "2026-07-06" },
  { id: "g1-confirmed", title: "고등학교 1학년 교과서·부록 확정본", category: "교재 설계", summary: "인공지능1 6개 장(64차시)과 부록 6권(29차시)의 실물 기준 최종 구성, 데이터셋 연계, 집필 일정.", sourceFile: "curriculum/G1_CONFIRMED.md", updated: "2026-07-06" },
  { id: "g2-confirmed", title: "고등학교 2학년 교과서·부록 확정본", category: "교재 설계", summary: "인공지능2 6개 장과 부록 6권의 실물 기준 최종 구성 — 고1이 원리 이해라면 고2는 프로젝트 수행 중심.", sourceFile: "curriculum/G2_CONFIRMED.md", updated: "2026-07-06" },
  { id: "textbook-policy", title: "교과서 집필 정책", category: "집필 원칙", summary: "워크북 형식(단원 미리보기→개념 학습→문제 발견→융합 프로젝트), 흑백 인쇄 친화, 학생 주체 서술 원칙을 규정한다.", sourceFile: "curriculum/textbook_policy.md", updated: "2026-06-23" },
  { id: "scope-sequence", title: "교과서·부록 범위와 계열", category: "집필 원칙", summary: "본교재 1권 + 프로젝트형 심화 부록 1권 + 공통 데이터셋 1세트로 이루어진 산출물 구조와 난도 원칙.", sourceFile: "curriculum/scope_and_sequence.md", updated: "2026-06-23" },
  { id: "author-style-guide", title: "저자 문체·용어 가이드", category: "집필 원칙", summary: "머신러닝(기계학습 X), 라벨(레이블 X) 등 용어 통일 규칙과 한다체/합니다체 문체 구분 기준.", sourceFile: "textbook/AUTHOR_STYLE_GUIDE.md", updated: "2026-07-05" },
];

// ---------------------------------------------------------------------------
// 수업 활용 시나리오 — 각 장의 융합 프로젝트를 바탕으로 한 예시 시나리오.
// 실제 학교 적용 사례가 아직 없으므로 "예시"임을 명시한다.
// ---------------------------------------------------------------------------

export interface ScenarioCase {
  id: string;
  bookSlug: "ai1" | "ai2";
  chapterSlug: string;
  title: string;
  format: string;
  summary: string;
}

export const SCENARIO_CASES: ScenarioCase[] = [
  { id: "case-ai1-ch01", bookSlug: "ai1", chapterSlug: "ch01", title: "학교 민원 분류 시스템 기획하기", format: "4차시 · 모둠 프로젝트", summary: "학교 민원 데이터를 분류 기준으로 나누고, AI 인프라 선택지를 비교해 기획안을 작성하는 시나리오." },
  { id: "case-ai1-ch02", bookSlug: "ai1", chapterSlug: "ch02", title: "스마트팜 수확량 예측 시스템 설계하기", format: "4차시 · 모둠 프로젝트", summary: "센서 데이터를 벡터로 표현하고 신뢰성을 검증해 수확량 예측 시스템을 설계하는 시나리오." },
  { id: "case-ai1-ch04", bookSlug: "ai1", chapterSlug: "ch04", title: "우리 학교 안전 지킴이 카메라 기획하기", format: "4차시 · 모둠 프로젝트", summary: "신경망 기반 이미지 인식의 활용과 한계를 짚어보며 교내 안전 시스템을 기획하는 시나리오." },
  { id: "case-ai2-ch03", bookSlug: "ai2", chapterSlug: "ch03", title: "전투 시뮬레이션 승패 예측 모델 완성하기", format: "6차시 · 모둠 프로젝트 · 수행평가 연계", summary: "특징 추출부터 혼동행렬 기반 성능 평가까지, 모델을 선택하고 개선하는 전 과정을 다루는 시나리오." },
  { id: "case-ai2-ch04", bookSlug: "ai2", chapterSlug: "ch04", title: "학교 축제·동아리 자동화 한 바퀴 돌리기", format: "6차시 · 모둠 프로젝트 · 포트폴리오 발표", summary: "기획부터 프로토타입 구현, 반복 개선, 발표까지 AI 프로젝트 전 과정을 수행하는 시나리오." },
  { id: "case-ai2-ch05", bookSlug: "ai2", chapterSlug: "ch05", title: "근거 기반 팩트체크 카드 만들기", format: "4차시 · 모둠 프로젝트", summary: "피드백 루프로 프롬프트를 개선하고 멀티모달 산출물로 팩트체크 카드를 제작하는 시나리오." },
];

// ---------------------------------------------------------------------------
// 사이트 전역 메뉴 · 브랜드 문구
// ---------------------------------------------------------------------------

// 사이트의 뼈대는 세 기둥으로 구성된다: 프레임워크(AI교육 2.0 모형) ·
// 교육과정(Sejahtera AI 인공지능1·2 교과서) · 실습체험(추후 확정).
export const NAV_ITEMS = [
  { href: "/framework", label: "프레임워크" },
  { href: "/curriculum", label: "교육과정" },
  { href: "/practice", label: "실습체험" },
];

// 세 기둥 안에서 파생되는 보조 페이지 — 헤더 유틸리티·푸터에서 링크된다.
export const UTILITY_LINKS = [
  { href: "/resources", label: "수업자료실" },
  { href: "/research", label: "연구·보고서" },
  { href: "/videos", label: "영상자료" },
  { href: "/cases", label: "수업사례" },
  { href: "/notice", label: "공지·문의" },
];

export const SITE = {
  name: "AI교육 2.0 교수학습 플랫폼",
  shortName: "AIEDU 2.0",
  tagline: "기술을 넘어, 가치와 협력의 AI교육으로",
  subTagline: "AI와 함께 사고하고, 협력하며, 새로운 가치를 만드는 수업을 지원합니다.",
  heroSub: "AI교육 2.0 프레임워크를 뼈대로, 고등학교 인공지능 교과서와 실습 체험을 한곳에서 제공하는 교수학습 플랫폼입니다.",
};
