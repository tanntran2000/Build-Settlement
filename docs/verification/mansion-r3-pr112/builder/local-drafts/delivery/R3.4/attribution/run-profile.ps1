param([ValidateSet('first','retry')][string]$Attempt='first', [ValidateSet('all','cpu','allocation')][string]$Mode='all')
$ErrorActionPreference = 'Stop'
$utf8 = [Text.UTF8Encoding]::new($false)
$log = Join-Path $PSScriptRoot "profile-$Attempt-environment.txt"
function Record([string]$message) {
    [IO.File]::AppendAllText($log, $message + [char]10, $utf8)
    Write-Output $message
}
function Cpu-Sample([string]$label) {
    $cpu = Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'"
    Record "$label CPU: $($cpu.PercentProcessorTime)%"
    $top = Get-CimInstance Win32_PerfFormattedData_PerfProc_Process |
        Where-Object { $_.Name -notin @('_Total','Idle') } |
        Sort-Object PercentProcessorTime -Descending |
        Select-Object -First 10 Name,IDProcess,PercentProcessorTime
    Record ($top | Format-Table -AutoSize | Out-String)
}
function Run-Measurement([string[]]$NodeArgs, [string]$Label) {
    Record "$Label command: node $($NodeArgs -join ' ')"
    Record "$Label UTC start: $([DateTime]::UtcNow.ToString('o'))"
    $ErrorActionPreference = 'Continue'
    & node @NodeArgs 2>&1 | ForEach-Object { Record ([string]$_) }
    $script:measurementExit = $LASTEXITCODE
    Record "$Label exit: $script:measurementExit"
    Record "$Label UTC end: $([DateTime]::UtcNow.ToString('o'))"
}
if (Test-Path -LiteralPath $log) { throw "This evidence log already exists: $log" }
$root = (git rev-parse --show-toplevel).Trim()
$base = 'ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb'
$head = (git rev-parse HEAD).Trim()
$tree = (git rev-parse 'HEAD^{tree}').Trim()
if ($head -ne 'a47773e4ca7f01e3e61f3f33512e227d4e281361' -or (git status --porcelain)) {
    throw 'The measured worktree must match the clean Correction 13 head.'
}
$source = (Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot '../../R3-base-source-path.txt')).Trim()
$archive = Join-Path (Split-Path -Parent $source) 'ac47c9c.tar'
$archiveSha = (Get-FileHash -LiteralPath $archive).Hash.ToLowerInvariant()
if ($archiveSha -ne 'f55ed0d7dbd60ee8b1ac568f5ecd2befa7501a5173236f2f6e514103c3fefda6') { throw 'Baseline archive hash mismatch.' }
$measure = Join-Path $PSScriptRoot 'profile-end-week.mjs'
Record "UTC: $([DateTime]::UtcNow.ToString('o'))"
Record "Base: $base ($((git rev-parse "$base^{tree}").Trim()))"
Record "Base archive SHA-256: $archiveSha"
Record "Base snapshot: $source"
Record "Candidate: $head"
Record "Candidate tree: $tree"
Record "Node: $(node --version)"
Record "CPU model: $((Get-CimInstance Win32_Processor).Name)"
$fixtures = Join-Path $PSScriptRoot '../perf/fixtures'
foreach ($file in @($measure,(Join-Path $PSScriptRoot 'summarize-profiles.mjs'),(Join-Path $fixtures 'normal-full-mansion-v15.json'),(Join-Path $fixtures 'easy-full-mansion-v15.json'))) {
    $digest = (Get-FileHash -LiteralPath $file).Hash.ToLowerInvariant()
    Record "Pre-run SHA-256 $($file): $digest"
}
$listeners = @([Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | Where-Object Port -in 4173,4174)
Record "Listener count on ports 4173/4174: $($listeners.Count)"
if ($listeners.Count) { throw 'Smoke listeners are still active.' }
if (-not ('MansionR3MeasureAwake' -as [type])) {
    Add-Type -TypeDefinition @"
using System.Runtime.InteropServices;
public static class MansionR3MeasureAwake {
    [DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint flags);
}
"@
}
if ([MansionR3MeasureAwake]::SetThreadExecutionState([uint32]2147483649) -eq 0) { throw 'Could not enable keep-awake.' }
try {
    Record 'Keep-awake enabled.'
    Cpu-Sample 'Before'
    $code = 0
    $output = Join-Path $PSScriptRoot "run-$Attempt"
    if ($Mode -in 'all','cpu') {
        Run-Measurement @($measure,$source,$root,$fixtures,$output,'audit') 'Dispatch branch and payload audit'
        $code = $measurementExit
        if ($code -eq 0) {
            Run-Measurement @($measure,$source,$root,$fixtures,$output,'cpu') 'Paired CPU and GC profile'
            $code = $measurementExit
        }
    }
    if ($Mode -in 'all','allocation' -and $code -eq 0) {
        $alloc = Join-Path $PSScriptRoot "allocation-$Attempt"
        Run-Measurement @($measure,$source,$root,$fixtures,$alloc,'allocation') 'Normal sampled allocation profile'
        $code = $measurementExit
    }
    Cpu-Sample 'After'
    if ($head -ne (git rev-parse HEAD).Trim() -or $tree -ne (git rev-parse 'HEAD^{tree}').Trim() -or (git status --porcelain)) {
        throw 'Candidate changed while timing.'
    }
} finally {
    [void][MansionR3MeasureAwake]::SetThreadExecutionState([uint32]2147483648)
    Record "Keep-awake released at $([DateTime]::UtcNow.ToString('o'))."
}
exit $code
