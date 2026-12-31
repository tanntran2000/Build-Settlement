S=/tmp/claude-0/s/168926433196/scratchpad; H=$S/p7g/g2/h26; X=$S/p7f/diff; mkdir -p $H
until [ "$(grep -c '=== exit' $S/speed/tester/cloud-smoke-9f586f78.txt)" = 2 ] && [ -s $S/p7g/g2/h/q3.txt ]; do sleep 5; done
cd $S/p7g/g2/x
{ for i in 0 1 2 3; do echo "cd $X; node g2-par26.mjs $((1100+i*10)) $((1110+i*10)) > $H/par-$i.txt 2>&1"; done; echo "node bot21.mjs $X/f26on.mjs > $H/bot.txt 2>&1"; } | xargs -P 4 -I{} bash -c '{}'
for f in $H/*.txt; do echo "== $f"; grep -v '^{"[A-Z]\|GUARD_NTR' $f | tail -6 | cut -c1-400; done
cd $S/p7g/timing; sed 's/f20\.mjs/f26.mjs/' rounds20.cjs > rounds26.cjs; date -u; node rounds26.cjs 24 $H/timing.jsonl; date -u
