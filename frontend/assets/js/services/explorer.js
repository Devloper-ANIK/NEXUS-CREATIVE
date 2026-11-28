import {gsap} from 'gsap';
import {refreshIcons,reduceMotion,toast} from '../core/dom.js';
import {syncSubservices} from '../core/selection.js';
import {revealWithin} from '../animations/motion.js';
import {renderGallery} from '../portfolio/gallery.js';
let controller;
export function initExplorer(services,projects){
 const stage=document.querySelector('#service-stage');if(!stage)return;
 let active=stage.dataset.activeService;
 const isExplorer=stage.dataset.dedicated!=='true';
 const status=document.createElement('p');status.className='sr-only';status.setAttribute('role','status');status.setAttribute('aria-live','polite');stage.before(status);
 const setTabs=id=>document.querySelectorAll('[data-service-tab]').forEach(tab=>{if(tab.dataset.serviceTab===id){tab.setAttribute('aria-current','true');if(isExplorer)tab.scrollIntoView({inline:'nearest',block:'nearest',behavior:reduceMotion()?'auto':'smooth'});}else tab.removeAttribute('aria-current');});
 async function activate(id){if(!services.some(s=>s.id===id))id='graphic-design';controller?.abort();setTabs(id);if(id===active){stage.removeAttribute('aria-busy');return;}
  controller=new AbortController();stage.setAttribute('aria-busy','true');
  try{const response=await fetch(`/services/${id}.html`,{signal:controller.signal});if(!response.ok)throw new Error();const html=await response.text();const fragment=new DOMParser().parseFromString(html,'text/html').querySelector('#service-stage');if(!fragment)throw new Error();stage.replaceChildren(...[...fragment.childNodes].map(n=>document.importNode(n,true)));active=id;stage.dataset.activeService=id;stage.removeAttribute('aria-busy');refreshIcons();syncSubservices();revealWithin(stage);if(!reduceMotion())gsap.from(stage.querySelector('.service-stage-header'),{opacity:0,y:14,duration:.4});document.title=`${services.find(s=>s.id===id).name} — Services | NEXUS CREATIVE`;status.textContent=`Showing ${services.find(s=>s.id===id).name}.`;}
  catch(e){if(e.name==='AbortError')return;stage.removeAttribute('aria-busy');setTabs(active);toast('This service could not load. Please try again.');}
 }
 if(isExplorer){document.querySelector('.service-tabs')?.addEventListener('click',e=>{const tab=e.target.closest('[data-service-tab]');if(!tab)return;e.preventDefault();const id=tab.dataset.serviceTab;if(location.hash!==`#${id}`)history.pushState(null,'',`#${id}`);activate(id);});addEventListener('popstate',()=>activate(location.hash.slice(1)||'graphic-design'));addEventListener('hashchange',()=>activate(location.hash.slice(1)||'graphic-design'));if(location.hash)activate(location.hash.slice(1));}
 stage.addEventListener('click',e=>{const button=e.target.closest('[data-sub-filter]');if(!button)return;stage.querySelectorAll('[data-sub-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button));const filter=button.dataset.subFilter;const filtered=projects.filter(p=>p.service===active&&(filter==='all'||p.subcategory===filter));renderGallery(stage.querySelector('[data-service-gallery]'),filtered);});
 syncSubservices();
}
