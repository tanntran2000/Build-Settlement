cd /home/user/haven-c15; O=/tmp/claude-0/s/168926433196/scratchpad/speed/tester; H=$(git rev-parse HEAD); T=$(git rev-parse HEAD^{tree}); s=${H:0:8}; W=$O/parts-$s; mkdir -p $W
step(){ n=$1; shift; { echo; echo "=== $(date -u +%FT%TZ) \$ $*"; bash -c "$*" 2>&1; echo "=== exit $? $(date -u +%FT%TZ)"; } > $W/$n.txt; }
step 1 "git diff --check origin/main...HEAD" & step 2 "npm run lint" & step 3 "npm run typecheck" & step 4 "npm run check:architecture" & wait
step 5 "npm run test:architecture"; step 6 "npm test"; step 7 "npm run build"
{ echo "Tester gates 1-7 (cloud). HEAD $H tree $T origin/main $(git rev-parse origin/main) node $(node -v). Gates 1 to 4 ran at the same time, 5 to 7 one after the other."; cat $W/[1-7].txt; echo "git status lines: $(git status --porcelain | wc -l)"; } | sed 's/\x1b\[[0-9;]*m//g' > $O/gates-1-7-$s.txt
grep -E "=== exit|      Tests |Test Files" $O/gates-1-7-$s.txt; node /tmp/claude-0/s/168926433196/scratchpad/p7g/size/gz.mjs packages/ui/dist | tail -1
