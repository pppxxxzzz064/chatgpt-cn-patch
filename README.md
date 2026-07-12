# ChatGPT/Codex Desktop 简体中文补丁

这是一个本地可审计的补丁脚本，面向 Windows 版 ChatGPT/Codex Desktop。它不会连接网络，不会读取账号凭据，不会跳过官方登录，也不会接入第三方模型。

## 设计原则

- 优先补官方中文包遗漏的硬编码英文。
- Microsoft Store/MSIX 版本默认复制到用户目录后修改副本，不原地修改 `WindowsApps`。
- 修改前备份 `app.asar`。
- 支持 `status`、`patch`、`restore` 三个动作。

## 使用

先退出 ChatGPT/Codex 桌面应用，然后在 PowerShell 里运行：

```powershell
cd "C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\chatgpt-cn-patch"
node .\patch-chatgpt-cn.js status
node .\patch-chatgpt-cn.js patch
```

本次已经生成的补丁副本在：

```text
C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN\app
```

新版补丁副本在：

```text
C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN-v2\app
```

补丁完成后，用这里的启动脚本打开：

```text
C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN\启动 ChatGPT 中文补丁版.ps1
```

更推荐使用这个自动更新版启动脚本：

```text
C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN\Start-ChatGPT-CN-auto.ps1
```

新版推荐使用：

```text
C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN-v2\Start-ChatGPT-CN-auto.ps1
```

它每次启动前都会从当前安装的官方版本重新复制并打补丁。这样官方应用更新后，补丁副本也会跟着刷新。

如果当前官方 ChatGPT/Codex 桌面应用已经运行，补丁副本可能会被单实例机制接管，表现为启动脚本无报错但仍打开官方安装目录中的进程。请完全退出官方桌面应用后再启动补丁版。

## 恢复

```powershell
node .\patch-chatgpt-cn.js restore --target "C:\Users\裴祥智\Documents\Codex\2026-07-11\yo\outputs\ChatGPT-CN\app"
```

## 当前补丁范围

- 补充/替换常见硬编码菜单项和命令标题。
- 补充 File/Edit/View/Help 顶栏菜单项，包括新建窗口、新建任务、打开文件夹、撤销、复制粘贴、底部面板、浏览器标签页、文档、故障排除、系统状态、发送反馈等。
- 强制写入 `zh-CN` 语言覆盖配置到补丁版启动环境。
- 保留官方已有的 `native-menu-locales/zh-CN.json` 和 `webview/assets/zh-CN-*.js`。
- 当前 v2 已补丁 21 个 ASAR 内文件，并保留 `resources\app.asar.cnpatch.bak` 作为恢复备份。

后续可以继续扩展 `REPLACEMENTS` 映射来补更多漏翻词条。
