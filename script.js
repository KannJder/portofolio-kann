const nav=document.querySelector('.nav');
const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
const tabs=[...document.querySelectorAll('.tab')];
const panels=[...document.querySelectorAll('.tab-panel')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{const target=tab.dataset.tab;tabs.forEach(item=>{const active=item===tab;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});panels.forEach(panel=>{const active=panel.id==='panel-'+target;panel.hidden=!active;panel.classList.toggle('active',active);});}));
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav a')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}),{rootMargin:'-40% 0px -50%'});sections.forEach(section=>observer.observe(section));}
document.querySelector('#contact-form')?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const subject=encodeURIComponent('Portfolio inquiry from '+data.get('name'));const body=encodeURIComponent('Nama: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\nPesan:\n'+data.get('message'));window.location.href='mailto:arkansyahlevi4@gmail.com?subject='+subject+'&body='+body;});

// Scroll progress and a lightweight desktop cursor accent.
const progress=document.createElement('div');
progress.className='scroll-progress';
progress.setAttribute('aria-hidden','true');
progress.innerHTML='<span></span>';
document.body.append(progress);
const progressFill=progress.querySelector('span');
let progressTick=false;
const updateProgress=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progressFill.style.transform='scaleX('+ (max>0?window.scrollY/max:0) +')';
  progressTick=false;
};
window.addEventListener('scroll',()=>{if(!progressTick){window.requestAnimationFrame(updateProgress);progressTick=true;}},{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();

if(window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const cursor=document.createElement('div');
  cursor.className='cursor-ring';
  cursor.setAttribute('aria-hidden','true');
  document.body.append(cursor);
  window.addEventListener('pointermove',event=>{
    cursor.style.left=event.clientX+'px';
    cursor.style.top=event.clientY+'px';
    cursor.classList.add('is-visible');
  },{passive:true});
  document.addEventListener('pointerover',event=>{
    cursor.classList.toggle('is-active',!!event.target.closest('a,button,.work-card'));
  });
  document.addEventListener('pointerout',event=>{
    if(!event.relatedTarget)cursor.classList.remove('is-visible','is-active');
  });
}
