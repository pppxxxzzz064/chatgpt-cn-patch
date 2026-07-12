$ErrorActionPreference = 'Stop'

$root = $PSScriptRoot
$publicRoot = Join-Path $env:PUBLIC 'ChatGPT-CN'
$localPatcher = Join-Path $root 'patch-chatgpt-cn.js'
$patcher = $localPatcher
if (-not (Test-Path -LiteralPath $patcher)) {
  $patcher = Join-Path $publicRoot 'patch-chatgpt-cn.js'
}
$target = Join-Path $publicRoot 'app'
$logPath = Join-Path $root 'launcher.log'

function Show-LauncherError([string]$message) {
  $details = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')`r`n$message"
  Set-Content -LiteralPath $logPath -Value $details -Encoding UTF8
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show(
    "$message`r`n`r`nDetails were saved to:`r`n$logPath",
    'ChatGPT CN Patch',
    'OK',
    'Error'
  ) | Out-Null
}

try {
  $running = Get-Process -Name 'ChatGPT', 'Codex' -ErrorAction SilentlyContinue
  if ($running) {
    throw 'ChatGPT/Codex is still running. Fully exit it (including the system tray), then start the CN patched edition again.'
  }

  $node = Get-Command node -ErrorAction SilentlyContinue
  if (-not $node) {
    throw 'Node.js was not found. Install Node.js or add the node command to PATH.'
  }
  if (-not (Test-Path -LiteralPath $patcher)) {
    throw "Patch program was not found: $patcher"
  }

  & $node.Source $patcher patch --target $target *> $logPath
  if ($LASTEXITCODE -ne 0) {
    throw "Patch failed with exit code $LASTEXITCODE."
  }

  $env:CHATGPT_LOCALE = 'zh-CN'
  $env:LANG = 'zh-CN'
  $env:LC_ALL = 'zh-CN'

  $exePath = Join-Path $target 'ChatGPT.exe'
  if (-not (Test-Path -LiteralPath $exePath)) {
    $exePath = Join-Path $target 'Codex.exe'
  }
  if (-not (Test-Path -LiteralPath $exePath)) {
    throw "Patch completed, but the application was not found: $exePath"
  }

  Add-Content -LiteralPath $logPath -Value "`r`n$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') Launch: $exePath" -Encoding UTF8
  Start-Process -FilePath $exePath
}
catch {
  Show-LauncherError $_.Exception.Message
  exit 1
}
