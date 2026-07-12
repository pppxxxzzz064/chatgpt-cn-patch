#!/usr/bin/env node
/* eslint-disable no-console */

const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const DEFAULT_COPY_ROOT = path.join(process.env.PUBLIC || "C:\\Users\\Public", "ChatGPT-CN");
const DEFAULT_COPY_APP = path.join(DEFAULT_COPY_ROOT, "app");

const REPLACEMENTS = [
  ["Force Reload Browser Page", "\u5f3a\u5236\u91cd\u65b0\u52a0\u8f7d\u6d4f\u89c8\u5668\u9875\u9762"],
  ["New Projectless Task", "\u65b0\u5efa\u65e0\u9879\u76ee\u4efb\u52a1"],
  ["Reload Browser Page", "\u91cd\u65b0\u52a0\u8f7d\u6d4f\u89c8\u5668\u9875\u9762"],
  ["Start Performance Trace", "\u5f00\u59cb\u6027\u80fd\u8ddf\u8e2a"],
  ["Toggle Bottom Panel", "\u5207\u6362\u5e95\u90e8\u9762\u677f"],
  ["Open Browser Tab", "\u6253\u5f00\u6d4f\u89c8\u5668\u6807\u7b7e\u9875"],
  ["Toggle Side Panel", "\u5207\u6362\u4fa7\u8fb9\u9762\u677f"],
  ["Toggle File Tree", "\u5207\u6362\u6587\u4ef6\u6811"],
  ["Keyboard shortcuts", "\u952e\u76d8\u5feb\u6377\u952e"],
  ["Keyboard Shortcuts", "\u952e\u76d8\u5feb\u6377\u952e"],
  ["Copy Link Address", "\u590d\u5236\u94fe\u63a5\u5730\u5740"],
  ["Copy link address", "\u590d\u5236\u94fe\u63a5\u5730\u5740"],
  ["Copy conversation path", "\u590d\u5236\u4f1a\u8bdd\u8def\u5f84"],
  ["Copy deeplink", "\u590d\u5236\u6df1\u5ea6\u94fe\u63a5"],
  ["Copy session id", "\u590d\u5236\u4f1a\u8bdd ID"],
  ["Open External Browser", "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00"],
  ["Open in external browser", "\u5728\u5916\u90e8\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00"],
  ["Focus Browser Address Bar", "\u805a\u7126\u6d4f\u89c8\u5668\u5730\u5740\u680f"],
  ["Toggle Pinned Summary", "\u5207\u6362\u56fa\u5b9a\u6458\u8981"],
  ["Toggle Full Screen", "\u5207\u6362\u5168\u5c4f"],
  ["Check for Updates", "\u68c0\u67e5\u66f4\u65b0"],
  ["Open in Browser", "\u5728\u6d4f\u89c8\u5668\u4e2d\u6253\u5f00"],
  ["Command menu", "\u547d\u4ee4\u83dc\u5355"],
  ["Command Menu", "\u547d\u4ee4\u83dc\u5355"],
  ["Open command menu", "\u6253\u5f00\u547d\u4ee4\u83dc\u5355"],
  ["Search Tasks\u2026", "\u641c\u7d22\u4efb\u52a1..."],
  ["Developer Mode", "\u5f00\u53d1\u8005\u6a21\u5f0f"],
  ["Open Settings", "\u6253\u5f00\u8bbe\u7f6e"],
  ["Open Terminal", "\u6253\u5f00\u7ec8\u7aef"],
  ["Focus Terminal", "\u805a\u7126\u7ec8\u7aef"],
  ["Toggle Sidebar", "\u5207\u6362\u4fa7\u8fb9\u680f"],
  ["Open Folder...", "\u6253\u5f00\u6587\u4ef6\u5939..."],
  ["Open Folder\u2026", "\u6253\u5f00\u6587\u4ef6\u5939..."],
  ["Settings...", "\u8bbe\u7f6e..."],
  ["Settings\u2026", "\u8bbe\u7f6e..."],
  ["About ChatGPT", "\u5173\u4e8e ChatGPT"],
  ["About Codex", "\u5173\u4e8e Codex"],
  ["New Window", "\u65b0\u5efa\u7a97\u53e3"],
  ["New Task", "\u65b0\u5efa\u4efb\u52a1"],
  ["New Chat", "\u65b0\u5efa\u804a\u5929"],
  ["Log Out", "\u9000\u51fa\u767b\u5f55"],
  ["Select All", "\u5168\u9009"],
  ["Previous Task", "\u4e0a\u4e00\u4e2a\u4efb\u52a1"],
  ["Next Task", "\u4e0b\u4e00\u4e2a\u4efb\u52a1"],
  ["Zoom In", "\u653e\u5927"],
  ["Zoom Out", "\u7f29\u5c0f"],
  ["Actual Size", "\u5b9e\u9645\u5927\u5c0f"],
  ["Documentation", "\u6587\u6863"],
  ["What's New", "\u65b0\u529f\u80fd"],
  ["Troubleshooting", "\u6545\u969c\u6392\u9664"],
  ["System Status", "\u7cfb\u7edf\u72b6\u6001"],
  ["Send Feedback", "\u53d1\u9001\u53cd\u9988"],
  ["Close", "\u5173\u95ed"],
  ["Undo", "\u64a4\u9500"],
  ["Redo", "\u91cd\u505a"],
  ["Cut", "\u526a\u5207"],
  ["Copy", "\u590d\u5236"],
  ["Paste", "\u7c98\u8d34"],
  ["Delete", "\u5220\u9664"],
  ["Find", "\u67e5\u627e"],
  ["Back", "\u540e\u9000"],
  ["Forward", "\u524d\u8fdb"],
  ["Reload", "\u91cd\u65b0\u52a0\u8f7d"],
  ["Inspect", "\u68c0\u67e5"],
  ["Exit", "\u9000\u51fa"],
  ["Focus Browser Address Bar", "聚焦浏览器地址栏"],
  ["Toggle Pinned Summary", "切换固定摘要"],
  ["Open Settings", "打开设置"],
  ["New Chat", "新建聊天"],
  ["Keyboard shortcuts", "键盘快捷键"],
  ["Keyboard Shortcuts", "键盘快捷键"],
  ["Command menu", "命令菜单"],
  ["Command Menu", "命令菜单"],
  ["Open in Browser", "在浏览器中打开"],
  ["Open External Browser", "在外部浏览器中打开"],
  ["Copy Link Address", "复制链接地址"],
  ["Developer Mode", "开发者模式"],
  ["Focus Terminal", "聚焦终端"],
  ["Toggle Sidebar", "切换侧边栏"],
  ["Toggle Full Screen", "切换全屏"],
  ["Check for Updates", "检查更新"],
  ["About ChatGPT", "关于 ChatGPT"],
  ["About Codex", "关于 Codex"],
];

