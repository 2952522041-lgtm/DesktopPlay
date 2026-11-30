# T049 · 发布 DesktopPet v2.3.0

2026-11-30，负责人 Codex。关联 [R050](../REQUIREMENTS.md#r050发布-desktoppet-v230t049)。在 `D:\desktop1\DesktopPlay` 的 `release/T049-v230` 分支准备，目标为 `main`。基准为 PR #46 已合入的远程主线 `a440330`，起始工作区干净。发布准备提交为 `a872404`，[PR #47](https://github.com/Forest-Wood/DesktopPlay/pull/47) 合入主线 `7eb48be`，正式标签 `v2.3.0` 指向该提交。

- 最新正式版为 v2.2.1。Gemini 额度布局为 patch，双桌宠快捷切换为 minor，合并取 minor。三条用户变更见[公告](../releases/v2.3.0.md)。
- 本地 `npm.cmd run release:prepare -- --base 2.2.1 --types patch,minor --notes .tmp/T049-notes.md`、`npm.cmd run release:check` 与 `npm.cmd run build` 通过。[发布 PR 的 Windows CI](https://github.com/Forest-Wood/DesktopPlay/actions/runs/46368688637) 通过单测、构建、两套文件助手验证及 24 项 Electron 冒烟。[发布提交的主线 CI](https://github.com/Forest-Wood/DesktopPlay/actions/runs/46369095458) 通过。
- 滚动清理了 T047 的隔离冒烟输出及对应测试 profile，保留 T048 的验证产物。
- [发布工作流](https://github.com/Forest-Wood/DesktopPlay/actions/runs/46369117493) 已验证 Windows x64 包、更新运行依赖及草稿资源，并于 2026-11-30 14:51:56（Asia/Shanghai）发布[最新正式版](https://github.com/Forest-Wood/DesktopPlay/releases/tag/v2.3.0)。
- 独立下载六项公开附件到 `.tmp/T049-public`，逐项查验文件大小及 GitHub SHA-256。安装版与 `latest.yml` 的 SHA-512 匹配，两款 EXE 与 `SHA256SUMS.txt` 匹配，免安装版 blockmap 结构通过校验；仓库、GitHub Release 与应用内公告一致。
- 真实设备安装和升级未执行。本次发布及公开下载验收完成。
