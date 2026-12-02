# Claude Tester quiet-machine sampler for R4 run 2 (owner: "chạy tiếp đi").
# Called by quiet-then-run.sh; reads CPU load and ports, writes nothing; prints "mean=<n> ports=<n>".
$s = @()
for ($i = 0; $i -lt 5; $i++) {
  $s += (Get-CimInstance Win32_Processor | Measure-Object -Property LoadPercentage -Average).Average
  if ($i -lt 4) { Start-Sleep -Seconds 24 }
}
$mean = [math]::Round(($s | Measure-Object -Average).Average, 1)
$ports = @(Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in 4173, 4174 }).Count
"UTC: $((Get-Date).ToUniversalTime().ToString('o'))  samples: $($s -join ', ')  mean=$mean ports=$ports"
