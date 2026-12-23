$priorD3Ci=$env:CI
try {
    $env:CI='1'
    node C:\Users\ADMIN\.t3\local-drafts\_shared\haven-run.cjs C:\Users\ADMIN\.t3\local-drafts\p7desc-d3\p7desc-d3-remaining-run.json run:smoke-r2 -- npm run test:smoke -- --output=C:/Users/ADMIN/.t3/local-drafts/p7desc-d3/smoke-r2-artifacts
    $d3SmokeExit=$LASTEXITCODE
} finally {
    $env:CI=$priorD3Ci
}
exit $d3SmokeExit
