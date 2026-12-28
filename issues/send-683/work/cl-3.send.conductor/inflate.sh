#!/bin/bash
# inflate.sh: the first step of reading a PNG of Send in bash alone: the chunks, then the pixels out of zlib (RFC 1950/1951).
# No other program. A test of what bash can do, not a reader.  bash inflate.sh PICTURE.png [MAX_OUTPUT_BYTES]
LC_ALL=C
f=$1; max=${2:-0}
B=()
while IFS= read -r -d '' -n 1 c; do
  if [[ -z $c ]]; then B+=(0); else printf -v v '%d' "'$c"; B+=($(( v & 255 ))); fi
done < "$f"
n=${#B[@]}
# The compressed pixels: all IDAT chunks, one after the other.
Z=(); i=8
while (( i + 8 <= n )); do
  len=$(( B[i]<<24 | B[i+1]<<16 | B[i+2]<<8 | B[i+3] ))
  t="${B[i+4]},${B[i+5]},${B[i+6]},${B[i+7]}"
  if [[ $t == 73,72,68,82 ]]; then W=$(( B[i+8]<<24 | B[i+9]<<16 | B[i+10]<<8 | B[i+11] )); H=$(( B[i+12]<<24 | B[i+13]<<16 | B[i+14]<<8 | B[i+15] )); CT=${B[i+17]}; fi
  if [[ $t == 73,68,65,84 ]]; then Z+=("${B[@]:i+8:len}"); fi
  (( i += 12 + len ))
done
unset B
case $CT in 0) bpp=1 ;; 2) bpp=3 ;; 3) bpp=1 ;; 4) bpp=2 ;; 6) bpp=4 ;; esac
want=$(( (W * bpp + 1) * H ))
echo "PNG ${W}x${H}, colour type $CT; ${#Z[@]} compressed bytes; ${want} bytes of pixels to come"

# Bits, least significant first.
pos=2; bitbuf=0; bitcnt=0
bits() { # $1 bits into R
  while (( bitcnt < $1 )); do (( bitbuf |= Z[pos++] << bitcnt, bitcnt += 8 )); done
  (( R = bitbuf & ((1 << $1) - 1), bitbuf >>= $1, bitcnt -= $1 ))
}
# A canonical Huffman code from lengths: count[len] and symbols in order (as in zlib's puff.c).
build() { # $1 name, then lengths
  local name=$1; shift; local -a cnt=(0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0) offs; local s l
  for l in "$@"; do (( cnt[l]++ )); done; cnt[0]=0
  offs[1]=0; for ((l=1;l<15;l++)); do (( offs[l+1] = offs[l] + cnt[l] )); done
  eval "${name}_cnt=(\"\${cnt[@]}\"); ${name}_sym=()"
  s=0; for l in "$@"; do if (( l )); then eval "${name}_sym[offs[l]++]=$s"; fi; (( s++ )); done
}
decode() { # $1 name: symbol into R
  local -n c=${1}_cnt sy=${1}_sym; local code=0 first=0 index=0 len count
  for ((len=1;len<=15;len++)); do
    bits 1; (( code |= R, count = c[len] ))
    if (( code - count < first )); then R=${sy[index + code - first]}; return; fi
    (( index += count, first = (first + count) << 1, code <<= 1 ))
  done
  echo "bad code" >&2; exit 1
}
LBASE=(3 4 5 6 7 8 9 10 11 13 15 17 19 23 27 31 35 43 51 59 67 83 99 115 131 163 195 227 258)
LEXT=(0 0 0 0 0 0 0 0 1 1 1 1 2 2 2 2 3 3 3 3 4 4 4 4 5 5 5 5 0)
DBASE=(1 2 3 4 5 7 9 13 17 25 33 49 65 97 129 193 257 385 513 769 1025 1537 2049 3073 4097 6145 8193 12289 16385 24577)
DEXT=(0 0 0 0 1 1 2 2 3 3 4 4 5 5 6 6 7 7 8 8 9 9 10 10 11 11 12 12 13 13)
ORD=(16 17 18 0 8 7 9 6 10 5 11 4 12 3 13 2 14 1 15)
O=(); on=0
SECONDS=0
while :; do
  bits 1; last=$R; bits 2; type=$R
  if (( type == 0 )); then
    bitbuf=0; bitcnt=0; len=$(( Z[pos] | Z[pos+1] << 8 )); (( pos += 4 ))
    O+=("${Z[@]:pos:len}"); (( pos += len, on += len ))
  else
    if (( type == 1 )); then
      l=(); for ((k=0;k<144;k++)); do l+=(8); done; for ((;k<256;k++)); do l+=(9); done; for ((;k<280;k++)); do l+=(7); done; for ((;k<288;k++)); do l+=(8); done
      build LL "${l[@]}"; l=(); for ((k=0;k<30;k++)); do l+=(5); done; build DD "${l[@]}"
    else
      bits 5; nlen=$(( R + 257 )); bits 5; ndist=$(( R + 1 )); bits 4; ncode=$(( R + 4 ))
      cl=(0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0); for ((k=0;k<ncode;k++)); do bits 3; cl[ORD[k]]=$R; done
      build CL "${cl[@]}"; l=()
      while (( ${#l[@]} < nlen + ndist )); do
        decode CL; s=$R
        if (( s < 16 )); then l+=($s)
        elif (( s == 16 )); then p=${l[-1]}; bits 2; for ((k=0;k<R+3;k++)); do l+=($p); done
        elif (( s == 17 )); then bits 3; for ((k=0;k<R+3;k++)); do l+=(0); done
        else bits 7; for ((k=0;k<R+11;k++)); do l+=(0); done; fi
      done
      build LL "${l[@]:0:nlen}"; build DD "${l[@]:nlen}"
    fi
    while :; do
      decode LL; s=$R
      if (( s < 256 )); then O[on++]=$s
      elif (( s == 256 )); then break
      else
        (( s -= 257 )); bits ${LEXT[s]}; len=$(( LBASE[s] + R ))
        decode DD; d=$R; bits ${DEXT[d]}; dist=$(( DBASE[d] + R ))
        for ((k=0;k<len;k++)); do O[on]=${O[on-dist]}; (( on++ )); done
      fi
      if (( max && on >= max )); then break 2; fi
    done
  fi
  if (( last )); then break; fi
done
echo "inflated ${on} of ${want} bytes in ${SECONDS} s"
[[ -n $OUT ]] && printf "%s\n" "${O[@]}" > "$OUT"
printf '%s\n' "${O[@]:0:16}" | tr '\n' ' '; echo
