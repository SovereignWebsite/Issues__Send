function check(){
  function expect(x,y){if(x!==y)throw Error(x+' expected '+y)}
  for(const first of [1,4]){
    const a=game()
    expect(a.judge(2,4),'courier')
    expect(a.judge(first,1),'call')
    if(first===4)expect(a.judge(4,1,false,false),'discard')
    expect(a.judge(1,1,true,true),'keep')
    expect(a.judge(4,1),first===4?'missing':'already')
    expect(a.judge(3,3),'keep')
    expect(a.judge(0,0),'keep')
    expect(a.judge(2,2),'won')
    expect(a.judge(2,2),'finished')
    expect(a.stars(),3)
  }
  const b=game()
  expect(b.judge(0,1),'wrong')
  expect(b.judge(4,1,false,true),'retry')
  expect(b.kept.size,0)
  expect(b.stars(),2)
  expect(b.judge(1,1,true,false),'retry')
  expect(b.stars(),1)
  expect(b.judge(4,1,false,false),'discard')
  expect(b.judge(4,1),'missing')
  expect(b.judge(1,1,true,true),'keep')
  expect(b.judge(1,1),'missing')
  return 'Both orders, incorrect comparisons, courier, owners, repeats, score and finish passed'
}
console.log(check())
