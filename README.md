# UN_AIbook — AI교육 2.0 교수학습 플랫폼 (프로토타입)

Sejahtera AI 인공지능 기초 교과서 프로젝트의 웹사이트 프로토타입. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## 사이트 구조

- **프레임워크** (`/framework`) — 한국인공지능교육학회의 2025 정책연구보고서 《AI기본사회, 교육의 대전환 — AI교육 2.0 미래를 설계하다》를 근거로 한 교육 철학 (AI교육 2.0 모형도, AI사고력 4요소, 인지수준 7단계, AI이해·협력·가치교육 상세)
- **교육과정** (`/curriculum`) — 고등학교: Sejahtera AI의 실제 확정 커리큘럼(인공지능1·2 각 6개 장 + 부록 6권, 성취기준, 데이터셋 연계). 초등학교(1~2·3~4·5~6학년군)·중학교: 국가교육과정 총론 초안의 성취기준(집필 전 단계임을 명시)
- **실습체험** (`/practice`) — 부록 12권을 실습 단위로 재구성 (1차 버전, 계속 확장 예정)
- 보조 페이지: 수업자료실(`/resources`), 연구·보고서(`/research`), 영상자료(`/videos`), 수업사례(`/cases`), 공지·문의(`/notice`), 검색(`/search`)

## 데이터 출처

- `lib/content.ts` — 교육과정 데이터. `curriculum/G1_CONFIRMED.md`, `G2_CONFIRMED.md`, `achievement_standards.md`, `datasets/README.md`, `build_ai*_ch*.py`의 소단원 제목에서 그대로 가져왔다.
- `lib/framework.ts` — 프레임워크 데이터. 한국인공지능교육학회 2025 정책연구보고서 원문에서 정리했다.
- `lib/curriculum-standards.ts` — 초·중학교 교육과정 성취기준. `인공지능_교육과정_총론_작업중.docx`와 `UN AI교재 개발.xlsx`(둘 다 이 폴더 루트에 있음)에서 그대로 가져왔다. 총론 자체가 "작업 중" 초안이며, 이 학년군들은 성취기준만 확정되고 교재는 아직 집필 전이다.
- 영상·연구자료 다운로드·사례·공지는 아직 실제 산출물이 없으므로 각 페이지에 "준비 중"으로 정직하게 표시했다.

## 개발 환경 (중요)

이 프로젝트는 Google Drive로 동기화되는 `G:\내 드라이브\Dev\UN_AIbook`에 소스가 위치하지만, **`node_modules`는 Google Drive의 가상 파일시스템이 NTFS 접합점(junction)을 지원하지 않아 로컬 디스크(`C:\Users\seofu\dev-local\UN_AIbook`)에 별도로 둔다.** 실제 `npm install` / `npm run dev` / `npm run build`는 로컬 경로에서 실행하고, 완성된 소스만 이 폴더로 동기화한다.

```bash
cd C:\Users\seofu\dev-local\UN_AIbook
npm run dev
```

**⚠️ 동기화 시 주의**: 이 Drive 폴더 루트에는 `UN AI교재 개발.xlsx`, `인공지능_교육과정_총론_작업중.docx` 등 소스 코드가 아닌 참고자료도 함께 들어 있다. 로컬 → Drive로 동기화할 때 절대 폴더 전체를 `robocopy /MIR`(삭제 동반 미러)하지 말 것 — `app/`, `lib/`, `components/`, `public/`과 알려진 설정 파일만 골라 삭제 없이 복사한다.

## 명명 관련 참고

"AI교육 2.0"은 한국인공지능교육학회가 발표한 실제 정책연구모형이다 (`/framework` 페이지에 출처 명시). 이 사이트 자체의 제목("AI교육 2.0 교수학습 플랫폼")은 Sejahtera AI 프로젝트가 임시로 쓰는 작업명이며, 최종 브랜드명은 별도로 확정해야 한다.
