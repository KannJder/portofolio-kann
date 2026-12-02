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