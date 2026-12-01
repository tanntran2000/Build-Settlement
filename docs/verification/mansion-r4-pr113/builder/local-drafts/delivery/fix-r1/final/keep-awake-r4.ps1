Add-Type -Namespace MansionR4 -Name Power -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint flags);'
$r4Stop = 'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1/final/keep-awake-r4.stop'
try {
  $r4PowerResult = [MansionR4.Power]::SetThreadExecutionState([uint32]2147483651)
  Write-Output ('UTC ' + [DateTime]::UtcNow.ToString('o') + ' keep-awake enabled; result=' + $r4PowerResult)
  while (-not (Test-Path -LiteralPath $r4Stop)) { Start-Sleep -Seconds 10 }
} finally {
  [void][MansionR4.Power]::SetThreadExecutionState([uint32]2147483648)
  Write-Output ('UTC ' + [DateTime]::UtcNow.ToString('o') + ' keep-awake released')
}
