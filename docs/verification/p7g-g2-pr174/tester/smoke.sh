cd /home/user/haven-c15; O=/tmp/claude-0/s/168926433196/scratchpad/speed/tester; H=$(git rev-parse HEAD); T=$(git rev-parse HEAD^{tree}); s=${H:0:8}
step(){ echo; echo "=== $(date -u +%FT%TZ) \$ $*"; bash -c "$*" 2>&1; echo "=== exit $? $(date -u +%FT%TZ)"; }
{ echo "Tester full smoke (cloud). HEAD $H tree $T. CI=1, Chromium override, --workers=3."
step "npm run build:regression --workspace=@haven/ui"; step "CI=1 npx playwright test --config /tmp/claude-0/s/168926433196/scratchpad/tester/pw-cloud.config.ts --workers=3 --trace off --reporter=list"; echo "git status lines: $(git status --porcelain | wc -l)"; } | sed 's/\x1b\[[0-9;]*m//g' > $O/cloud-smoke-$s.txt
grep -E "^ +[0-9]+ (passed|failed|flaky)|=== exit" $O/cloud-smoke-$s.txt
