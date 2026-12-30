# $1 engine -> forced win copy
sed 's/won = draw() \* 100 < facts\.chance/won = (draw(), globalThis.WIN ?? true)/' $1.mjs > $1win.mjs; grep -c 'globalThis.WIN' $1win.mjs
