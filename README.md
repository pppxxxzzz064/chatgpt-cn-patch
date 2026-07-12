# ChatGPT/Codex Desktop 中文补丁

这是一个 Windows 版 ChatGPT/Codex Desktop 的本地中文补丁，用来补全官方桌面应用里还没有完全汉化的顶部菜单、右键菜单和部分命令文字。

补丁不会修改官方安装目录。它会复制一份官方应用到公共目录，再修改副本里的 `resources/app.asar`。

## 支持范围

- 顶部菜单：文件、编辑、视图、帮助
- 文件菜单：新建窗口、新建任务、打开文件夹、关闭、设置、退出登录、退出
- 编辑菜单：撤销、重做、剪切、复制、粘贴、删除、全选
- 视图菜单：侧边栏、底部面板、文件树、浏览器标签页、地址栏、缩放、全屏
- 帮助菜单：文档、键盘快捷键、新功能、故障排除、系统状态、发送反馈、关于
- 部分右键菜单和命令菜单：复制链接地址、在外部浏览器中打开、重新加载、检查等

## 使用前准备

1. 安装官方 ChatGPT/Codex Desktop。
2. 安装 Node.js，并确保命令行能运行 `node`。
3. 完全退出 ChatGPT/Codex，包括右下角系统托盘里的后台进程。

检查 Node.js：

```powershell
node --version
```

## 一键使用

下载本项目后，双击运行：

```text
Start-ChatGPT-CN-auto.cmd
```

它会自动：

1. 查找当前官方安装版本。
2. 复制官方应用到 `%PUBLIC%\ChatGPT-CN\app`。
3. 对副本打中文补丁。
4. 启动补丁版 ChatGPT/Codex。

以后建议只通过 `Start-ChatGPT-CN-auto.cmd` 或它的桌面快捷方式启动。不要点官方图标，否则会启动未打补丁的官方版。

## 手动命令

查看可补丁项：

```powershell
node .\patch-chatgpt-cn.js status
```

生成补丁版：

```powershell
node .\patch-chatgpt-cn.js patch
```

指定输出目录：

```powershell
node .\patch-chatgpt-cn.js patch --target "%PUBLIC%\ChatGPT-CN\app"
```

恢复指定补丁目录：

```powershell
node .\patch-chatgpt-cn.js restore --target "%PUBLIC%\ChatGPT-CN\app"
```

## 常见问题

### 为什么不能直接点官方图标？

官方图标会启动 Microsoft Store 安装目录里的官方程序，不会经过补丁启动器。这个项目不修改官方安装本体，所以需要通过补丁启动器启动副本。

### 为什么提示 ChatGPT/Codex is still running？

说明官方版或补丁版还在运行。请在应用菜单里选择退出，并检查系统托盘，完全退出后再运行启动器。

### 官方更新后怎么办？

重新运行 `Start-ChatGPT-CN-auto.cmd`。它会按当前官方版本重新复制并打补丁。

### 出现 failed to start 怎么办？

先确认使用的是最新版补丁脚本，然后完全退出应用，重新运行 `Start-ChatGPT-CN-auto.cmd`。如果仍失败，请附上 `%PUBLIC%\ChatGPT-CN\launcher.log` 和错误截图。

## 安全说明

脚本只在本机读取官方应用文件、复制目录、修改本地 `app.asar` 副本，不会上传账号信息，也不接入第三方服务。建议使用前自行审阅 `patch-chatgpt-cn.js`。

## 免责声明

这是非官方补丁，可能会因为官方应用更新而失效。请自行承担使用风险。官方应用本体不会被修改，删除 `%PUBLIC%\ChatGPT-CN` 即可移除补丁版副本。
