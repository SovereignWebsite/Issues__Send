#!/bin/bash
# parts.bash: checks of the parts of read.bash, in bash alone. The fixtures in fixtures/ were made once with Python
# (make.py, make2.py, s4.py, rs.py, geo.py), which is only for making them: read.bash and these checks use no other program.
#   bash parts.bash          (about 2 minutes)
LC_ALL=C
HERE=${BASH_SOURCE[0]%/*}; [[ $HERE == "${BASH_SOURCE[0]}" ]] && HERE=.
C=$HERE; F=$C/fixtures
source "$C/../read.bash"
DRAWINGS=$C/../drawings.json
bad=0
echo "1. The crypto and the checksums"
self_test || (( bad++ ))
echo "2. PNG: every pixel, over white, against what Python wrote (rows use filters 0 to 4 in turn)"
for t in t2 t3 t6 t2n t6n s0 s1 s2 s3 s4; do
  out=$(READ_DEBUG=rgb bash "$C/../read.bash" "$F/$t.png" 2>/dev/null)
  if [[ $out == "$(< "$F/$t.txt")" ]]; then echo "  $t: the same"; else echo "  $t: DIFFERENT"; (( bad++ )); fi
done
echo "  (t2, t2n: colour type 2; t3: type 3; t6, t6n: type 6 with alpha; s0: stored blocks; s1: fixed Huffman;"
echo "   s2: several stored blocks; s3: palette with tRNS; s4: dynamic, stored, then dynamic blocks)"
echo "3. Lightness of a row, the quick way, against pix"
for f in t2n t6n s3 t2; do
  load_png "$F/$f.png"
  n=0; for (( y = 0; y < H; y++ )); do grey_row $y; for (( x = 0; x < W; x++ )); do pix $x $y; (( Y != LINE[x] )) && (( n++ )); done; done
  echo "  $f: $n pixels differ"; (( n )) && (( bad++ ))
done
echo "4. Reed-Solomon repair"
while IFS='|' read -r b g e; do
  RB=($b); G=($g)
  if rs_repair; then if [[ "${RB[*]}" == "${G[*]}" ]]; then echo "  $e wrong bytes: repaired $REPAIRED, right"; else echo "  $e wrong bytes: WRONG repair"; (( bad++ )); fi
  else echo "  $e wrong bytes: cannot repair$( (( e > 32 )) && echo ', right' || { echo ', WRONG'; } )"; (( e > 32 )) || (( bad++ )); fi
done < "$F/rs.txt"
echo "5. The marks of all 11 drawings at all 24 sizes against the same plan in floating point (geo.py)"
load_drawings
all=0 diff=0
while read -r line; do
  set -- $line; z=${@: -5:1}; wr=${@: -4:1}; wn=${@: -3:1}; name=${line% * * * * *}
  for (( d = 0; d < ND; d++ )); do [[ ${DNAME[d]} == "$name" ]] && break; done
  micro $z; plan_marks $d $R 0; (( all++ ))
  if (( NROWS != wr || NM != wn )); then echo "  DIFFERENT: $name $z: $NROWS rows, $NM marks; floating point: $wr, $wn"; (( diff++ )); fi
done < "$F/geo.txt"
echo "  $all plans, $diff with other numbers of rows or marks"; (( diff )) && (( bad++ ))
echo "6. Text from a stranger: hidden characters, CR LF, not UTF-8"
framed 72 105 32 10 9 27 91 51 49 109 226 128 174 195 169 240 159 153 130 13 10 101 110 100
framed 72 255 105
echo "7. From bytes to words, on made-up secrets (fixtures/secrets.txt): good, tampered, ended, limit, signed, file, newer, checksum"
while IFS='|' read -r name bytes; do
  MSG=($bytes); got=$(tell); case $name in
    good) w='A second line.' ;; tampered) w='did not open' ;; ended) w='has ended' ;; limit) w='only a server' ;;
    signed) w=$'cannot check, because I do not have the sender\'s card. Its text:' ;; file) w='opens a file' ;; newer) w='newer version' ;; crc) w='damaged' ;;
  esac
  if [[ $got == *"$w"* && ( $name == good || $name == signed || $got != *'text from a stranger'* ) && $got != *'Never shown'* && $got != *KEY* && $got != *c2lnbmVk* ]]; then echo "  $name: right"; else echo "  $name: WRONG: $got"; (( bad++ )); fi
done < "$F/secrets.txt"
echo
(( bad == 0 )) && echo "All parts right." || echo "$bad parts WRONG."
(( bad == 0 ))