const MENU_SNIPPET_REPLACEMENTS = [
  [
    "{role:`editMenu`,id:n.To.edit}",
    "{label:`\u7f16\u8f91`,id:n.To.edit,submenu:[{label:`\u64a4\u9500`,role:`undo`},{label:`\u91cd\u505a`,role:`redo`},{type:`separator`},{label:`\u526a\u5207`,role:`cut`},{label:`\u590d\u5236`,role:`copy`},{label:`\u7c98\u8d34`,role:`paste`},{label:`\u5220\u9664`,role:`delete`},{type:`separator`},{label:`\u5168\u9009`,role:`selectAll`}]}"
  ],
  ["{role:`cut`,enabled:", "{label:`\u526a\u5207`,role:`cut`,enabled:"],
  ["{role:`copy`,enabled:", "{label:`\u590d\u5236`,role:`copy`,enabled:"],
  ["{role:`paste`,enabled:", "{label:`\u7c98\u8d34`,role:`paste`,enabled:"],
  ["{role:`quit`,accelerator:", "{label:`\u9000\u51fa`,role:`quit`,accelerator:"],
];

const PATCHABLE_FILE = /\.(js|json|html|css)$/i;
const PATCHABLE_PREFIXES = [
  ".vite/build/",
  "native-menu-locales/",
  "webview/assets/",
];

const WEBVIEW_SAFE_REPLACEMENTS = new Set([
  "Focus Browser Address Bar",
  "Toggle Pinned Summary",
  "Open Settings",
  "New Chat",
  "Keyboard shortcuts",
  "Keyboard Shortcuts",
  "Command menu",
  "Command Menu",
  "Open in Browser",
  "Open External Browser",
  "Copy Link Address",
  "Developer Mode",
  "Focus Terminal",
  "Toggle Sidebar",
  "Toggle Full Screen",
  "Check for Updates",
  "About ChatGPT",
  "About Codex",
  "New Window",
  "New Task",
  "New Projectless Task",
  "Open Folder...",
  "Settings...",
  "Log Out",
  "Toggle Bottom Panel",
  "Open Terminal",
  "Toggle File Tree",
  "Toggle Side Panel",
  "Open Browser Tab",
  "Reload Browser Page",
  "Previous Task",
  "Next Task",
  "Zoom In",
  "Zoom Out",
  "Actual Size",
]);

