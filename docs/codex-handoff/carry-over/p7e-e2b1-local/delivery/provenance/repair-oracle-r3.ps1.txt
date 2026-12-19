$ErrorActionPreference = 'Stop'
$worktree = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b1'
$oracle = 'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'
$oraclePath = Join-Path $worktree $oracle
$delivery = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b1/delivery'
$expectedHead = '5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa'
$expectedHash = '010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834'
function Read-Git([string[]]$ArgumentList) {
    Write-Output ('Command: git -C ' + $worktree + ' ' + ($ArgumentList -join ' ')) | Out-Host
    $result = & git -C $worktree @ArgumentList
    $gitExit = $LASTEXITCODE
    Write-Output ('Exit code: ' + $gitExit) | Out-Host
    if ($gitExit -ne 0) { throw ('Git failed: ' + ($ArgumentList -join ' ')) }
    return [string]::Join("`n", @($result))
}
$beforeConfig = Read-Git @('config','--show-origin','--get','core.autocrlf')
$beforeEol = Read-Git @('ls-files','--eol',$oracle)
$head = Read-Git @('rev-parse','HEAD')
$status = Read-Git @('status','--porcelain')
Write-Output $beforeConfig
Write-Output $beforeEol
if ($beforeConfig -notmatch '\s+true$' -or $beforeEol -notmatch '^i/lf\s+w/crlf\s+' -or $head -ne $expectedHead -or $status -ne '') { throw 'R3 preconditions differ' }
$beforeHash = (Get-FileHash -LiteralPath $oraclePath -Algorithm SHA256).Hash
$holdPath = Join-Path $delivery 'runner/HOLD.txt'
$releasedPath = Join-Path $delivery 'runner/released/HOLD-e2b1-oracle.txt'
$holdPreserved = $false
if (Test-Path -LiteralPath $holdPath) {
    if (Test-Path -LiteralPath $releasedPath) { throw 'Released oracle HOLD target exists' }
    [System.IO.Directory]::CreateDirectory((Split-Path -Parent $releasedPath)) | Out-Null
    Move-Item -LiteralPath $holdPath -Destination $releasedPath
    $holdPreserved = $true
}
Write-Output ('Command: Remove-Item -LiteralPath ' + $oraclePath)
Remove-Item -LiteralPath $oraclePath
Write-Output 'Exit code: 0'
$checkout = Read-Git @('-c','core.autocrlf=false','checkout','--',$oracle)
Write-Output $checkout
$afterEol = Read-Git @('ls-files','--eol',$oracle)
$afterHash = (Get-FileHash -LiteralPath $oraclePath -Algorithm SHA256).Hash
$afterStatus = Read-Git @('status','--porcelain')
$afterHead = Read-Git @('rev-parse','HEAD')
$afterConfig = Read-Git @('config','--show-origin','--get','core.autocrlf')
Write-Output $afterEol
Write-Output ('SHA256: ' + $afterHash)
if ($afterEol -notmatch '^i/lf\s+w/lf\s+' -or $afterHash -ne $expectedHash -or $afterStatus -ne '' -or $afterHead -ne $expectedHead -or $afterConfig -ne $beforeConfig) { throw 'R3 verification mismatch' }
$proof = [ordered]@{utc=[DateTime]::UtcNow.ToString('o');beforeConfig=$beforeConfig;afterConfig=$afterConfig;beforeEol=$beforeEol;afterEol=$afterEol;beforeSha256=$beforeHash;afterSha256=$afterHash;head=$afterHead;status=$afterStatus;holdFileExisted=$holdPreserved;repair='Removed only the tracked oracle, then git -c core.autocrlf=false checkout -- that path';verified=$true}
[System.IO.File]::WriteAllText((Join-Path $delivery 'oracle-repair-r3.json'), ($proof | ConvertTo-Json -Depth 5) + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Output ($proof | ConvertTo-Json -Depth 5)
