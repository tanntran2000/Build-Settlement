$ErrorActionPreference = 'Stop'
$taskRoot = 'C:\Users\ADMIN\.t3\local-drafts\p7desc-d3'
$worktree = 'C:\Users\ADMIN\.t3\worktrees\Build-Settlement\p7e-e4b'
$all = @(Get-CimInstance Win32_Process)
$roots = @($all | Where-Object { $_.Name -eq 'node.exe' -and $_.CommandLine -match 'haven-run[.]cjs.*p7desc-d3-run[.]json smoke:smoke-r1$' })
$owned = New-Object 'System.Collections.Generic.HashSet[int]'
foreach ($entry in $roots) { [void]$owned.Add([int]$entry.ProcessId) }
do {
    $added = $false
    foreach ($entry in $all) { if ($owned.Contains([int]$entry.ParentProcessId) -and $owned.Add([int]$entry.ProcessId)) { $added = $true } }
} while ($added)
$ownedRows = @($all | Where-Object { $owned.Contains([int]$_.ProcessId) } | Select-Object ProcessId,ParentProcessId,Name,CreationDate)
foreach ($entry in $roots) { $running = Get-Process -Id $entry.ProcessId -ErrorAction SilentlyContinue; if ($running) { Stop-Process -InputObject $running } }
foreach ($entry in $ownedRows) { $running = Get-Process -Id $entry.ProcessId -ErrorAction SilentlyContinue; if ($running) { Stop-Process -InputObject $running } }
$remaining = @(Get-CimInstance Win32_Process | Where-Object { $owned.Contains([int]$_.ProcessId) })
if ($remaining.Count -gt 0) { throw 'An owned superseded smoke process remains' }
$source = [IO.Path]::GetFullPath((Join-Path $worktree 'test-results'))
$backup = [IO.Path]::GetFullPath((Join-Path $taskRoot 'smoke-r1-artifacts-preserved'))
if (-not $backup.StartsWith($taskRoot + '\', [StringComparison]::OrdinalIgnoreCase)) { throw 'Unexpected backup destination' }
if (Test-Path -LiteralPath $backup) { throw 'Backup destination already exists' }
if (Test-Path -LiteralPath $source) { Copy-Item -LiteralPath $source -Destination $backup -Recurse }
$output = [IO.Path]::GetFullPath((Join-Path $taskRoot 'smoke-r2-artifacts'))
if (Test-Path -LiteralPath $output) { throw 'Fresh smoke-r2 output directory already exists' }
$result = [ordered]@{utc=[DateTime]::UtcNow.ToString('o');reason='Machine-offline smoke-r1 remained alive after resume. It was superseded by the Orchestrator-requested whole smoke-r2; only its verified process tree was stopped, and all existing artifacts were copied before the fresh run.';processes=$ownedRows;backup=$backup;freshOutput=$output;offlineCutoffsConsumeRepairs=$false;evidenceScriptRepairsUsed=1}
[IO.File]::WriteAllText((Join-Path $taskRoot 'delivery\SMOKE-R2-PREPARATION.json'), ($result | ConvertTo-Json -Depth 5) + "`n", (New-Object Text.UTF8Encoding($false)))
Write-Output ('Superseded smoke-r1 process tree stopped: ' + $ownedRows.Count + '; all old artifacts retained; fresh output: ' + $output)
