$ErrorActionPreference = 'Stop'
$samples = @()
for ($i = 0; $i -lt 5; $i++) {
 Start-Sleep -Seconds 1
 $cpu = Get-CimInstance -ClassName Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'"
 if ($null -eq $cpu) { throw 'CPU counter unavailable' }
 $samples += [pscustomobject]@{ utc = [DateTime]::UtcNow.ToString('o'); percent = [double]$cpu.PercentProcessorTime }
}
$listeners = @([System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | Where-Object { $_.Port -eq 4173 -or $_.Port -eq 4174 } | ForEach-Object { $_.ToString() })
[pscustomobject]@{ method = 'Win32_PerfFormattedData_PerfOS_Processor _Total PercentProcessorTime, five samples at one-second intervals'; samples = $samples; listeners = $listeners } | ConvertTo-Json -Depth 5
