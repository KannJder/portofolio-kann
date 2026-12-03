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


// Interactive terminal: harmless portfolio navigation shortcuts.
const terminalForm=document.querySelector('#terminal-form');
const terminalInput=document.querySelector('#terminal-input');
const terminalOutput=document.querySelector('#terminal-output');
const terminalClear=document.querySelector('#terminal-clear');
const terminalCommands={
  help:'Perintah: help, about, projects, skills, contact, clear.',
  about:'Saya Arkan Syahlevi, kreator yang tertarik pada teknologi dan pengembangan web.',
  projects:'Project: Personal Portfolio dan DarkHollow. Buka bagian Portfolio untuk melihat detail.',
  skills:'Fokus: HTML, CSS, JavaScript, Responsive Design, serta Git & GitHub.',
  contact:'Kamu bisa menghubungi saya melalui WhatsApp, Instagram, atau TikTok di bagian Contact.'
};
terminalForm?.addEventListener('submit',event=>{
  event.preventDefault();
  const command=terminalInput.value.trim().toLowerCase();
  if(!command)return;
  const line=document.createElement('p');line.innerHTML='<span style="color:#8fb2ff">visitor@arkan:~$</span> '+command.replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
  terminalOutput.append(line);
  if(command==='clear'){terminalOutput.innerHTML='';}
  else{const response=document.createElement('p');response.textContent=terminalCommands[command]||'Perintah tidak ditemukan. Ketik help untuk bantuan.';terminalOutput.append(response);}
  terminalInput.value='';terminalOutput.scrollTop=terminalOutput.scrollHeight;
});
terminalClear?.addEventListener('click',()=>{terminalOutput.innerHTML='';terminalInput.focus();});

// Project cards open a compact detail dialog; external project links remain clickable.
const projectModal=document.querySelector('#project-modal');
const closeProjectModal=()=>{projectModal?.classList.remove('is-open');projectModal?.setAttribute('aria-hidden','true');};
document.querySelectorAll('.work-card').forEach((card,index)=>{
  card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Lihat detail '+(index===0?'Personal Portfolio':'DarkHollow'));
  const open=()=>{
    const title=card.querySelector('h3')?.textContent||'Project';
    const description=card.querySelector('.work-details p')?.textContent||'';
    const link=card.querySelector('a.project-open')?.href||location.href;
    document.querySelector('#project-modal-title').textContent=title;
    document.querySelector('#project-modal-description').textContent=description;
    document.querySelector('#project-modal-category').textContent=card.querySelector('.category')?.textContent||'PROJECT DETAILS';
    const action=document.querySelector('#project-modal-link');action.href=link;action.style.display=card.querySelector('a.project-open')?'inline-flex':'none';
    projectModal.classList.add('is-open');projectModal.setAttribute('aria-hidden','false');
    projectModal.querySelector('.modal-close').focus();
  };
  card.addEventListener('click',event=>{if(event.target.closest('a'))return;open();});
  card.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target===card){event.preventDefault();open();}});
});
projectModal?.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',closeProjectModal));

// Command palette: Ctrl/Command + K, filter, then jump to a section.
const palette=document.querySelector('#command-palette');
const paletteInput=document.querySelector('#palette-input');
const paletteResults=document.querySelector('#palette-results');
const closePalette=()=>{palette?.classList.remove('is-open');palette?.setAttribute('aria-hidden','true');};
const openPalette=()=>{palette?.classList.add('is-open');palette?.setAttribute('aria-hidden','false');paletteInput.value='';paletteResults.querySelectorAll('button').forEach(button=>button.hidden=false);paletteInput.focus();};
document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();openPalette();}
  if(event.key==='Escape'){closePalette();closeProjectModal();}
});
paletteInput?.addEventListener('input',()=>{
  const query=paletteInput.value.toLowerCase().trim();
  paletteResults.querySelectorAll('button').forEach(button=>button.hidden=!button.textContent.toLowerCase().includes(query));
});
paletteResults?.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>{document.querySelector(button.dataset.go)?.scrollIntoView({behavior:'smooth'});closePalette();}));
palette?.querySelectorAll('[data-palette-close]').forEach(el=>el.addEventListener('click',closePalette));


// Local WIB clock (updates on this device only).
const localClock=document.querySelector('#local-clock');
const updateLocalClock=()=>{
  if(!localClock)return;
  const now=new Date();
  const time=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
  localClock.textContent='WIB '+time;
};
updateLocalClock();
window.setInterval(updateLocalClock,1000);

// A private, per-browser visit count; it is not a global visitor statistic.
const visitCounter=document.querySelector('#visit-counter');
if(visitCounter){
  try{
    const key='arkan_portfolio_local_visits';
    const count=(Number(localStorage.getItem(key))||0)+1;
    localStorage.setItem(key,String(count));
    visitCounter.textContent='VISIT #'+count+' · THIS DEVICE';
  }catch(error){
    visitCounter.textContent='VISIT COUNTER UNAVAILABLE';
  }
}

