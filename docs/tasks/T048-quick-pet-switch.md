# T048 · 双桌宠快捷切换

2026-11-30，负责人 Codex。关联 [R049](../REQUIREMENTS.md#r049双桌宠快捷切换t048)，依赖 [T047](T047-gemini-quota-layout.md)。工作目录为 `D:\desktop1\DesktopPlay`，分支为 `feat/T048-quick-pet-switch`，目标为 `main`，基准为 T047 的本地结果提交 `158c411`。开始时工作区干净。实现提交为 `5cf8ce2`。[PR #46](https://github.com/Forest-Wood/DesktopPlay/pull/46) 包含 T047 和 T048，目标为 `main`。本任务修改为本任务的共享配置、主进程校验、桌宠及设置界面、演示、相关测试及交接文档。

## 行为与验收

- 「伙伴 → 角色与模式」可选择三种配对，沿用设置草稿的保存和放弃操作。默认及旧配置使用 GPT ↔ Gemini。主进程校验 `AppSettings.quickSwitchPair`，沿用原设置持久化与状态广播。浏览器演示使用本地存储。
- 完整和简洁模式都在配对成员底部提供同尺寸的「刷新」「切换」「更多」。第三只角色隐藏中间按钮。直接点击切换进入目标用量页并恢复造型；更多菜单换角色仍经挽留确认。更新及挽留场景沿用专用操作。
- 已检查 Gemini、GPT 完整与简洁气泡、组合选择器截图。T047 与 T048 的验证均使用隔离数据。

## 验证

| 检查 | T048 工作区结果 |
| --- | --- |
| `npm.cmd run build` | 通过，含类型检查及 Electron 构建 |
| `npm.cmd test -- tests/unit/quick-switch.test.ts tests/unit/services/desktop-service.test.ts tests/unit/renderer/bubble-pages.test.ts` | 通过 47 项，包括三个组合的双向目标与第三只隐藏、旧配置默认值及非法保存 |
| `npm.cmd run test:smoke -- pet-mode.spec.ts gemini.spec.ts reset-cards.spec.ts --grep 'quick switch follows\|Gemini skins\|reset cards keep\|global mode switches' --output=.tmp/T048-smoke` | 通过 4 项。包含两种额度布局、原版与白龙、保存及恢复配对 |
| `npm.cmd run test:smoke -- pet-mode.spec.ts desktop.spec.ts --grep 'quick switch follows\|comic bubble pages' --output=.tmp/T048-switch` | 通过 2 项。最终设置控件样式、真实按钮点击、旧菜单的挽留确认均通过 |
| Edge 无头浏览器，临时回环服务及全新浏览器上下文 | 通过。设置保存 DeepSeek ↔ Gemini，重新进入桌宠页后双向点击成功，Gemini 显示两列演示额度 |
| 真实账户、安装包及完整 CI | 未运行 |

已清理 T046 的隔离冒烟目录、公开下载校验副本、临时校验脚本、说明与 PR 草稿。保留正式发布记录、T047／T048 验证图及手动保留目录。下一步为 PR 审查。
