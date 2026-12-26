# Windows version of kit/setup.sh. Safe to run again.
#   powershell -ExecutionPolicy Bypass -File kit\setup.ps1            # three.js + Playwright Chromium + GSAP
#   powershell -ExecutionPolicy Bypass -File kit\setup.ps1 -Voice     # also kit\.venv + Kokoro voice + Parakeet word timings (~1 GB)
param([switch]$Voice)
$ErrorActionPreference = 'Stop'
$KIT = $PSScriptRoot
function Say($m) { Write-Host $m -ForegroundColor Cyan }
function Refresh-Path { $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') }
Refresh-Path
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Say 'ffmpeg missing: installing with winget'
  winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
  Refresh-Path
  if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { throw 'ffmpeg installed but not on PATH yet: open a new terminal and run this again' }
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'Node.js 18+ is missing: winget install OpenJS.NodeJS.LTS' }

# Real Python (skip the Microsoft Store python3 stub)
$pyExe = $null; $pyArgs = @()
$ErrorActionPreference = 'Continue'
foreach ($c in @(@('py', '-3'), @('python'))) {
  if (Get-Command $c[0] -ErrorAction SilentlyContinue) {
    $rest = @($c | Select-Object -Skip 1)
    $v = (& $c[0] @rest '-c' 'import sys;print(sys.version_info[1])' 2>$null | Out-String).Trim()
    if ($v -match '^\d+$' -and [int]$v -ge 9) { $pyExe = $c[0]; $pyArgs = $rest; break }
  }
}
# PowerShell 5.1 turns any stderr warning from npm/pip/curl into an error, so don't stop on those
if (-not $pyExe) { throw 'Python 3.9+ is missing: winget install Python.Python.3.12' }

Push-Location $KIT
try {
  Say 'installing three.js and Playwright into kit\node_modules'
  npm install --silent --no-audit --no-fund
  if (Test-Path "$env:ProgramFiles\Google\Chrome\Application\chrome.exe") {
    Say 'using your installed Chrome (skipping Playwright Chromium download)'
  } else {
    Say "installing Playwright's Chromium"
    npx --yes playwright install chromium
  }

  New-Item -ItemType Directory -Force "$KIT\vendor" | Out-Null
  if (-not (Test-Path "$KIT\vendor\gsap.min.js") -or (Get-Item "$KIT\vendor\gsap.min.js").Length -eq 0) {
    Say 'fetching GSAP'
    curl.exe -fsSL https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js -o "$KIT\vendor\gsap.min.js"
  }
  Say 'warming up HyperFrames'
  npx --yes hyperframes@0.8.34 --version 2>$null | Out-Null
} finally { Pop-Location }

if ($Voice) {
  $VPY = "$KIT\.venv\Scripts\python.exe"
  if (-not (Test-Path $VPY)) { Say 'making kit\.venv'; & $pyExe @pyArgs -m venv "$KIT\.venv" }
  & $VPY -m pip install -q --upgrade pip
  & $VPY -m pip install -q numpy scipy soundfile kokoro-onnx sherpa-onnx
  $M = "$KIT\models"; New-Item -ItemType Directory -Force $M | Out-Null
  Say 'downloading the voice and word-timing models (about 1 GB, once)'
  if (-not (Test-Path "$M\kokoro-v1.0.onnx")) { curl.exe -fL -o "$M\kokoro-v1.0.onnx" https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx }
  if (-not (Test-Path "$M\voices-v1.0.bin"))  { curl.exe -fL -o "$M\voices-v1.0.bin"  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin }
  if (-not (Get-ChildItem $M -Directory -Filter 'sherpa-onnx-nemo-parakeet*' -ErrorAction SilentlyContinue)) {
    curl.exe -fL -o "$M\p.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2
    & $VPY -c "import tarfile,sys; tarfile.open(sys.argv[1]).extractall(sys.argv[2])" "$M\p.tar.bz2" $M
    Remove-Item "$M\p.tar.bz2"
  }
}
Say 'ready'
