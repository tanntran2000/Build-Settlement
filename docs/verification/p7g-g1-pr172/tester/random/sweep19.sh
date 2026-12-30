{ for p in 0 1 2 3; do echo "node whole12.mjs ./f19onwin.mjs 9 ransom $p 8 > sy-r$p.txt 2>&1"; echo "node whole12.mjs ./f19onwin.mjs 9 attack $p 8 > sy-a$p.txt 2>&1"; done
for p in 0 1 2 3 4 5; do for a in "13 0" "14 1"; do set -- $a; echo "timeout 900 node graft.mjs ./f19on.mjs $1 $2 800 $p 6 > sy-g$1-$p.txt 2>&1"; done; done
for i in 0 1; do echo "node g1-par19.mjs $((600+i*6)) $((606+i*6)) > sy-p$i.txt 2>&1"; echo "node g1-starve19.mjs $((600+i*6)) $((606+i*6)) > sy-s$i.txt 2>&1"; done
for i in 40 41 42; do echo "node matrix12.mjs ./f19on.mjs $i $((i+1)) 2 > sy-m$i.txt 2>&1"; done
for i in 0 1 2 3; do echo "node away10.mjs ./f19s.mjs $((6000+i*20)) $((6020+i*20)) > sy-w$i.txt 2>&1"; done; } | xargs -P 2 -I{} bash -c '{}'
