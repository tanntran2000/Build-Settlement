# waits for a quiet machine (guild town of main below 32 ms, twice), then measures; a try counts when main and its copy differ by at most 1.5 % in every town
n=1; while [ $n -lt 6 ]; do
 ok=0; while [ $ok -lt 2 ]; do m=$(node one-engine.mjs ../../p7f/diff/f6.mjs 0 | tr -d '[' | cut -d, -f1); if awk "BEGIN{exit !($m<32)}"; then ok=$((ok+1)); else ok=0; sleep 60; fi; done
 n=$((n+1)); echo "try $n $(date -u +%FT%TZ)"; node rounds19.cjs 10 > rounds19-try$n.txt 2>&1; head -4 rounds19-try$n.txt
 if head -4 rounds19-try$n.txt | awk '/main copy/{for(i=1;i<=NF;i++)if($i=="copy"){d=$(i+2);sub("%","",d);if(d<0)d=-d;if(d>1.5)bad=1;c++}}END{exit !(c==3&&!bad)}'; then echo "COUNTS: try $n"; exit 0; fi; done; echo "NO VALID TRY"