function usage() {
  console.log(`Usage:
  node patch-chatgpt-cn.js status [--source <appDir>]
  node patch-chatgpt-cn.js patch [--source <appDir>] [--target <appDir>] [--in-place]
  node patch-chatgpt-cn.js restore --target <appDir>

Notes:
  <appDir> is the directory containing ChatGPT.exe/Codex.exe and resources/app.asar.
  Store/MSIX installs are copied to ${DEFAULT_COPY_APP} unless --in-place is used.`);
}

function parseArgs(argv) {
  const args = { action: argv[2] || "status", inPlace: false };
  for (let i = 3; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--source") args.source = argv[++i];
    else if (arg === "--target") args.target = argv[++i];
    else if (arg === "--in-place") args.inPlace = true;
    else if (arg === "--help" || arg === "-h") args.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return args;
}

function powershell(script) {
  return execFileSync("powershell.exe", [
    "-NoProfile",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    script,
  ], { encoding: "utf8" }).trim();
}

function findRunningAppDir() {
  const script = `
    Get-Process |
      Where-Object { $_.ProcessName -match '^(ChatGPT|Codex)$' -and $_.Path } |
      Select-Object -ExpandProperty Path -First 1
  `;
  try {
    const exe = powershell(script);
    return exe ? path.dirname(exe) : null;
  } catch {
    return null;
  }
}

function findStoreAppDir() {
  const script = `
    Get-AppxPackage |
      Where-Object { $_.Name -match 'OpenAI|ChatGPT|Codex' -or $_.PackageFullName -match 'OpenAI|ChatGPT|Codex' } |
      Select-Object -ExpandProperty InstallLocation -First 1
  `;
  try {
    const root = powershell(script);
    if (!root) return null;
    const appDir = path.join(root, "app");
    return fs.existsSync(path.join(appDir, "resources", "app.asar")) ? appDir : root;
  } catch {
    return null;
  }
}

function findWindowsAppsDir() {
  const root = path.join(process.env.ProgramFiles || "C:\\Program Files", "WindowsApps");
  try {
    const candidates = fs.readdirSync(root)
      .filter((name) => /^OpenAI\.Codex_.*_x64__/i.test(name))
      .map((name) => path.join(root, name, "app"))
      .filter((appDir) => fs.existsSync(path.join(appDir, "resources", "app.asar")))
      .sort()
      .reverse();
    return candidates[0] || null;
  } catch {
    return null;
  }
}

function findCommonAppDir() {
  const roots = [
    path.join(process.env.LOCALAPPDATA || "", "Programs"),
    process.env.ProgramFiles || "",
    process.env["ProgramFiles(x86)"] || "",
  ].filter(Boolean);

  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const name of fs.readdirSync(root)) {
      if (!/ChatGPT|Codex|OpenAI/i.test(name)) continue;
      const candidate = path.join(root, name);
      if (fs.existsSync(path.join(candidate, "resources", "app.asar"))) return candidate;
      if (fs.existsSync(path.join(candidate, "app", "resources", "app.asar"))) {
        return path.join(candidate, "app");
      }
    }
  }
  return null;
}

function resolveSource(explicit) {
  const source = explicit || findRunningAppDir() || findStoreAppDir() || findCommonAppDir();
  if (!source) {
    throw new Error("Could not find ChatGPT/Codex Desktop. Pass --source <appDir>.");
  }
  const asar = path.join(source, "resources", "app.asar");
  if (!fs.existsSync(asar)) {
    throw new Error(`resources/app.asar not found under: ${source}`);
  }
  return path.resolve(source);
}

function isStorePath(appDir) {
  return /\\WindowsApps\\/i.test(appDir) || /\/WindowsApps\//i.test(appDir);
}

function copyDir(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true, force: true, errorOnExist: false });
}

function readAsarHeader(asarPath) {
  const fd = fs.openSync(asarPath, "r");
  const prefix = Buffer.alloc(16);
  fs.readSync(fd, prefix, 0, 16, 0);
  const jsonSize = prefix.readUInt32LE(12);
  const json = Buffer.alloc(jsonSize);
  fs.readSync(fd, json, 0, jsonSize, 16);
  const header = JSON.parse(json.toString("utf8"));
  fs.closeSync(fd);
  return { header, dataOffset: 16 + jsonSize };
}

function walkFiles(node, prefix = "", out = []) {
  if (!node.files) return out;
  for (const [name, child] of Object.entries(node.files)) {
    const filePath = prefix ? `${prefix}/${name}` : name;
    if (child.files) walkFiles(child, filePath, out);
    else out.push({ path: filePath, node: child });
  }
  return out;
}

