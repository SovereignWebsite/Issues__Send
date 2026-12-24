const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const phone=matchMedia('(max-width: 600px)');
for(const figure of document.querySelectorAll('figure[data-idea]')){
  const vid=figure.querySelector('video'), btn=figure.querySelector('button'), status=figure.querySelector('[role=status]');
  let generation=0;
  function stop(message=''){
    generation++;vid.pause();vid.hidden=true;vid.removeAttribute('src');vid.load();
    btn.textContent='Play 6-second loop';status.textContent=message;
  }
  function preferences(){
    stop(reduce.matches?'Still picture shown because reduced motion is enabled.':'');
    btn.disabled=reduce.matches;
  }
  btn.hidden=false;
  preferences();
  reduce.addEventListener('change',preferences);
  phone.addEventListener('change',()=>stop('Still picture shown. Play again for this screen size.'));
  btn.addEventListener('click',async()=>{
    if(reduce.matches)return;
    if(!vid.hidden||vid.hasAttribute('src')){stop();return}
    const ticket=++generation;
    btn.textContent='Stop animation';status.textContent='Loading animation.';
    vid.muted=true;
    vid.src='output/'+figure.dataset.idea+(phone.matches?'-phone-web.mp4':'-wide-web.mp4');
    try{
      await vid.play();
      if(ticket!==generation)return;
      vid.hidden=false;status.textContent='Animation playing.';
    }catch{
      if(ticket===generation)stop('Animation unavailable. The still picture remains.');
    }
  });
  vid.addEventListener('error',()=>{if(vid.hasAttribute('src'))stop('Animation unavailable. The still picture remains.')});
}
