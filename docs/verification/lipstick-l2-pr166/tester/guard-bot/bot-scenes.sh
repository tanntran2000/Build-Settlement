cd /home/user/haven-c15; H=$(git rev-parse HEAD); O=/tmp/claude-0/s/168926433196/scratchpad/speed/tester/guard-bot-scenes-${H:0:8}; mkdir -p $O
echo "HEAD $H tree $(git rev-parse HEAD^{tree}) status lines $(git status --porcelain | wc -l) $(date -u +%FT%TZ)" > $O/run.txt
one(){ i=$1; n=63; [ $i = 7 ] && n=59; f=$((1000+63*i)); GUARD_BOT_SEEDS=$n GUARD_BOT_WEEKS=104 GUARD_BOT_FIRST_SEED=$f GUARD_BOT_OUT=$O/s$i npx vitest run --config /tmp/claude-0/s/168926433196/scratchpad/l2/final/scenes-on.config.mjs packages/simulation/src/__tests__/guard-bot.test.ts --maxWorkers=1 > $O/log$i.txt 2>&1; echo "shard $i seeds $f +$n exit $? $(date -u +%FT%TZ)" >> $O/run.txt; }
for g in "0 1 2 3" "4 5 6 7"; do for i in $g; do one $i & done; wait; done
echo "after: status lines $(git status --porcelain | wc -l) $(date -u +%FT%TZ)" >> $O/run.txt; cat $O/run.txt
