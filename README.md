# 刊物编发台

学术刊物编辑部管理投稿与审稿，核对刊期与页码后保存可重新打开。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── src/views/WorkbenchView.vue  全部模块共享工作台
│   ├── src/domain/           每个模块独立数据计算与状态逻辑
│   ├── src/api/local-service.ts   本地数据服务：列表、筛选、动作流转、导出
│   ├── src/data/             模块元数据 / 示例数据 / localStorage 持久化
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建并预览：

```bash
cd frontend
npm run build
npm run preview
```

预览同时提供运营概览、投稿登记等工作台页面和 `/desk.html` 的现场简报编辑台。
普通生产构建不生成 SourceMap。需要在本机调试时，可在单独的输出目录构建，例如
`INTERNAL_DEBUG=1 npm run build -- --outDir dist-internal`。该目录只用于编辑部诊断。

在现场简报编辑台保存正文后，填写交接刊次并送交印务。用同一浏览器打开简报印务交接，
可以选择相应刊次、核对公示正文并签领纸样。刷新后仍可按刊次重开本次签领回执。

在 `frontend/` 执行 `npm run stage:edition -- journal-07` 可打包新的本地试刊。
`editions/journal-07/reader-site/` 是读者站。`editor-archive/` 留在编辑部，保存同一次构建
的映射文件和脚本摘要。不同刊次使用各自的编号。

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 投稿登记 | `submission` | 投稿登记 | 稿件标题、投稿编号、通讯作者 |
| 同行评审 | `peerreview` | 同行评审 | 评审编号、评审意见、评审结论 |
| 审稿人库 | `reviewer` | 审稿人库 | 审稿人姓名、研究领域、审稿数量 |
| 修回记录 | `revision` | 修回记录 | 修回编号、修回说明、修回日期 |
| 编委决议 | `decision` | 编委决议 | 决议编号、决议结论、决议日期 |
| 文字编辑 | `copyedit` | 文字编辑 | 编辑批次、负责编辑、完成日期 |
| 排版校样 | `typesetting` | 排版校样 | 校样编号、排版页码、校样日期 |
| 封面设计 | `cover` | 封面设计 | 封面方案、设计人员、完成日期 |
| ISSN登记 | `issn` | ISSN登记 | ISSN号、登记年份、卷期信息 |
| 刊期编排 | `issueplan` | 刊期编排 | 刊期标识、页码起止、出版日期 |
| 页码预算 | `pagebudget` | 页码预算 | 预算刊期、分配页数、实际页数 |
| 伦理审查 | `ethics` | 伦理审查 | 审查编号、审查结论、审查日期 |
| 查重检测 | `plagiarism` | 查重检测 | 检测编号、相似比例、检测日期 |
| 作者通讯 | `authorcomm` | 作者通讯 | 通讯编号、通讯主题、发送日期 |
| 订阅清单 | `subscribe` | 订阅清单 | 订阅单位、订阅份数、起订日期 |
| 印务登记 | `printorder` | 印务登记 | 印务编号、印刷数量、交货日期 |
| 数字发行 | `digital` | 数字发行 | 平台名称、上线日期、访问统计 |
| 归档索引 | `indexing` | 归档索引 | 索引年份、卷号、收录范围 |

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue`，读写统一走
  `frontend/src/api/local-service.ts`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `journal-desk:entries` 这一项，或调用 `resetModule(模块)`。
