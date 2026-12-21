$ErrorActionPreference = 'Stop'
$targets = @('C:\Users\ADMIN\.t3\worktrees\Build-Settlement\p7e-e3a', 'C:\Users\ADMIN\.t3\worktrees\Build-Settlement\p7e-e3b')
$matches = @()
$unavailable = 0
$moduleErrors = @()
$processes = @(Get-CimInstance Win32_Process)
foreach ($process in $processes) {
  if (-not $process.CommandLine) { $unavailable++ }
  if ($process.ProcessId -eq $PID) { continue }
  foreach ($target in $targets) {
    $needle = $target.ToLowerInvariant()
    $command = ([string]$process.CommandLine).Replace('/', '\').ToLowerInvariant()
    $executable = ([string]$process.ExecutablePath).Replace('/', '\').ToLowerInvariant()
    if ($command.Contains($needle) -or $executable.StartsWith($needle)) {
      $matches += @{ target=$target; pid=$process.ProcessId; name=$process.Name; method='command-line or executable'; commandLineOmitted=$true }
    }
  }
}
foreach ($process in @(Get-Process)) {
  if ($process.Id -eq $PID) { continue }
  try {
    foreach ($module in $process.Modules) {
      foreach ($target in $targets) {
        if (([string]$module.FileName).StartsWith($target, [StringComparison]::OrdinalIgnoreCase)) {
          $matches += @{ target=$target; pid=$process.Id; name=$process.ProcessName; method='loaded module'; module=$module.FileName }
        }
      }
    }
  } catch { $moduleErrors += @{ pid=$process.Id; name=$process.ProcessName; error=$_.Exception.Message } }
}
$handleTools = @()
foreach ($name in @('handle', 'handle64', 'handle.exe', 'handle64.exe')) {
  $found = Get-Command $name -ErrorAction SilentlyContinue
  if ($found) { $handleTools += $found.Source }
}
$result = @{ utc=[DateTime]::UtcNow.ToString('o'); matches=$matches; processCount=$processes.Count; unavailableCommandLines=$unavailable; moduleErrors=$moduleErrors; handleTools=$handleTools; limitation='Process CWD and arbitrary file handles are not observable with this scan. No process was stopped.' }
$json = ConvertTo-Json -InputObject $result -Depth 8
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'PROCESS-CHECK.json'), $json.TrimEnd(), [Text.UTF8Encoding]::new($false))
$json