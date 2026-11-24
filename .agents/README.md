# 项目技能安装记录

安装日期：2026-11-23。技能保存在项目根目录 `.agents/skills/`，由 Git 保存完整文件，不依赖本机 `~/.codex/skills`、符号链接或临时目录。

| 用户指定技能 | 本地入口 | 上游固定版本与目录 |
| --- | --- | --- |
| [canvas-design](https://www.skills.sh/anthropics/skills/canvas-design) | `$canvas-design` | [anthropics/skills @ e4bb5d9](https://github.com/anthropics/skills/tree/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/canvas-design) |
| [critique](https://www.skills.sh/pbakaus/impeccable/critique) | `$critique`，或 `$impeccable critique` | [pbakaus/impeccable @ b49177d](https://github.com/pbakaus/impeccable/tree/b49177d32788f2dc585c42831d845dacf1ebed2c/.agents/skills/impeccable) |
| [apple-design](https://www.skills.sh/emilkowalski/skills/apple-design) | `$apple-design` | [emilkowalski/skills @ 64eb3de](https://github.com/emilkowalski/skills/tree/64eb3deb9a5fbfa041faf783e0bc3fd635872e9c/skills/apple-design) |

## 安装内容

- 使用 Codex 内置 skill-installer 的 `install-skill-from-github.py`，通过 `--repo`、`--path`、`--ref <完整 commit SHA>`、`--dest .agents/skills --method download` 安装上述固定版本。
- canvas-design 包含完整 `canvas-fonts/` 字体及字体许可证，技能许可证为 Apache-2.0。
- apple-design 保留原始技能文件，并补入同一 commit 的仓库根目录 MIT `LICENSE`。
- critique 上游已合并为 Impeccable 子命令，因此保存完整 impeccable 技能包（4.10.0），包括 reference、agents、scripts、数据及仓库根目录 Apache-2.0 `LICENSE`；不依赖旧版 frontend-design 技能。
- `$critique` 的 `SKILL.md` 由上游 `.agents/skills/impeccable/scripts/impeccable pin pin critique` 生成，未手写替代评审规则。启动器经 `chmod +x` 修复 ZIP 下载丢失的执行位，并由 Git 保存为可执行文件。
- `skills.lock.json` 记录完整来源 SHA、文件大小、SHA-256 和执行位。`.gitattributes` 保留第三方技能原始字节，避免跨系统换行转换使校验失效。

## 换电脑继续使用

1. 将本次文件提交并推送后，在新电脑拉取仓库，用 Codex 打开仓库根目录。在下一轮对话中使用 `$canvas-design`、`$critique` 或 `$apple-design`；若技能列表尚未刷新，重新打开项目对话。
2. 可在根目录运行 `python3 .agents/verify_skills.py`（Windows 可用 `py .agents/verify_skills.py`），检查技能是否完整、是否被 Git 忽略、执行位是否正确。
3. 无需重新安装技能或运行 npm。canvas-design 生成具体 PDF/PNG 时使用的绘图工具按任务需要准备；字体已在仓库中。
4. Impeccable 启动器需按系统下载引擎 0.1.27。macOS/Linux 使用 `.agents/skills/impeccable/scripts/impeccable`；Windows 使用同目录 `impeccable.cmd`。首次运行需要网络及缓存写入权限；启动器按照已入库 `VERSION` 和 `engine-checksums.txt` 下载、校验对应二进制。macOS/Linux 需要 `curl` 或 `wget` 及 SHA-256 工具；Windows 启动器使用 PowerShell。
5. 默认引擎缓存位于用户目录 `.impeccable`；可通过 `IMPECCABLE_HOME` 指向其他可写目录。离线电脑需要预先准备匹配版本的引擎，通过 `IMPECCABLE_BIN` 指定。引擎二进制属于各电脑运行缓存，不纳入项目；项目内 `scripts/bin/` 也明确忽略。

## 更新与验证

更新时先检查上游变更，再替换对应完整目录及许可证；更新来源 commit，重新生成 critique 快捷入口及文件清单。不要只替换 `SKILL.md` 而漏掉引用资料。不要直接运行不固定版本的更新命令。

安装时已检查：上游文件完整性、官方 critique pin 命令、启动器实际运行、Git 忽略规则、可执行模式和 Git 导出后校验。这里只安装工具，没有运行设计评审或修改网站页面。
