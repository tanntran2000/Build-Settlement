$ErrorActionPreference = 'Stop'
$r4Evidence = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/final'
$r4Utf8 = New-Object System.Text.UTF8Encoding($false)
Set-Location -LiteralPath 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01'
function Assert-R4Head {
  if ((git rev-parse HEAD) -ne '781cff895bc0b5aa82571a995e1e41963fc372bb') { throw 'Head changed.' }
  if ((git rev-parse 'HEAD^{tree}') -ne 'ec67509af2477b8109bfdc4621877559249e2e76') { throw 'Tree changed.' }
  if (git status --porcelain) { throw 'Worktree changed.' }
}
function Set-R4Status([string]$Stage, [int]$ExitCode) {
  $r4Value = [ordered]@{ stage=$Stage; exitCode=$ExitCode; utc=[DateTime]::UtcNow.ToString('o'); head=(git rev-parse HEAD); tree=(git rev-parse 'HEAD^{tree}') }
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'status.json'), ($r4Value | ConvertTo-Json), $r4Utf8)
}
function Wait-R4Quiet([string]$Stage) {
  Set-R4Status ('waiting-for-quiet-' + $Stage) 0
  for ($r4Attempt=1; $r4Attempt -le 12; $r4Attempt++) {
    Start-Sleep -Seconds 5
    $r4Values = @(Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 5 | Select-Object -ExpandProperty CounterSamples | ForEach-Object CookedValue)
    $r4Mean = ($r4Values | Measure-Object -Average).Average
    $r4Max = ($r4Values | Measure-Object -Maximum).Maximum
    $r4Window = [ordered]@{stage=$Stage;attempt=$r4Attempt;utc=[DateTime]::UtcNow.ToString('o');cpuPercent=$r4Values;mean=$r4Mean;max=$r4Max;operationalQuietWindow=($r4Mean -le 10 -and $r4Max -le 15)}
    [IO.File]::AppendAllText((Join-Path $r4Evidence 'quiet-windows.ndjson'), (($r4Window | ConvertTo-Json -Compress)+"`n"), $r4Utf8)
    if ($r4Window.operationalQuietWindow) { return }
  }
  throw 'Quiet resource window unavailable; no acceptance threshold changed.'
}
function Save-R4Environment([string]$Name) {
  $r4Text = (& (Join-Path $r4Evidence 'quiet-preflight.ps1') | Out-String -Width 220)
  [IO.File]::WriteAllText((Join-Path $r4Evidence ($Name+'.txt')), $r4Text, $r4Utf8)
}
try {
  Assert-R4Head
  Set-R4Status 'cooldown' 0
  Start-Sleep -Seconds 10
  Save-R4Environment 'gates-environment'
  Wait-R4Quiet 'gates'
  $r4Gates = @(
    @{Name='gate-1-diff';Command='git diff --check origin/main...HEAD'},
    @{Name='gate-2-lint';Command='npm run lint'},
    @{Name='gate-3-typecheck';Command='npm run typecheck'},
    @{Name='gate-4-architecture';Command='npm run check:architecture'},
    @{Name='gate-5-architecture-tests';Command='npm run test:architecture'},
    @{Name='gate-6-unit';Command='npm test'},
    @{Name='gate-7-build';Command='npm run build'}
  )
  foreach ($r4Gate in $r4Gates) {
    Assert-R4Head
    Set-R4Status ($r4Gate.Name+'-running') 0
    & node (Join-Path $r4Evidence 'run-command-live.mjs') $r4Gate.Name $r4Gate.Command
    if ($LASTEXITCODE -ne 0) { Set-R4Status ('HOLD-'+$r4Gate.Name) $LASTEXITCODE; exit 1 }
  }
  Assert-R4Head
  & node (Join-Path $r4Evidence 'run-command-live.mjs') 'bundle-comparison' ('node '+$r4Evidence+'/compare-bundles.mjs')
  if ($LASTEXITCODE -ne 0) { throw 'Bundle comparison failed.' }
  Save-R4Environment 'smoke-environment'
  Wait-R4Quiet 'smoke'
  Assert-R4Head
  Set-R4Status 'full-smoke-running' 0
  & node (Join-Path $r4Evidence 'run-command-live.mjs') 'full-smoke' 'set CI=1&& npm run test:smoke'
  if ($LASTEXITCODE -ne 0) { Set-R4Status 'HOLD-full-smoke' $LASTEXITCODE; exit 1 }
  Assert-R4Head
  Set-R4Status 'all-gates-and-smoke-passed' 0
} catch {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'infrastructure-error.txt'), ($_ | Out-String), $r4Utf8)
  Set-R4Status 'HOLD-infrastructure' 1
  exit 1
} finally {
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'keep-awake-r4.stop'), 'Final checks ended', $r4Utf8)
}
