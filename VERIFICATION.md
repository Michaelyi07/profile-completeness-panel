# VERIFICATION — profile-completeness-panel (S3-DASH-008)

## Environment
- Windows x64; Node v22.22.2; npm 10.9.7
- Installed (npm registry 2026-11-28): react 18.3.x, tdesign-react 1.18.6, echarts 6.1.0, vitest 3.x, vite 6.4.x, @playwright/test 1.49.x, chromium headless-shell 1243
- Note: tdesign-react@^1.19.0 not found on npmjs registry (npmjs latest is 1.18.x); pinned ^1.18.0 → 1.18.6 installed.

## Unit tests (jsdom via Vitest)
$ npx tsc --noEmit            -> 0 errors
$ npx vitest run
  tests/sort.test.tsx (5) + tests/drawer.test.tsx (4) + tests/panel.test.tsx (5) = 14 passed
  AC-2: sortManagers pure function (asc/desc/enterpriseCount/barWidth clamp) +
        rendered default order completeness desc: 赵90→李82→孙74→王68→陈57,
        inline bar widths match values (90%/57%)
  AC-3: crmEditRoute('/crm/enterprise/{id}/edit') + every drawer link href asserted;
        threshold filter (<80); drawer opens from 查看未达标企业 button
  AC-1 components: target marker at left:95% with 目标 95% text; gap note
        距目标还差 24 个百分点; at-target shows 已达到目标线; stat cards render

## Screenshots (AC-1, real Chromium via Playwright)
$ npx vite build
$ npx playwright test --config=perf/playwright.config.ts perf/shots.spec.ts
  -> screenshots/panel.png (full page; blue progress bar 本体 + red 95% target
     marker clearly visible on the bar + 差距 note + stat cards + 5-field bar
     chart + sortable manager table + button)
  -> screenshots/unqualified_drawer.png (drawer open: title 未达标企业
     （完整度 < 80%）, blue links per enterprise, 负责人/缺失字段 meta,
     red percentage, overlay dims the background)

## Key integration pitfalls found & fixed (documented)
1. tdesign-react 1.18.6: Drawer/Table are single components — `const {Drawer} = Drawer`/`const {PrimaryTable} = Table` yield undefined (runtime "Element type is invalid").
2. tdesign styles must be imported explicitly (`tdesign-react/es/style/index.css`) — without them Progress collapses and Drawer renders unstyled (first screenshot attempt had an invisible progress bar; fixed and re-captured).
3. Table onChange signature: (data: TableChangeData, context) with data.sorter: TableSort | SortInfo[] — handled both shapes.
4. Progress uses strokeWidth (not stroke); no target-line prop — external marker.
