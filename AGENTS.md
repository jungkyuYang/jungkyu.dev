# jungkyu.dev — FSD(Feature-Sliced Design) & TypeScript 단일 작업 지침

이 문서는 Codex · Claude · Antigravity 등 어떤 에이전트가 투입되더라도 동일한 **FSD 폴더 구조·Public API·TypeScript 기준**을 유지하기 위한 단일 원본 규칙입니다. (`CLAUDE.md`는 `@AGENTS.md` 참조만 둡니다.)

---

## 1. 레이어 계층과 단방향 의존성 (Strict Top-Down)

```text
src/
├── app/        # Next.js App Router (라우팅·레이아웃·API Route·전역 CSS만 담당, views 계층 중복 금지)
├── widgets/    # 독립적으로 조합되는 화면 블록 (bento-grid, navigation, fixed-projects, pdf-preview 등)
├── features/   # 사용자 액션 단위 비즈니스 기능 (필요 시 추가)
├── entities/   # 도메인 모델·UI·데이터 가공 (projects, user 등)
└── shared/     # 도메인 무관 공용 계층 (ui, lib, api, constants, model, providers)
```

- **의존성 방향 (절대 규칙)**:
  `app` → `widgets` → `features` → `entities` → `shared`
  - 하위 레이어는 상위 레이어를 절대 import하지 않는다. (`shared` → `entities` 금지, `entities` → `widgets` 금지)
  - 같은 레이어 내 서로 다른 슬라이스 간 직접 참조를 피하고, 조합이 필요하면 상위 레이어(`widgets` 또는 `app`)에서 조합한다.

---

## 2. 슬라이스 내부 세그먼트 표준 (Slice Template)

새 슬라이스(`widgets/<slice>` · `features/<slice>` · `entities/<slice>`)를 만들 때는 아래 세그먼트만 사용한다.

```text
<slice>/
├── ui/         # React 컴포넌트 (*.tsx) — JSX는 ui/에만 배치, Client Hook 사용 시 최상단 'use client' 명시
├── model/      # Context · Zustand store · 도메인 타입 (*.ts) — ui/ import 금지
├── lib/        # 순수 가공 함수 · 커스텀 훅 (*.ts) — ui/ import 금지
├── config/     # 순수 선언 데이터 (*.ts) — React·HTTP·store import 금지
├── api/        # REST 정의는 entities/*/api만 소유 (features/widgets에는 api/ 금지)
└── index.ts    # Public API (신규 슬라이스는 명시적 named re-export 우선)
```

- **목적 기반 폴더명 (`purposeFolder`)**: 신규 모듈에 `components/`, `hooks/`, `utils/`, `helpers/`, `types/`, `constants/` 같은 범용 폴더를 추가하지 않고 목적 기반 폴더명을 사용한다. 기존 레거시 경로(`shared/constants`, `lib/hooks`)는 점진 정리 전까지 동결한다.
- **Public API & 배럴 주의**: 기존 `npm run gen` 자동 배럴은 호환성을 위해 유지하되, **신규 슬라이스·리팩터링에서는 레이어 최상위 통합 배럴(`widgets/index.ts`)과 `export *`를 지양하고 슬라이스 루트 명시적 named re-export로 전환**한다(Next.js 번들 트리쉐이킹·SSR 충돌 방지). `src/widgets/pdf-preview/ui`는 `scripts/generate-indices.mjs`의 `IGNORE_PATHS`에 유지한다.
- **Zustand 셀렉터 규칙**: `useXxxStore()` 무셀렉터 구독 금지 — 반드시 `useXxxStore((s) => s.field)` 또는 콜백 내 `getState()`를 사용한다.

---

## 3. 경로 별칭 (Path Aliases — `tsconfig.json`)

- `@/*` → `./src/*`
- `@app/*` → `./src/app/*`
- `@widgets/*` → `./src/widgets/*`
- `@features/*` → `./src/features/*`
- `@entities/*` → `./src/entities/*`
- `@shared/*` → `./src/shared/*`

---

## 4. TypeScript & 코드 품질 기준

- 모든 신규 코드는 **TypeScript(`.ts`/`.tsx`)**로 작성하며, `@typescript-eslint/no-explicit-any` 규칙을 준수해 `any` 대신 구체적인 인터페이스·제네릭을 사용한다.
- `typescript@5.8.x` (Next.js 15 호환)를 유지한다.
- 동일 이름의 컴포넌트를 서로 다른 위젯에서 중복 export하지 않는다 (`widgets/index.ts` 충돌 방지).
- `useState`·`useEffect`·`createPortal` 등 클라이언트 API를 쓰는 파일은 반드시 첫 줄에 `'use client';`를 명시한다.

---

## 5. 커밋·배포 전 필수 검증 게이트

파일 추가·이동·수정 후 반드시 아래 명령을 통과해야 한다.

```powershell
npm run gen
npx tsc --noEmit
npm run build
```
