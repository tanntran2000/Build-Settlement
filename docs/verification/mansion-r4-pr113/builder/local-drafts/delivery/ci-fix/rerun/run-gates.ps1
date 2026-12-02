$ErrorActionPreference = 'Stop'
$r4Evidence = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/ci-fix/rerun'
$r4Utf8 = New-Object System.Text.UTF8Encoding($false)
$script:r4WaitingMs = 0.0
Set-Location -LiteralPath 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01'
function Assert-R4Head {
  if ((git rev-parse HEAD) -ne '4f0c3935e365ab8d3f4ab607bb9719e170807fc7') { throw 'Head changed.' }
  if ((git rev-parse 'HEAD^{tree}') -ne '70adfdb9233a7a4ea8381561082d9aed982a8306') { throw 'Tree changed.' }
  if (git status --porcelain) { throw 'Worktree changed.' }
}
function Set-R4Status([string]$Stage, [int]$ExitCode) {
  $r4Value = [ordered]@{ stage=$Stage; exitCode=$ExitCode; utc=[DateTime]::UtcNow.ToString('o'); head=(git rev-parse HEAD); tree=(git rev-parse 'HEAD^{tree}'); waitingMs=$script:r4WaitingMs }
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'status.json'), ($r4Value | ConvertTo-Json), $r4Utf8)
}
function Save-R4QuietRecord([string]$Stage, [int]$Attempt) {
  Assert-R4Head
  $r4Start = [DateTime]::UtcNow
  $r4Name = $Stage+'-record-'+$Attempt.ToString('00')+'.txt'
  $r4Text = (& {
    Write-Output ('UTC '+$r4Start.ToString('o'))
    Write-Output ('HEAD '+(git rev-parse HEAD))
    Write-Output ('TREE '+(git rev-parse 'HEAD^{tree}'))
    Write-Output 'BASE 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'
    Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 3 | Select-Object -ExpandProperty CounterSamples | Select-Object Timestamp,CookedValue | Format-Table
    Get-CimInstance Win32_PerfFormattedData_PerfProc_Process | Where-Object { $_.Name -notin @('_Total','Idle') } | Sort-Object PercentProcessorTime -Descending | Select-Object -First 10 Name,IDProcess,PercentProcessorTime | Format-Table
    $script:r4Listeners = @(Get-NetTCPConnection -LocalPort 4173,4174 -State Listen -ErrorAction SilentlyContinue)
    if ($script:r4Listeners.Count) { $script:r4Listeners | Select-Object LocalPort,OwningProcess | Format-Table } else { Write-Output 'Ports 4173 and 4174 free.' }
    $r4KeepPid = [int](Get-Content -LiteralPath (Join-Path $r4Evidence 'keep-awake-r4-pid.txt'))
    Get-Process -Id $r4KeepPid | Select-Object Id,ProcessName,StartTime | Format-Table
    Get-Content -LiteralPath (Join-Path $r4Evidence 'keep-awake-r4-output.txt')
    if (Test-Path -LiteralPath (Join-Path $r4Evidence 'keep-awake-r4.stop')) { throw 'Keep-awake stop flag exists.' }
    Write-Output 'Same operational CPU rule: mean <=10%, max <=15% across five samples, ports free.'
    Write-Output 'Five-second cooldown after process/port sampling:'
    Start-Sleep -Seconds 5
    $script:r4Values = @(Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 5 | Select-Object -ExpandProperty CounterSamples | ForEach-Object CookedValue)
    Write-Output ($script:r4Values | ConvertTo-Json -Compress)
    Write-Output ('UTC_END '+[DateTime]::UtcNow.ToString('o'))
  } | Out-String -Width 220)
  [IO.File]::WriteAllText((Join-Path $r4Evidence $r4Name), $r4Text, $r4Utf8)
  $r4Mean = ($script:r4Values | Measure-Object -Average).Average
  $r4Max = ($script:r4Values | Measure-Object -Maximum).Maximum
  $r4Window = [ordered]@{ stage=$Stage; attempt=$Attempt; record=$r4Name; recordStartUtc=$r4Start.ToString('o'); utc=[DateTime]::UtcNow.ToString('o'); cpuPercent=$script:r4Values; mean=$r4Mean; max=$r4Max; portsFree=($script:r4Listeners.Count -eq 0); operationalQuietWindow=($r4Mean -le 10 -and $r4Max -le 15 -and $script:r4Listeners.Count -eq 0) }
  [IO.File]::AppendAllText((Join-Path $r4Evidence 'quiet-windows.ndjson'), (($r4Window | ConvertTo-Json -Compress)+"`n"), $r4Utf8)
  return $r4Window
}
function Wait-R4Quiet([string]$Stage) {
  $r4WaitStart = [DateTime]::UtcNow
  $r4Deadline = $r4WaitStart.AddMilliseconds([Math]::Max(0,3600000-$script:r4WaitingMs))
  $r4NextRecord = $r4WaitStart
  $r4Attempt = 0
  Set-R4Status ('waiting-for-quiet-'+$Stage) 0
  while ([DateTime]::UtcNow -lt $r4Deadline) {
    if ([DateTime]::UtcNow -ge $r4NextRecord) {
      $r4Attempt++
      $r4RecordStart = [DateTime]::UtcNow
      $r4Window = Save-R4QuietRecord $Stage $r4Attempt
      if ($r4Window.operationalQuietWindow) {
        $script:r4WaitingMs += ([DateTime]::UtcNow-$r4WaitStart).TotalMilliseconds
        Copy-Item -LiteralPath (Join-Path $r4Evidence $r4Window.record) -Destination (Join-Path $r4Evidence ($Stage+'-environment.txt'))
        Set-R4Status ('quiet-'+$Stage+'-accepted') 0
        return
      }
      $r4NextRecord = $r4RecordStart.AddMinutes(5)
    }
    $r4Remaining = [Math]::Min(($r4NextRecord-[DateTime]::UtcNow).TotalSeconds,($r4Deadline-[DateTime]::UtcNow).TotalSeconds)
    if ($r4Remaining -gt 0) { Start-Sleep -Seconds ([Math]::Min(10,[Math]::Max(1,[Math]::Floor($r4Remaining)))) }
  }
  $script:r4WaitingMs += ([DateTime]::UtcNow-$r4WaitStart).TotalMilliseconds
  throw 'No qualifying quiet window within the 60-minute cumulative waiting budget. CPU/port rule unchanged.'
}
try {
  Assert-R4Head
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
  [IO.File]::WriteAllText((Join-Path $r4Evidence 'keep-awake-r4.stop'), 'Checks ended', $r4Utf8)
}
