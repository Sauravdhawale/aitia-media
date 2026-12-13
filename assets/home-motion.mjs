import { animate } from './motion-mini.mjs';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const active = new Set();

function reveal(el, delay) {
  if (!el || reduced.matches || !el.animate) return;
  const effect = animate(el, {translate:['0px 12px','0px 0px'],opacity:[0.6,1]},
    {duration:.52,delay,ease:[.22,1,.36,1]});
  active.add(effect);
  effect.then(()=>active.delete(effect));
}

document.querySelectorAll('.summit-copy > *').forEach((el,i)=>reveal(el,i*.06));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>{
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      reveal(target.querySelector('.field-label'),0);
      reveal(target.querySelector('h2'),.05);
      observer.unobserve(target);
    }
  }, {rootMargin:'0px 0px -50px'});
  document.querySelectorAll('.home-block').forEach(section=>observer.observe(section));
}
reduced.addEventListener('change',()=>{
  if(reduced.matches) for (const effect of active) effect.complete();
});
