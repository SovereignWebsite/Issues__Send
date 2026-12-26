const $=selector=>document.querySelector(selector)
const choices=Array.from(document.querySelectorAll('nav button'))
const options=Array.from(document.querySelectorAll('input'))
let pending=false
for(const [index,button] of choices.entries()){
  button.onclick=()=>{
    if(pending)return
    function start(){
      pending=false
      $('#prompt').hidden=true
      $('section').hidden=false
      choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===index?'true':'false'))
      window.study(index)
    }
    if(window.study)return start()
    pending=true
    const script=document.createElement('script')
    script.src='study.js'
    script.onload=start
    script.onerror=()=>{
      pending=false
      $('#prompt').textContent='Keep the four page files together and try again.'
    }
    document.head.append(script)
  }
}
