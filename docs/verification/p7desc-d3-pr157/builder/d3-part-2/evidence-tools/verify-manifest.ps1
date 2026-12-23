$ErrorActionPreference = 'Stop'
$deliveryRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$entries = @(Get-Content -LiteralPath (Join-Path $deliveryRoot 'SHA256SUMS.txt') -Encoding UTF8)
$count = 0
foreach ($entry in $entries) {
    if ($entry -notmatch '^[a-f0-9]{64}  .+$') { throw 'Invalid manifest row' }
    $expected = $entry.Substring(0, 64)
    $relative = $entry.Substring(66)
    $file = [IO.Path]::GetFullPath((Join-Path $deliveryRoot $relative))
    if (-not $file.StartsWith($deliveryRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) { throw 'Manifest path escaped delivery' }
    $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($actual -ne $expected) { throw ('Hash mismatch: ' + $relative) }
    if ((Get-Item -LiteralPath $file).Length -ge 5000000) { throw ('Oversize file: ' + $relative) }
    $count++
}
$all = @(Get-ChildItem -LiteralPath $deliveryRoot -Recurse -File)
if ($all.Count -ne $count + 1) { throw 'Unlisted delivery file' }
foreach ($file in $all) {
    if ($file.Name -ieq 'trace.zip') { throw 'Trace archive in delivery' }
    $text = [IO.File]::ReadAllText($file.FullName, [Text.Encoding]::UTF8)
    if ($text -match '\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b') { throw ('Email address in delivery: ' + $file.Name) }
}
Write-Output ('PowerShell manifest readback PASS: ' + $count + ' hashes; ' + $all.Count + ' files; no email addresses, trace.zip or files >=5000000 B.')
