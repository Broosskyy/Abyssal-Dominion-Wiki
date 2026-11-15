(()=>{
'use strict';
const base=new URL('./',document.currentScript?.src||location.href);
const searchUrl=new URL('suche.html',base).href;
const main=document.querySelector('main');
if(main&&!main.id)main.id='hauptinhalt';
if(main&&!document.querySelector('.skip-link')){
 const skip=document.createElement('a');skip.className='skip-link';skip.href='#hauptinhalt';skip.textContent='Zum Inhalt springen';document.body.prepend(skip);
}
const nav=document.querySelector('header nav');
if(nav&&!nav.querySelector('.global-search-link')){
 const a=document.createElement('a');a.className='global-search-link';a.href=searchUrl;a.textContent='⌕ Gesamtsuche';a.title='Alle 16 Systeme, Dokumente, Tabellen und Grafiken durchsuchen';nav.append(a);
} else if(!nav&&document.querySelector('header')&&!document.querySelector('.global-search-link')){
 const a=document.createElement('a');a.className='global-search-link';a.href=searchUrl;a.textContent='⌕ Gesamtsuche';document.querySelector('header').append(a);
}
// Deutlich sichtbare Anker-Links auf jede einzelne Originalpassage; Text bleibt unverändert.
for(const section of document.querySelectorAll('.sourcesect[id]')){
 const heading=section.querySelector('h3');if(!heading||heading.querySelector('.anchor-link'))continue;
 const a=document.createElement('a');a.className='anchor-link';a.href='#'+encodeURIComponent(section.id);a.setAttribute('aria-label','Direktlink zu diesem Abschnitt');a.title='Direktlink kopieren / öffnen';a.textContent=' §';heading.append(a);
}
// Die eingebundenen Tabellen bleiben vollständig und scrollen auf kleinen Bildschirmen.
for(const holder of document.querySelectorAll('.tablewrap')){
 holder.setAttribute('role','region');holder.tabIndex=0;
 if(!holder.getAttribute('aria-label'))holder.setAttribute('aria-label','Tabelle – horizontal scrollen für weitere Spalten');
 const th=holder.querySelectorAll('tr:first-child > th').length;
 if(th>=5)holder.classList.add('wide-table');
}
for(const img of document.querySelectorAll('img')){
 if(!img.loading)img.loading='lazy';img.decoding='async';
}
// Inhaltsverzeichnis auf kleinen Displays einklappbar, ohne Inhaltskapitel zu entfernen.
const toc=document.querySelector('.toc');
if(toc&&toc.parentNode){
 const toggle=document.createElement('button');toggle.type='button';toggle.className='toc-toggle';toggle.textContent='☰ Inhaltsverzeichnis zeigen';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','concepttoc');toc.id='concepttoc';toc.parentNode.insertBefore(toggle,toc);
 let open=window.matchMedia('(min-width: 801px)').matches;
 const render=()=>{toc.hidden=!open;toggle.textContent=open?'☰ Inhaltsverzeichnis ausblenden':'☰ Inhaltsverzeichnis zeigen';toggle.setAttribute('aria-expanded',String(open))};
 render();toggle.addEventListener('click',()=>{open=!open;render()});
 toc.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&window.matchMedia('(max-width: 800px)').matches){open=false;render();}});
 const input=document.querySelector('#search');
 if(input)input.addEventListener('input',()=>{
  for(const a of toc.querySelectorAll('a[href^="#"]')){
   const target=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
   a.hidden=!!target&&target.hidden;
  }
 });
}
const top=document.createElement('button');top.type='button';top.className='to-top';top.textContent='↑';top.title='Zurück nach oben';top.setAttribute('aria-label','Zurück nach oben');top.hidden=true;document.body.append(top);
const show=()=>{top.hidden=window.scrollY<550};addEventListener('scroll',show,{passive:true});top.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));show();
addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&!document.activeElement?.isContentEditable){e.preventDefault();location.assign(searchUrl)}
});
})();