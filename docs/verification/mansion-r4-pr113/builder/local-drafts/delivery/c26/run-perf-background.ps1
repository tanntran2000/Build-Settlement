$ErrorActionPreference = 'Stop'
$r4Evidence = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/c26'
Set-Location -LiteralPath 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01'
$r4Utf8 = New-Object System.Text.UTF8Encoding($false)
function Set-R4Status([string]$Stage, [int]$ExitCode) {
  $r4Value = [ordered]@{ stage=$Stage; exitCode=$ExitCode; utc=[DateTime]::UtcNow.ToString('o'); head=(git rev-parse HEAD); tree=(git rev-parse 'HEAD^{tree}') }
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'perf-background-status.json'), ($r4Value | ConvertTo-Json), $r4Utf8)
}
function Wait-R4Quiet([string]$Stage) {
  Set-R4Status ('waiting-for-quiet-' + $Stage) 0
  for ($r4Attempt = 1; $r4Attempt -le 12; $r4Attempt++) {
    Start-Sleep -Seconds 5
    $r4Samples = @(Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 5 | Select-Object -ExpandProperty CounterSamples)
    $r4Values = @($r4Samples | ForEach-Object CookedValue)
    $r4Mean = ($r4Values | Measure-Object -Average).Average
    $r4Max = ($r4Values | Measure-Object -Maximum).Maximum
    $r4Window = [ordered]@{stage=$Stage;attempt=$r4Attempt;utc=[DateTime]::UtcNow.ToString('o');cpuPercent=$r4Values;mean=$r4Mean;max=$r4Max;operationalQuietWindow=($r4Mean -le 10 -and $r4Max -le 15)}
    [IO.File]::AppendAllText((Join-Path $r4Evidence 'perf-quiet-windows.ndjson'), (($r4Window | ConvertTo-Json -Compress) + "`n"), $r4Utf8)
    if ($r4Window.operationalQuietWindow) { return }
  }
  throw 'No quiet CPU window after 12 observations. No benchmark acceptance threshold was changed.'
}
try {
  Set-R4Status 'cooldown-before-instrumentation' 0
  Start-Sleep -Seconds 10
  $r4Environment = (& (Join-Path $r4Evidence 'quiet-preflight.ps1') | Out-String -Width 220)
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'R4.4-background-perf-environment.txt'), $r4Environment, $r4Utf8)
  Wait-R4Quiet 'instrumentation'
  Set-R4Status 'instrumentation-running' 0
  $r4Runner = 'node C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/measure-mansion-week.mjs C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/git-base-namespace C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 '
  & node (Join-Path $r4Evidence 'run-command.mjs') 'R4.4-perf-instrument-quiet' ($r4Runner + $r4Evidence + '/perf/instrumentation-quiet --instrument')
  if ($LASTEXITCODE -ne 0) { throw 'Instrumentation failed; no paired run started.' }
  Set-R4Status 'cooldown-before-paired' 0
  Start-Sleep -Seconds 10
  $r4Environment = (& (Join-Path $r4Evidence 'quiet-preflight.ps1') | Out-String -Width 220)
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'R4.4-background-paired-environment.txt'), $r4Environment, $r4Utf8)
  Wait-R4Quiet 'paired'
  Set-R4Status 'paired-and-isolated-running' 0
  & node (Join-Path $r4Evidence 'run-command.mjs') 'R4.4-perf-paired-isolated' ($r4Runner + $r4Evidence + '/perf/measurement')
  if ($LASTEXITCODE -ne 0) {
    Set-R4Status 'HOLD-perf' $LASTEXITCODE
    [IO.File]::WriteAllText((Join-Path $r4Evidence 'keep-awake-r4.stop'), 'Perf HOLD', $r4Utf8)
    exit 1
  }
  Set-R4Status 'perf-passed' 0
} catch {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'R4.4-perf-background-error.txt'), ($_ | Out-String), $r4Utf8)
  Set-R4Status 'HOLD-infrastructure' 1
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'keep-awake-r4.stop'), 'Infrastructure HOLD', $r4Utf8)
  exit 1
}
