param([string]$StartUtc, [string]$EndUtc)
$ErrorActionPreference = 'Stop'
$windowStart = [DateTime]::Parse($StartUtc).ToUniversalTime()
$windowEnd = [DateTime]::Parse($EndUtc).ToUniversalTime()
# Read recent System records and filter locally, avoiding a no-match query error.
$systemRecords = @(Get-WinEvent -LogName System -MaxEvents 5000 -ErrorAction Stop)
$oldestScannedUtc = $systemRecords[-1].TimeCreated.ToUniversalTime()
if ($systemRecords.Count -ge 5000 -and $oldestScannedUtc -gt $windowStart) { throw 'System event scan does not cover the full run window.' }
$events = @($systemRecords | Where-Object {
    $_.TimeCreated.ToUniversalTime() -ge $windowStart -and $_.TimeCreated.ToUniversalTime() -le $windowEnd -and (
      ($_.ProviderName -eq 'Microsoft-Windows-Kernel-Power' -and $_.Id -in @(42,107,506,507)) -or
      ($_.ProviderName -eq 'Microsoft-Windows-Power-Troubleshooter' -and $_.Id -eq 1)
    )
} | ForEach-Object { [pscustomobject]@{utc=$_.TimeCreated.ToUniversalTime().ToString('o');id=$_.Id;provider=$_.ProviderName;message=$_.Message} })
[pscustomobject]@{start_utc=$windowStart.ToString('o');end_utc=$windowEnd.ToString('o');scanned_records=$systemRecords.Count;oldest_scanned_utc=$oldestScannedUtc.ToString('o');count=$events.Count;events=$events} | ConvertTo-Json -Depth 5
exit 0
