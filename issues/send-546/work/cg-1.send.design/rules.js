// Fictional board, local state. The controller supplies the two real comparisons.
function game(){
  const seats=['Margaret','Tom','Amara','Rui','Owen']
  const cards=[...seats.slice(0,4),'Tom']
  const kept=new Set(),removed=new Set()
  let errors=0
  function judge(i,j,match,answer){
    if(kept.size===4)return 'finished'
    if(!cards[i]||!seats[j]||removed.has(i))return 'missing'
    if(j===4)return 'courier'
    if(kept.has(j))return 'already'
    if(cards[i]!==seats[j]){errors++;return 'wrong'}
    if(j===1){
      if(typeof match!=='boolean'||typeof answer!=='boolean')return 'call'
      if(match!==answer){errors++;return 'retry'}
      if(!match){removed.add(i);return 'discard'}
    }
    removed.add(i);kept.add(j)
    return kept.size===4?'won':'keep'
  }
  return {seats,cards,kept,removed,judge,stars:()=>errors===0?3:errors<=2?2:1}
}
