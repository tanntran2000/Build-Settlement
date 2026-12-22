$ErrorActionPreference = 'Stop'
$d2bWorker = Get-CimInstance Win32_Process -Filter 'ProcessId=2672'
$d2bCli = Get-CimInstance Win32_Process -Filter 'ProcessId=6400'
$d2bRunner = Get-CimInstance Win32_Process -Filter 'ProcessId=6744'
if ($null -eq $d2bWorker -or $d2bWorker.ParentProcessId -ne 6400 -or $d2bWorker.CommandLine -notlike '*vitest*forks.js*') { throw 'The exact guard worker ownership no longer matches.' }
if ($null -eq $d2bCli -or $d2bCli.CommandLine -notlike '*guard-bot.test.ts*') { throw 'The owning CLI is not this guard bot.' }
if ($null -eq $d2bRunner -or $d2bRunner.CommandLine -notlike '*run:d2b-r2-guard*') { throw 'The owning shared runner does not match.' }
$d2bReplays = @(Get-ChildItem -LiteralPath 'C:\Users\ADMIN\.t3\local-drafts\p7desc-d2b\delivery-r2\guard-bot' -File -Filter '*-seed-*.json' | Select-Object -ExpandProperty Name)
Stop-Process -Id 2672
$d2bRecord = [ordered]@{
  status = 'stopped, moved to the cloud'
  utc = [DateTime]::UtcNow.ToString('o')
  release = 'f2f701ef94d6a411550443bce97df509e8c97b32'
  head = '0c57d0d6a260e349d98b7c181cab8458d9656001'
  stoppedWorkerId = 2672
  owningCliId = 6400
  owningRunnerId = 6744
  replayFilesAtStop = $d2bReplays
  scope = 'Only the verified guard-bot worker was stopped; no other process was targeted.'
  cloudRun = 'Orchestrator runs four parts of125 seeds at the pushed tree; local campaign is not a PASS.'
}
$d2bJson = $d2bRecord | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText('C:\Users\ADMIN\.t3\local-drafts\p7desc-d2b\delivery-r2\guard-bot\STOPPED.json', $d2bJson + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Output $d2bJson
