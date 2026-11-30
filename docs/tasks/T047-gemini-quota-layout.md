# T047 · Gemini 额度气泡布局

2026-11-30，负责人 Codex。关联 [R048](../REQUIREMENTS.md#r048gemini-气泡采用-gpt-额度布局t047)，依赖 T044／T045。在 `D:\desktop1\DesktopPlay` 的 `fix/T047-gemini-quota-layout` 开发，目标为 `main`，基准为已核实的远程主线 `f660fc2`。开始时工作区干净，新增修改为本任务的渲染、样式、测试及文档。实现提交为 `158c411`，已作为 T048 分支基准。

Gemini 复用 GPT 的额度窗口组件。完整模式含订阅方案、大字百分比与带本地时间提示的倒计时；简洁模式显示两列标签及剩余百分比。修正小报告中的旧窗口数量。设置首页和账户页仍使用各自原有布局。

- `npm.cmd run build` 通过，首次类型检查发现账户页遗留旧布局参数，修正后通过。
- `npm.cmd test -- tests/unit/renderer/quota.test.ts tests/unit/services/gemini.test.ts` 通过 15 项。
- `npm.cmd run test:smoke -- gemini.spec.ts reset-cards.spec.ts pet-mode.spec.ts --grep 'Gemini skins|reset cards keep|global mode switches' --output=.tmp/T047-smoke` 通过 3 项，包含两种模式、0% 和未提供、账户页与 GPT 回归验证。截图保存在该输出目录。
- 滚动清理了主目录的 T045 PR 草稿、T044/T045 联合冒烟产物及 T045 工作树内的两份测试 profile、独立冒烟结果与草稿。保留工作树及其跟踪文件。
- 未运行真实账户或安装包测试。已与 T048 集成，见 [PR #46](https://github.com/Forest-Wood/DesktopPlay/pull/46)，待审查。
