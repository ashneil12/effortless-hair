(()=>{const $=s=>document.querySelector(s),base=new URL('media/',document.currentScript.src),theme=document.querySelector('video')?.dataset.film;const film=$('video[data-film]'),toggle=$('[data-play]'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
if(film){
  let paused=reduced.matches||navigator.connection?.saveData===true,visible=true,timer,raf=0,scrolling=false,anchor=0,start=0,target=null;
  film.muted=true;film.defaultMuted=true;film.playsInline=true;film.poster=new URL(theme+'.jpg',base);
  const src=new URL(theme+'.mp4',base);
  let loading=false;
  async function loadFilm(){
    if(loading)return;
    loading=true;
    try{
      // A complete local clip stays seekable on simple static servers without byte ranges.
      if(src.protocol==='file:')film.src=src.href;
      else {
        const response=await fetch(src);
        if(!response.ok)throw Error('Unavailable film');
        film.src=URL.createObjectURL(await response.blob());
      }
    }catch{film.src=src.href}
    sync()
  }
  function label(){
    if(!toggle)return;
    const t=paused?'Play film':'Pause film';
    if(!toggle.querySelector('svg'))toggle.textContent=t;
    toggle.setAttribute('aria-label',t);
    toggle.dataset.paused=paused;
    document.documentElement.classList.toggle('film-off',paused);
  }
  function sync(){
    label();
    if(paused||!visible||document.hidden||scrolling){film.pause();return}
    if(!film.src){loadFilm();return}
    film.play().catch(e=>{if(e.name==='NotAllowedError'){paused=true;label()}});
  }
  function seek(){
    raf=0;
    if(target==null||film.seeking||paused)return;
    if(Math.abs(target-film.currentTime)>.025)film.currentTime=target;
  }
  film.addEventListener('seeked',()=>{if(target!=null&&!raf)raf=requestAnimationFrame(seek)});
  function scroll(){
    if(paused||!visible||!Number.isFinite(film.duration))return;
    if(!scrolling){
      anchor=last;start=film.currentTime;scrolling=true;film.pause();
    }
    const travel=(scrollY-anchor)/innerHeight;
    film.style.transform='scale('+(1+Math.min(1,scrollY/innerHeight)*.085)+')';
    target=((start+travel*(theme==='noir'?7.2:6.6))%film.duration+film.duration)%film.duration;
    if(!raf)raf=requestAnimationFrame(seek);
    clearTimeout(timer);
    timer=setTimeout(()=>{target=null;scrolling=false;sync()},420)
  }
  let last=scrollY;
  addEventListener('scroll',()=>{scroll();last=scrollY},{passive:true});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(film);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{paused=reduced.matches;if(paused)film.style.transform='none';sync()});
  toggle?.addEventListener('click',()=>{paused=!paused;sync()});
  sync();
}
})();