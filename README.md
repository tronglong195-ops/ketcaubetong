# Thiết kế kết cấu bê tông cốt thép theo TCVN 5574:2018

Engineering web application để học tập, tra cứu và trực quan hóa kết cấu bê tông cốt thép theo định hướng TCVN 5574:2018.

## Technology

- React.js + TypeScript + Vite
- Tailwind CSS
- React Router
- Three.js, @react-three/fiber, @react-three/drei
- Zustand
- Framer Motion
- KaTeX
- Recharts
- Lucide React
- Vitest, ESLint, TypeScript strict

## Installation

```bash
pnpm install
pnpm dev
```

## Build And Test

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Folder Structure

```text
src/
  app/                 Router and app configuration
  components/          Layout, UI, charts, formula and engineering panels
  data/                Standards, formulas, lessons and model metadata
  features/            Home, Structural Lab, Lesson and Calculator pages
  store/               Zustand state for theme and 3D model controls
  three/               R3F scenes and engineering 3D models
  types/               Engineering domain types
  utils/               Calculation utilities with tests
```

## 3D Architecture

The MVP focuses on a real RC beam vertical slice:

- Concrete beam body with clipping plane for section cut.
- Top and bottom longitudinal bars modeled as cylinders.
- Closed stirrups modeled from round steel segments, not box placeholders.
- Supports, load arrows, dimensions, hover tooltip and click selection.
- X-Ray, reinforcement-only, exploded view, load animation and camera focus.
- Desktop 3-panel lab plus mobile fullscreen-style viewer and bottom sheet.

## Calculation Architecture

Calculation utilities live outside React components in `src/utils`. Current formulas are structural mechanics and geometry helpers:

- Simply supported beam under uniform distributed load.
- Rectangular section inertia.
- Circular steel area.
- Steel weight by density.

These utilities are covered by Vitest.

## Standard Data Architecture

TCVN references are separated in `src/data/standards/tcvn5574.ts`. Clause fields are intentionally `null` until verified against the official standard. UI components read references by ID instead of hard-coding technical claims.

## Responsive Architecture

The app shell has:

- Desktop sidebar with progress and search.
- Mobile drawer.
- Sticky mobile bottom navigation.
- 3D Lab layout that collapses to a mobile viewer.
- Mobile selected-object bottom sheet.
- Safe-area-aware fullscreen lab mode.

## Disclaimer

Ứng dụng phục vụ mục đích học tập, trực quan hóa và hỗ trợ kỹ thuật. Các kết quả thiết kế công trình thực tế phải được kiểm tra bởi kỹ sư có năng lực phù hợp và đối chiếu đầy đủ với hồ sơ khảo sát, tải trọng, mô hình tính toán và các tiêu chuẩn, quy chuẩn hiện hành.
