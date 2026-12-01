param([string]$RecordDirectory)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class Deps01Power {
    [DllImport("kernel32.dll", SetLastError = true)]
    public static extern uint SetThreadExecutionState(uint flags);
}
'@
$activeFlags = [uint32]2147483651
$clearFlags = [uint32]2147483648
try {
    $initial = [Deps01Power]::SetThreadExecutionState($activeFlags)
    if ($initial -eq 0) { throw 'SetThreadExecutionState returned zero.' }
    [System.IO.File]::WriteAllText((Join-Path $RecordDirectory 'keep-awake-ready.json'), (@{pid=$PID;utc=[DateTime]::UtcNow.ToString('o');flags='ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED';initial_return=$initial} | ConvertTo-Json), $utf8)
    while (-not (Test-Path -LiteralPath (Join-Path $RecordDirectory 'keep-awake.stop'))) {
        $current = [Deps01Power]::SetThreadExecutionState($activeFlags)
        if ($current -eq 0) { throw 'Keep-awake refresh returned zero.' }
        Write-Output ([DateTime]::UtcNow.ToString('o') + ' keep-awake active; PID ' + $PID + '; return ' + $current)
        Start-Sleep -Seconds 10
    }
} finally {
    $cleared = [Deps01Power]::SetThreadExecutionState($clearFlags)
    Write-Output ([DateTime]::UtcNow.ToString('o') + ' keep-awake released; return ' + $cleared)
}
