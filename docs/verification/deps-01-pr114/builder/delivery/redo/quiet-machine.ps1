$ErrorActionPreference = 'Stop'
$samples = @()
for ($sampleIndex = 1; $sampleIndex -le 5; $sampleIndex++) {
    $counter = Get-CimInstance -ClassName Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'"
    $samples += [pscustomobject]@{ sample = $sampleIndex; utc = [DateTime]::UtcNow.ToString('o'); cpu_percent = [double]$counter.PercentProcessorTime }
    if ($sampleIndex -lt 5) { Start-Sleep -Seconds 1 }
}
$listeners = @(Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in @(4173,4174) } | Select-Object LocalAddress, LocalPort, OwningProcess)
$mean = ($samples | Measure-Object -Property cpu_percent -Average).Average
$maximum = ($samples | Measure-Object -Property cpu_percent -Maximum).Maximum
$ready = ($mean -le 10) -and ($maximum -le 15) -and ($listeners.Count -eq 0)
[pscustomobject]@{ utc = [DateTime]::UtcNow.ToString('o'); samples = $samples; mean_cpu_percent = $mean; max_cpu_percent = $maximum; listeners_4173_4174 = $listeners; ready = $ready; sample_interval_seconds = 1 } | ConvertTo-Json -Depth 5
exit 0
