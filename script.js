const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => { const open=toggle.getAttribute('aria-expanded')!=='true'; toggle.setAttribute('aria-expanded',String(open)); nav.classList.toggle('open',open); });
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
const citation='Kumar, N., Sharma, A., Bhargava, P., & Ray, S. (2026). Constitutive models for UHPFRC with different steel fibre aspect ratios based on coupled inverse analysis. Construction and Building Materials. https://www.sciencedirect.com/science/article/pii/S0950061826042406';
document.getElementById('cite').addEventListener('click',async()=>{const status=document.getElementById('citation-status');try{await navigator.clipboard.writeText(citation);status.textContent='Citation copied.'}catch{window.prompt('Copy this citation:',citation);status.textContent='Citation available in copy dialog.'}});
document.getElementById('print-profile').addEventListener('click',()=>window.print());
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('.image-button').forEach(button=>button.addEventListener('click',()=>{document.getElementById('dialog-img').src=button.dataset.image;document.getElementById('dialog-img').alt=button.dataset.caption;document.getElementById('dialog-title').textContent=button.dataset.caption;dialog.showModal()}));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const entry=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(entry)nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})},{rootMargin:'-25% 0px -60% 0px',threshold:[0,.1]}); sections.forEach(s=>observer.observe(s))}
