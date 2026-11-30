# T049 · 发布 DesktopPet v2.3.0

2026-11-30，负责人 Codex。关联 [R050](../REQUIREMENTS.md#r050发布-desktoppet-v230t049)。在 `D:\desktop1\DesktopPlay` 的 `release/T049-v230` 分支准备，目标为 `main`。基准为 PR #46 已合入的远程主线 `a440330`，起始工作区干净。新增修改为版本、公告与发布交接文档，结果提交：未提交。

- 最新正式版为 v2.2.1。Gemini 额度布局为 patch，双桌宠快捷切换为 minor，合并取 minor。三条用户变更见[公告](../releases/v2.3.0.md)。
- 本地 `npm.cmd run release:prepare -- --base 2.2.1 --types patch,minor --notes .tmp/T049-notes.md`、`npm.cmd run release:check` 与 `npm.cmd run build` 通过。完整 Windows CI、打标签及公开资源校验待完成。
- 滚动清理了 T047 的隔离冒烟输出及对应测试 profile，保留 T048 的验证产物。
- 验收以标签与主线发布提交一致、Windows CI 和发布工作流通过、六项公开附件及更新公告核验通过为准。真实设备安装和升级未执行。
