# profile-completeness-panel

S3-DASH-008 会员空间平台 · 资料完整度面板的图表与未达标清单（React + TypeScript + TDesign + echarts）。

## Scope (per order)
整体完整度进度条（标出 95% 目标线与差距）／按会员经理表格（企业数、完整度单元格内嵌条形、可排序）／缺失最多的 5 个字段条形图／能力卡完成率与新鲜度指标卡／「查看未达标企业」抽屉（列出完整度低于 80% 的企业，可跳转 CRM 编辑页）。接口先 mock（`src/mock.ts` 确定性虚构数据）。

## Run / Test

All commands are npm scripts — identical in cmd / Git Bash / any shell on Windows x64 (verified, see VERIFICATION.md environment).

```sh
npm install
npm run typecheck      # tsc --noEmit（0 错误）
npm test               # vitest run（14 tests）
npm run dev            # demo ?drawer=1 自动开抽屉
npm run build && npm run preview
npm run shots          # AC-1 截图（需 npx playwright install chromium）
```

## Integration points (order dependency clause: stub/mock first)
- S2-WB：组件零全局依赖，props 传入数据即可挂接（`CompletenessPanelProps`）。
- 面板数据源接口（summary/managers/fieldGaps/stats/unqualified）当前由 `src/mock.ts` 桩提供；真实接口就绪后按类型替换（`src/types.ts` 契约）。
- CRM 编辑页路由：`/crm/enterprise/{enterpriseId}/edit`（`crmEditRoute`），跳转由 CRM 模块工单承接。

## Component map
- `src/components/ProgressWithTarget.tsx` — TDesign Progress（theme plump）+ 外层 relative 容器绝对定位红色目标线 marker（官方无目标线 prop）+ 差距标注。
- `src/components/ManagerTable.tsx` — TDesign Table 受控排序（`sorter` + `onChange(data.sorter)`），完整度列 `cell` 内嵌条形（纯函数 `barWidth` 可单测）。
- `src/charts/FieldGapsChart.tsx` — echarts 6.1.0 薄封装（init/setOption/ResizeObserver/dispose ≈40 行；TDesign 无官方图表库，tdesign-chart npm 不存在——知识卡已记录）。echarts 本地打包、运行时无数据外发，符合「不得引入向境外发送数据的第三方 SDK」。
- `src/components/UnqualifiedDrawer.tsx` — TDesign Drawer 受控 visible；企业名称为站内链接指向 CRM 编辑页。
- `src/components/StatCards.tsx` — 指标卡（能力卡完成率/资料新鲜度，trend 上/下配色）。

## Test evidence
- 14/14 jsdom tests（AC-2 排序、AC-3 抽屉链接、目标线/差距/指标卡、mock 不变量）——VERIFICATION.md §Unit tests
- AC-1 截图：`screenshots/panel.png`（进度条本体+红色 95% 目标线清晰压线）、`screenshots/unqualified_drawer.png`（抽屉+遮罩+蓝色链接）

## Data & confidentiality
mock 数据全部虚构（晨曦科技（虚构）等，负责人为虚构经理）；无客户名称；无真实 PII（无手机号，联系电话字段缺失统计仅为字段名）；echarts/tdesign 本地打包无外发；配置不涉及密钥。
