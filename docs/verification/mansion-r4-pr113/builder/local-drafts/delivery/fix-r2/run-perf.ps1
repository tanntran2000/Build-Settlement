$ErrorActionPreference = 'Stop'
$r4Evidence = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r2'
$r4Utf8 = New-Object System.Text.UTF8Encoding($false)
Set-Location -LiteralPath 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01'
function Status([string]$stage) {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'status.json'), (@{stage=$stage;utc=[DateTime]::UtcNow.ToString('o');head=(git rev-parse HEAD);tree=(git rev-parse 'HEAD^{tree}')} | ConvertTo-Json), $r4Utf8)
}
try {
  if ((git rev-parse HEAD) -ne '39539437c15fece178b8a20032e6c0cb56d0df97' -or (git status --porcelain)) { throw 'Checkpoint must stay clean.' }
  Status 'cooldown'
  Start-Sleep -Seconds 10
  $r4Text = (& (Join-Path $r4Evidence 'quiet-preflight.ps1') | Out-String -Width 220)
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'perf-environment.txt'), $r4Text, $r4Utf8)
  $r4Quiet = $false
  for ($r4Attempt=1; $r4Attempt -le 12; $r4Attempt++) {
    Status 'waiting-for-quiet'
    Start-Sleep -Seconds 5
    $r4Values = @(Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 5 | Select-Object -ExpandProperty CounterSamples | ForEach-Object CookedValue)
    $r4Mean = ($r4Values | Measure-Object -Average).Average
    $r4Max = ($r4Values | Measure-Object -Maximum).Maximum
    [IO.File]::AppendAllText((Join-Path $r4Evidence 'quiet-windows.ndjson'), ((@{utc=[DateTime]::UtcNow.ToString('o');attempt=$r4Attempt;cpuPercent=$r4Values;mean=$r4Mean;max=$r4Max} | ConvertTo-Json -Compress)+"`n"), $r4Utf8)
    if ($r4Mean -le 10 -and $r4Max -le 15) { $r4Quiet=$true; break }
  }
  if (-not $r4Quiet) { throw 'Quiet window unavailable; no perf started.' }
  Status 'paired-and-isolated-running'
  & node (Join-Path $r4Evidence 'run-command.mjs') 'perf-run' ('node C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/measure-mansion-week.mjs C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf/git-base-namespace C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 '+$r4Evidence+'/perf')
  $r4OriginalExit = $LASTEXITCODE
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'perf-original-exit.txt'), [string]$r4OriginalExit, $r4Utf8)
  if (-not (Test-Path -LiteralPath (Join-Path $r4Evidence 'perf/measurement-summary.json'))) { throw 'Runner did not complete.' }
  & node (Join-Path $r4Evidence 'run-command.mjs') 'perf-comparison' ('python '+$r4Evidence+'/compare-perf.py')
  if ($LASTEXITCODE -ne 0) { Status 'HOLD-perf'; exit 1 }
  Status 'perf-accepted-proceed-to-gates'
} catch {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'perf-infrastructure-error.txt'), ($_ | Out-String), $r4Utf8)
  Status 'HOLD-infrastructure'
  exit 1
} finally {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'keep-awake-r4.stop'), 'Perf checkpoint ended', $r4Utf8)
}
