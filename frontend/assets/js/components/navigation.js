import {refreshIcons} from '../core/dom.js';
export function initNavigation(){
 refreshIcons();
 const menu=document.querySelector('#mobile-menu'),toggle=document.querySelector('.menu-toggle');
 toggle?.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');menu.querySelector('[data-close-menu]').focus();});
 const close=()=>menu.close();menu?.querySelector('[data-close-menu]').addEventListener('click',close);
 menu?.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus();});
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.querySelectorAll('.dropdown-toggle').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';closeDropdowns();if(!expanded){button.setAttribute('aria-expanded','true');document.getElementById(button.getAttribute('aria-controls')).hidden=false;}}));
 function closeDropdowns(){document.querySelectorAll('.dropdown-toggle').forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;});}
 document.addEventListener('click',e=>{if(!e.target.closest('.nav-dropdown'))closeDropdowns();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=document.querySelector('.dropdown-toggle[aria-expanded="true"]');closeDropdowns();active?.focus();}});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.nav-dropdown'))closeDropdowns();});
 addEventListener('resize',()=>{if(innerWidth>1100&&menu?.open)menu.close();});
 document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
}
