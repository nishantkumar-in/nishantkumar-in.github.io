const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => { const open=toggle.getAttribute('aria-expanded')!=='true'; toggle.setAttribute('aria-expanded',String(open)); nav.classList.toggle('open',open); });
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
document.getElementById('print-profile-direct').addEventListener('click',()=>window.print());
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('.image-button').forEach(button=>button.addEventListener('click',()=>{document.getElementById('dialog-img').src=button.dataset.image;document.getElementById('dialog-img').alt=button.dataset.caption;document.getElementById('dialog-title').textContent=button.dataset.caption;dialog.showModal()}));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const entry=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(entry)nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})},{rootMargin:'-25% 0px -60% 0px',threshold:[0,.1]}); sections.forEach(s=>observer.observe(s))}


(() => {
  const citation = 'Kumar, N., Sharma, A., Bhargava, P., & Ray, S. (2027). Constitutive models for UHPFRC with different steel fibre aspect ratios based on coupled inverse analysis. Construction and Building Materials, 554, Article 149323. https://doi.org/10.1016/j.conbuildmat.2026.149323';
  const formatted = 'Kumar, N., Sharma, A., Bhargava, P., &amp; Ray, S. (2027). Constitutive models for UHPFRC with different steel fibre aspect ratios based on coupled inverse analysis. <i>Construction and Building Materials, 554</i>, Article 149323. https://doi.org/10.1016/j.conbuildmat.2026.149323';
  function bindCopy(id, statusId, value, html) {
    document.getElementById(id).addEventListener('click', async () => {
      const status = document.getElementById(statusId);
      try {
        if (html && window.ClipboardItem && navigator.clipboard.write) {
          try {
            await navigator.clipboard.write([new ClipboardItem({'text/plain': new Blob([value], {type:'text/plain'}), 'text/html': new Blob([html], {type:'text/html'})})]);
          } catch (_) { await navigator.clipboard.writeText(value); }
        } else { await navigator.clipboard.writeText(value); }
        status.textContent = 'Copied successfully!';
      } catch (_) {
        status.textContent = 'Copy unavailable. Select and copy manually: ' + value;
      }
    });
  }
  bindCopy('apa-cite', 'citation-status', citation, formatted);
  bindCopy('copy-email', 'email-status', 'nishant_k1@ce.iitr.ac.in');
})();


(() => {
 const buttons = document.querySelectorAll('[data-pub-panel]');
 buttons.forEach(button => button.addEventListener('click', () => {
   const opening = button.getAttribute('aria-expanded') !== 'true';
   buttons.forEach(b => {
     const active = b === button && opening;
     b.setAttribute('aria-expanded', String(active));
     document.getElementById(b.dataset.pubPanel).hidden = !active;
   });
 }));
})();

// Floating back-to-top control.
(() => {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  const update = () => button.classList.toggle('visible', window.scrollY > 300);
  window.addEventListener('scroll', update, {passive:true});
  update();
  button.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
})();

// News cards: responsive, manual scroll with accessible page dots and arrows.
(() => {
  const track=document.getElementById('news-track'), controls=document.getElementById('news-controls');
  const dots=document.getElementById('news-dots'), prev=document.getElementById('news-prev'), next=document.getElementById('news-next');
  if(!track||!controls||!dots||!prev||!next)return;
  let stops=[0];
  const reduceMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function index(){return stops.reduce((best,x,i)=>Math.abs(x-track.scrollLeft)<Math.abs(stops[best]-track.scrollLeft)?i:best,0)}
  function mark(){
    const current=index();
    prev.disabled=current===0;next.disabled=current===stops.length-1;
    [...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));
  }
  function go(i){
    const position=stops[Math.max(0,Math.min(stops.length-1,i))];
    track.scrollTo({left:position,behavior:reduceMotion()?'instant':'smooth'});
  }
  function refresh(){
    const max=Math.max(0,track.scrollWidth-track.clientWidth);
    const origin=track.getBoundingClientRect().left;
    const raw=[0,...Array.from(track.children,c=>Math.min(max,Math.max(0,c.getBoundingClientRect().left-origin+track.scrollLeft))),max];
    stops=[...new Set(raw.map(n=>Math.round(n)))].sort((a,b)=>a-b).filter((n,i,a)=>i===0||n-a[i-1]>2);
    controls.hidden=stops.length<2;
    dots.replaceChildren();
    stops.forEach((_,i)=>{const dot=document.createElement('button');dot.type='button';dot.className='news-dot';dot.setAttribute('aria-label','Show update page '+(i+1));dot.addEventListener('click',()=>go(i));dots.appendChild(dot);});
    mark();
  }
  prev.addEventListener('click',()=>go(index()-1));next.addEventListener('click',()=>go(index()+1));
  let pending=false;
  track.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mark()});}},{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(refresh).observe(track);else window.addEventListener('resize',refresh);
  refresh();
})();
