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
