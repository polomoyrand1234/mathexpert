
function check(btn, ok){
  const box = btn.closest('.qcm');
  box.querySelectorAll('button').forEach(b=>b.disabled=true);
  btn.classList.add(ok?'good':'bad');
  const res = box.querySelector('.qcm-result');
  if(res){res.textContent = ok ? 'Bonne réponse.' : 'À revoir : lis la correction juste au-dessus dans la fiche.';}
}
function initSearch(){
 const search=document.querySelector('#search');
 if(search){search.addEventListener('input',e=>{const q=e.target.value.toLowerCase().trim();document.querySelectorAll('.chapter').forEach(ch=>{ch.style.display=ch.textContent.toLowerCase().includes(q)?'block':'none';});});}
}
function initProgress(){
 const bar=document.querySelector('.progress-bar'); if(!bar) return;
 const onScroll=()=>{const h=document.documentElement; const pct=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100; bar.style.width=Math.max(0,Math.min(100,pct))+'%';};
 document.addEventListener('scroll',onScroll,{passive:true}); onScroll();
}
function initToc(){
 const toc=document.querySelector('.side-toc .toc-list'); if(!toc) return;
 const chapters=[...document.querySelectorAll('.chapter')];
 toc.innerHTML=chapters.map(ch=>`<a href="#${ch.id}">${ch.querySelector('h2')?.textContent||'Chapitre'}</a>`).join('');
 const links=[...toc.querySelectorAll('a')];
 const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}})},{rootMargin:'-25% 0px -65% 0px'});
 chapters.forEach(ch=>obs.observe(ch));
}
function initTools(){
 document.querySelectorAll('[data-open-all]').forEach(b=>b.addEventListener('click',()=>document.querySelectorAll('details.chapter').forEach(d=>d.open=true)));
 document.querySelectorAll('[data-close-all]').forEach(b=>b.addEventListener('click',()=>document.querySelectorAll('details.chapter').forEach(d=>d.open=false)));
 document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
 document.querySelectorAll('.flashcard').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('flipped')));
 document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{const ans=b.parentElement.querySelector('.hidden-answer'); if(ans) ans.classList.toggle('open');}));
 const saved=JSON.parse(localStorage.getItem('maths-expertes-checks')||'{}');
 document.querySelectorAll('[data-check]').forEach(cb=>{cb.checked=!!saved[cb.dataset.check]; cb.addEventListener('change',()=>{saved[cb.dataset.check]=cb.checked; localStorage.setItem('maths-expertes-checks',JSON.stringify(saved));});});
}
document.addEventListener('DOMContentLoaded',()=>{initSearch();initProgress();initToc();initTools();});