// Back-to-top helper.
const backToTop=document.querySelector('#back-to-top');
const updateBackToTop=()=>backToTop?.classList.toggle('is-visible',window.scrollY>420);
window.addEventListener('scroll',updateBackToTop,{passive:true});
updateBackToTop();
backToTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// A small, accessible keyboard shortcut guide.
const shortcutDialog=document.querySelector('#shortcut-dialog');
document.querySelector('#shortcut-help-open')?.addEventListener('click',()=>shortcutDialog?.showModal());
document.querySelector('#shortcut-help-close')?.addEventListener('click',()=>shortcutDialog?.close());
shortcutDialog?.addEventListener('click',event=>{
  if(event.target===shortcutDialog)shortcutDialog.close();
});


// Weather widget: city search via Open-Meteo (no API key required).
const weatherForm=document.querySelector('#weather-form');
const weatherCity=document.querySelector('#weather-city');
const weatherResult=document.querySelector('#weather-result');
const weatherPlace=document.querySelector('#weather-place');
const weatherSymbol=document.querySelector('#weather-symbol');
const weatherDescriptions={0:['Cerah','☀'],1:['Cerah berawan','🌤'],2:['Berawan sebagian','⛅'],3:['Berawan','☁'],45:['Berkabut','≋'],48:['Kabut tebal','≋'],51:['Gerimis ringan','☂'],53:['Gerimis','☂'],55:['Gerimis lebat','☂'],61:['Hujan ringan','☂'],63:['Hujan','☂'],65:['Hujan lebat','☂'],71:['Salju ringan','❄'],73:['Salju','❄'],75:['Salju lebat','❄'],80:['Hujan lokal','☂'],81:['Hujan','☂'],82:['Hujan lebat','☂'],95:['Badai petir','ϟ']};
async function loadWeather(city){
  if(!weatherResult||!weatherPlace)return;
  weatherResult.innerHTML='<strong>--°</strong><span>Mencari cuaca...</span>';
  weatherPlace.textContent='MENGAMBIL DATA LIVE...';
  try{
    const geoResponse=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(city)+'&count=1&language=id&format=json');
    if(!geoResponse.ok)throw new Error('Geocoding unavailable');
    const geo=await geoResponse.json();
    const place=geo.results?.[0];
    if(!place)throw new Error('Kota tidak ditemukan');
    const weatherResponse=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+place.latitude+'&longitude='+place.longitude+'&current=temperature_2m,weather_code&timezone=auto');
    if(!weatherResponse.ok)throw new Error('Weather unavailable');
    const data=await weatherResponse.json();
    const code=data.current.weather_code;
    const description=weatherDescriptions[code]||['Kondisi terkini','◌'];
    weatherResult.innerHTML='<strong>'+Math.round(data.current.temperature_2m)+'°C</strong><span>'+description[0]+'</span>';
    weatherSymbol.textContent=description[1];
    weatherPlace.textContent=place.name+(place.admin1?', '+place.admin1:'')+' · LIVE';
  }catch(error){
    weatherResult.innerHTML='<strong>—</strong><span>'+error.message+'</span>';
    weatherPlace.textContent='COBA NAMA KOTA LAIN';
  }
}
weatherForm?.addEventListener('submit',event=>{event.preventDefault();const city=weatherCity.value.trim();if(city)loadWeather(city);});
if(weatherCity)loadWeather(weatherCity.value);

// Digital business card email copy.
document.querySelector('#copy-contact')?.addEventListener('click',async()=>{
  const feedback=document.querySelector('#copy-feedback');
  try{await navigator.clipboard.writeText('arkansyahlevi4@gmail.com');feedback.textContent='EMAIL COPIED';}
  catch(error){feedback.textContent='Email: arkansyahlevi4@gmail.com';}
});


// Drag the ID card (including its lanyard) on touchscreens and desktop.
(()=>{
  const card=document.querySelector('.hanging-photo');
  if(!card)return;
  let active=false,startX=0,startY=0,baseX=0,baseY=0,x=0,y=0;
  card.style.setProperty('--drag-x','0px');
  card.style.setProperty('--drag-y','0px');
  card.setAttribute('role','img');
  card.setAttribute('aria-label','Kartu identitas Arkan. Geser untuk memindahkan kartu.');
  card.addEventListener('pointerdown',event=>{
    if(event.button!==undefined&&event.button!==0)return;
    active=true;startX=event.clientX;startY=event.clientY;baseX=x;baseY=y;
    card.classList.add('is-dragging');
    card.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });
  card.addEventListener('pointermove',event=>{
    if(!active)return;
    x=Math.max(-150,Math.min(150,baseX+event.clientX-startX));
    y=Math.max(-110,Math.min(180,baseY+event.clientY-startY));
    card.style.setProperty('--drag-x',x+'px');
    card.style.setProperty('--drag-y',y+'px');
  });
  const stop=event=>{
    if(!active)return;
    active=false;card.classList.remove('is-dragging');
    if(event.pointerId!==undefined&&card.hasPointerCapture?.(event.pointerId))card.releasePointerCapture(event.pointerId);
  };
  card.addEventListener('pointerup',stop);
  card.addEventListener('pointercancel',stop);
})();