function readPackedFile(fd, dataOffset, entry) {
  const offset = Number(entry.node.offset);
  const size = entry.node.size;
  const buffer = Buffer.alloc(size);
  fs.readSync(fd, buffer, 0, size, dataOffset + offset);
  return buffer;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceQuotedLiteral(text, from, to) {
  const pattern = new RegExp(`(["'\`])${escapeRegExp(from)}\\1`, "g");
  return text.replace(pattern, (match, quote) => `${quote}${to}${quote}`);
}

function hasQuotedLiteral(text, value) {
  const pattern = new RegExp(`(["'\`])${escapeRegExp(value)}\\1`);
  return pattern.test(text);
}

function patchMenuSnippets(text) {
  let changed = false;
  let patched = text;
  for (const [from, to] of MENU_SNIPPET_REPLACEMENTS) {
    if (!patched.includes(from)) continue;
    patched = patched.split(from).join(to);
    changed = true;
  }
  return { changed, text: patched };
}

function patchText(text, filePath) {
  let changed = false;
  let patched = text;
  const isNativeMenuCode =
    filePath.startsWith(".vite/build/") ||
    filePath === "native-menu-locales/zh-CN.json";
  if (isNativeMenuCode) {
    const menuSnippetResult = patchMenuSnippets(patched);
    if (menuSnippetResult.changed) {
      patched = menuSnippetResult.text;
      changed = true;
    }
  }
  for (const [from, to] of REPLACEMENTS) {
    if (!isNativeMenuCode && !WEBVIEW_SAFE_REPLACEMENTS.has(from)) continue;
    const next = replaceQuotedLiteral(patched, from, to);
    if (next !== patched) {
      patched = next;
      changed = true;
    }
  }
  return { changed, text: patched };
}

function shouldPatch(entry) {
  const isZhLocale = entry.path === "native-menu-locales/zh-CN.json";
  const isOtherWebLocale =
    /^webview\/assets\/[a-z]{2}(?:-[A-Z]{2})?-/.test(entry.path) &&
    !entry.path.startsWith("webview/assets/zh-CN-");
  const isBuiltAppText =
    entry.path.startsWith(".vite/build/") ||
    (entry.path.startsWith("webview/assets/") && !isOtherWebLocale);
  return (
    !entry.node.unpacked &&
    entry.node.offset != null &&
    entry.node.size != null &&
    PATCHABLE_FILE.test(entry.path) &&
    (isZhLocale || isBuiltAppText)
  );
}

function updateIntegrity(node, data) {
  const blockSize = node.integrity?.blockSize || 4194304;
  const blocks = [];
  for (let start = 0; start < data.length; start += blockSize) {
    blocks.push(crypto.createHash("sha256").update(data.subarray(start, start + blockSize)).digest("hex"));
  }
  node.integrity = {
    algorithm: "SHA256",
    hash: crypto.createHash("sha256").update(data).digest("hex"),
    blockSize,
    blocks: blocks.length ? blocks : [crypto.createHash("sha256").update(Buffer.alloc(0)).digest("hex")],
  };
}

function makeHeaderBuffer(header) {
  let json = JSON.stringify(header);
  const pad = (4 - (Buffer.byteLength(json) % 4)) % 4;
  if (pad) json += " ".repeat(pad);
  const jsonBuffer = Buffer.from(json, "utf8");
  const prefix = Buffer.alloc(16);
  prefix.writeUInt32LE(4, 0);
  prefix.writeUInt32LE(jsonBuffer.length + 8, 4);
  prefix.writeUInt32LE(jsonBuffer.length + 4, 8);
  prefix.writeUInt32LE(jsonBuffer.length, 12);
  return Buffer.concat([prefix, jsonBuffer]);
}

function analyzeAsar(asarPath) {
  const { header, dataOffset } = readAsarHeader(asarPath);
  const fd = fs.openSync(asarPath, "r");
  const hits = [];
  for (const entry of walkFiles(header)) {
    if (!shouldPatch(entry) || entry.node.size > 20_000_000) continue;
    const data = readPackedFile(fd, dataOffset, entry);
    const text = data.toString("utf8");
    const isNativeMenuCode =
      entry.path.startsWith(".vite/build/") ||
      entry.path === "native-menu-locales/zh-CN.json";
    const found = REPLACEMENTS
      .filter(([from]) => (isNativeMenuCode || WEBVIEW_SAFE_REPLACEMENTS.has(from)) && hasQuotedLiteral(text, from))
      .map(([from, to]) => `${from} -> ${to}`);
    if (found.length) hits.push({ path: entry.path, replacements: found });
  }
  fs.closeSync(fd);
  return hits;
}

function patchAsar(asarPath) {
  const backup = `${asarPath}.cnpatch.bak`;
  if (!fs.existsSync(backup)) fs.copyFileSync(asarPath, backup);

  const { header, dataOffset } = readAsarHeader(asarPath);
  const fd = fs.openSync(backup, "r");
  const entries = walkFiles(header);
  const fileData = [];
  const changedFiles = [];

  for (const entry of entries) {
    if (entry.node.unpacked || entry.node.offset == null || entry.node.size == null) continue;
    let data = readPackedFile(fd, dataOffset, entry);
    if (shouldPatch(entry) && entry.node.size <= 20_000_000) {
      const original = data.toString("utf8");
      const patched = patchText(original, entry.path);
      if (patched.changed) {
        data = Buffer.from(patched.text, "utf8");
        entry.node.size = data.length;
        updateIntegrity(entry.node, data);
        changedFiles.push(entry.path);
      }
    }
    entry.node.offset = String(fileData.reduce((sum, item) => sum + item.data.length, 0));
    fileData.push({ entry, data });
  }
  fs.closeSync(fd);

  const headerBuffer = makeHeaderBuffer(header);
  const tmp = `${asarPath}.cnpatch.tmp`;
  const out = fs.openSync(tmp, "w");
  fs.writeSync(out, headerBuffer);
  for (const item of fileData) fs.writeSync(out, item.data);
  fs.closeSync(out);
  fs.renameSync(tmp, asarPath);
  return changedFiles;
}

function writeLauncher(appDir, launcherRoot = DEFAULT_COPY_ROOT) {
  fs.mkdirSync(launcherRoot, { recursive: true });
  const launcher = path.join(launcherRoot, "Start-ChatGPT-CN.ps1");
  const exe = fs.existsSync(path.join(appDir, "ChatGPT.exe")) ? "ChatGPT.exe" : "Codex.exe";
  const relativeExe = path.relative(launcherRoot, path.join(appDir, exe));
  fs.writeFileSync(launcher, [
    "$ErrorActionPreference = 'Stop'",
    `$env:CHATGPT_LOCALE = 'zh-CN'`,
    `$env:LANG = 'zh-CN'`,
    `$env:LC_ALL = 'zh-CN'`,
    `$exePath = Join-Path $PSScriptRoot ${JSON.stringify(relativeExe)}`,
    `Start-Process -FilePath $exePath`,
    "",
  ].join("\r\n"), "utf8");
  return launcher;
}

function restore(appDir) {
  const asar = path.join(appDir, "resources", "app.asar");
  const backup = `${asar}.cnpatch.bak`;
  if (!fs.existsSync(backup)) throw new Error(`Backup not found: ${backup}`);
  fs.copyFileSync(backup, asar);
  return asar;
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    usage();
    return;
  }

  if (args.action === "restore") {
    if (!args.target) throw new Error("restore requires --target <appDir>");
    const restored = restore(path.resolve(args.target));
    console.log(`Restored: ${restored}`);
    return;
  }

  const preferredSource = args.source || (args.target ? (findStoreAppDir() || findWindowsAppsDir() || findCommonAppDir()) : undefined);
  const source = resolveSource(preferredSource);
  const asar = path.join(source, "resources", "app.asar");
  console.log(`Source: ${source}`);
  console.log(`ASAR:   ${asar}`);

  const hits = analyzeAsar(asar);
  console.log(`Patch candidates: ${hits.length} files`);
  for (const hit of hits.slice(0, 30)) {
    console.log(`- ${hit.path}`);
    for (const replacement of hit.replacements.slice(0, 8)) console.log(`  ${replacement}`);
  }
  if (hits.length > 30) console.log(`... and ${hits.length - 30} more files`);

  if (args.action === "status") return;
  if (args.action !== "patch") throw new Error(`Unknown action: ${args.action}`);

  let target = args.target ? path.resolve(args.target) : source;
  if (isStorePath(source) && !args.inPlace && !args.target) {
    target = DEFAULT_COPY_APP;
    console.log(`Store/MSIX install detected. Copying to: ${target}`);
    copyDir(source, target);
  } else if (target !== source) {
    console.log(`Copying to: ${target}`);
    copyDir(source, target);
  }

  const targetAsar = path.join(target, "resources", "app.asar");
  const changed = patchAsar(targetAsar);
  const launcherRoot = args.target ? path.dirname(target) : DEFAULT_COPY_ROOT;
  const launcher = writeLauncher(target, launcherRoot);
  console.log(`Patched files: ${changed.length}`);
  for (const file of changed) console.log(`- ${file}`);
  console.log(`Launcher: ${launcher}`);
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
