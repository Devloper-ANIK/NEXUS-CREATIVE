import {el,toast,refreshIcons,reduceMotion} from './dom.js';
import {Flip} from 'gsap/Flip';
import {gsap} from 'gsap';
gsap.registerPlugin(Flip);
const key='nc-service-selection-v1';
let catalog=[],items=[];
export function normalize(value){if(!Array.isArray(value))return [];return value.slice(0,8).flatMap(item=>{const s=catalog.find(s=>s.id===item?.id);return s?[{id:s.id,subs:[...new Set((Array.isArray(item.subs)?item.subs:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<s.subs.length))]}]:[]}).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i);}
export function getSelection(){return items.map(i=>({id:i.id,subs:[...i.subs]}));}
export function setSelection(value,{notify=true}={}){items=normalize(value);try{items.length?sessionStorage.setItem(key,JSON.stringify(items)):sessionStorage.removeItem(key);}catch{}render();document.dispatchEvent(new CustomEvent('selection-change',{detail:getSelection()}));if(notify)toast('Your service selection has been updated.');}
export function addService(id,subs=[]){setSelection([...items.filter(s=>s.id!==id),{id,subs}]);}
function render(){
 const panel=document.querySelector('.selection-panel'),list=document.querySelector('#selection-items');if(!panel||!list)return;
 const state=Flip.getState([...list.children]);panel.hidden=!items.length;
 document.querySelector('[data-selection-count]').textContent=items.length;
 const nodes=items.map(item=>{const s=catalog.find(s=>s.id===item.id),li=el('li',{'data-flip-id':item.id}),content=el('div');content.append(el('strong',{},s.name));if(item.subs.length)content.append(el('p',{},item.subs.map(i=>s.subs[i]).join(' · ')));content.append(el('a',{href:`/services.html#${s.id}`},'Edit selection'));const remove=el('button',{'aria-label':`Remove ${s.name}`,'data-remove-service':s.id});remove.append(el('i',{'data-lucide':'x'}));li.append(content,remove);return li;});list.replaceChildren(...nodes);refreshIcons();if(!reduceMotion())Flip.from(state,{duration:.3,ease:'power2.out',absoluteOnLeave:true});
}
export function initSelection(services){catalog=services;try{items=normalize(JSON.parse(sessionStorage.getItem(key)||'[]'));}catch{items=[];}render();
 document.querySelector('.selection-toggle')?.addEventListener('click',e=>{const b=e.currentTarget,expanded=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!expanded);document.querySelector('#selection-body').hidden=expanded;});
 document.querySelector('[data-clear-selection]')?.addEventListener('click',()=>setSelection([]));
 document.querySelector('#selection-items')?.addEventListener('click',e=>{const b=e.target.closest('[data-remove-service]');if(b){setSelection(items.filter(s=>s.id!==b.dataset.removeService));if(!items.length)document.querySelector('main h1')?.focus();}});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-add-service]');if(!b)return;const id=b.dataset.addService;const subs=[...document.querySelectorAll(`input[data-sub="${id}"]:checked`)].map(n=>Number(n.value));addService(id,subs);b.textContent='Selection Updated';setTimeout(()=>b.textContent='Select Service',1800);});
 document.addEventListener('selection-change',syncSubservices);syncSubservices();
}
export function syncSubservices(){document.querySelectorAll('[data-sub]').forEach(input=>{input.checked=!!items.find(s=>s.id===input.dataset.sub)?.subs.includes(Number(input.value));});}
