$ErrorActionPreference = 'Stop'
Write-Output ('UTC ' + [DateTime]::UtcNow.ToString('o'))
Write-Output ('HEAD ' + (git rev-parse HEAD))
Write-Output ('TREE ' + (git rev-parse 'HEAD^{tree}'))
Write-Output 'BASE 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'
Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 3 | Select-Object -ExpandProperty CounterSamples | Select-Object Timestamp,CookedValue | Format-Table
Get-CimInstance Win32_PerfFormattedData_PerfProc_Process | Where-Object { $_.Name -notin @('_Total','Idle') } | Sort-Object PercentProcessorTime -Descending | Select-Object -First 10 Name,IDProcess,PercentProcessorTime | Format-Table
$r4Listeners = @(Get-NetTCPConnection -LocalPort 4173,4174 -State Listen -ErrorAction SilentlyContinue)
if ($r4Listeners.Count) { $r4Listeners | Select-Object LocalPort,OwningProcess | Format-Table; throw 'Required ports are occupied.' }
Write-Output 'Ports 4173 and 4174 free.'
$r4KeepPid = [int](Get-Content -LiteralPath C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/final/keep-awake-r4-pid.txt)
Get-Process -Id $r4KeepPid | Select-Object Id,ProcessName,StartTime | Format-Table
Get-Content -LiteralPath C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/final/keep-awake-r4-output.txt
if (Test-Path -LiteralPath C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/final/keep-awake-r4.stop) { throw 'Keep-awake stop flag exists.' }
$r4Perf = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/perf'
foreach ($r4Name in @('measure-mansion-week.mjs','f3-rule.mjs','instrument-mansion.mjs','fixtures/normal-full-mansion-v15.json','fixtures/easy-full-mansion-v15.json')) {
  $r4Hash = (Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $r4Perf $r4Name)).Hash.ToLowerInvariant()
  Write-Output ('Pre-run SHA-256 ' + $r4Name + ': ' + $r4Hash)
}
Write-Output 'CPU after process-sampling overhead and a 3-second cooldown:'
Start-Sleep -Seconds 3
Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 3 | Select-Object -ExpandProperty CounterSamples | Select-Object Timestamp,CookedValue | Format-Table
Write-Output ('UTC_END ' + [DateTime]::UtcNow.ToString('o'))
