let loading=false
document.querySelector('nav').addEventListener('click',e=>{
  const choice=e.target.closest('button')
  if(!choice||loading)return
  function start(){
    loading=false
    document.querySelector('#prompt').hidden=true
    window.chooseStudy(Number(choice.dataset.i))
  }
  if(window.chooseStudy)return start()
  loading=true
  const script=document.createElement('script')
  script.src='scenes.js'
  script.onload=start
  script.onerror=()=>{
    loading=false
    document.querySelector('#prompt').textContent='Could not load the drawings. Keep all four page files together and try again.'
  }
  document.head.append(script)
})
