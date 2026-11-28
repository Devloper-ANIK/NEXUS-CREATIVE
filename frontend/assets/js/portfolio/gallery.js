import {el,safeUrl,refreshIcons,closeDialog,reduceMotion,toast} from '../core/dom.js';
import {Flip} from 'gsap/Flip';
import {gsap} from 'gsap';
import {revealWithin} from '../animations/motion.js';
gsap.registerPlugin(Flip);
let allProjects=[];
export function renderGallery(container,projects){
 if(!container)return;const state=Flip.getState([...container.querySelectorAll('.project-card')]);
 if(!projects.length){const box=el('div',{class:'empty-gallery compact'}),mark=el('div',{class:'empty-mark','aria-hidden':'true'});mark.append(el('i',{'data-lucide':'image'}));const copy=el('div');copy.append(el('span',{class:'eyebrow'},'A considered collection'),el('h3',{},'Our work, in focus.'),el('p',{},'No project images are published in this category yet. Contact the studio to discuss relevant work.'),el('a',{class:'text-link',href:'/contact.html'},'Talk to the studio'));box.append(mark,copy);container.replaceChildren(box);refreshIcons();return;}
 const grid=el('div',{class:'project-grid'});
 projects.forEach(p=>{const imgUrl=safeUrl(p.thumbnail,true);if(!imgUrl)return;const card=el('article',{class:'project-card','data-flip-id':p.id}),button=el('button',{'data-project':p.id,'aria-label':`Preview ${p.title}`}),image=el('img',{src:imgUrl,alt:p.alt||p.title,loading:'lazy',width:'800',height:'640'});button.append(image,el('span',{},'View project'));const h=el('h3');h.append(el('a',{href:`/projects/${encodeURIComponent(p.id)}.html`},p.title));card.append(button,el('p',{class:'eyebrow'},`${p.subcategory} · ${p.type}`),h,el('p',{},p.description));grid.append(card);});container.replaceChildren(grid);if(!reduceMotion())Flip.from(state,{duration:.4,ease:'power2.out',absoluteOnLeave:true});revealWithin(container);
}
export function initPortfolio(services,projects){
 allProjects=projects;const filters=document.querySelector('.portfolio-filters'),container=document.querySelector('[data-portfolio-gallery]');
 const filter=(id)=>{if(id!=='all'&&!services.some(s=>s.id===id))id='all';const list=id==='all'?projects:projects.filter(p=>p.service===id);document.querySelectorAll('[data-portfolio-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.portfolioFilter===id));if(container){renderGallery(container,list);document.querySelector('[data-gallery-count]').textContent=`${list.length} published project${list.length===1?'':'s'}`;}};
 if(filters){filters.addEventListener('click',e=>{const b=e.target.closest('[data-portfolio-filter]');if(!b)return;const id=b.dataset.portfolioFilter;history.pushState(null,'',`#${id}`);filter(id);});addEventListener('popstate',()=>filter(location.hash.slice(1)||'all'));filter(location.hash.slice(1)||'all');}
 initViewer();
}
function initViewer(){
 const dialog=document.querySelector('#project-viewer');if(!dialog)return;let project,index=0,opener;
 const image=dialog.querySelector('#viewer-image'),wrap=dialog.querySelector('.viewer-image-wrap');
 function show(){const raw=project.images[index];const item=typeof raw==='string'?{src:raw,alt:project.alt}:raw;const url=safeUrl(item?.src,true);if(!url)return;image.src=url;image.alt=item.alt||project.title;wrap.classList.remove('zoomed');dialog.querySelector('[data-viewer-zoom]').setAttribute('aria-pressed','false');dialog.querySelector('#viewer-position').textContent=`${index+1} / ${project.images.length}`;dialog.querySelectorAll('[data-viewer-prev],[data-viewer-next]').forEach(b=>b.hidden=project.images.length<2);}
 const next=(delta)=>{index=(index+delta+project.images.length)%project.images.length;show();};
 document.addEventListener('click',e=>{const button=e.target.closest('[data-project]');if(!button)return;project=allProjects.find(p=>p.id===button.dataset.project);if(!project?.images?.length)return;opener=button;index=0;dialog.querySelector('#viewer-title').textContent=project.title;dialog.querySelector('#viewer-description').textContent=project.description;dialog.querySelector('#viewer-category').textContent=project.subcategory;dialog.querySelector('#viewer-enquire').href=`/enquiry.html?service=${encodeURIComponent(project.service)}&project=${encodeURIComponent(project.id)}`;show();dialog.showModal();dialog.querySelector('[data-viewer-close]').focus();});
 dialog.querySelector('[data-viewer-close]').addEventListener('click',()=>closeDialog(dialog));dialog.addEventListener('close',()=>{if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});opener?.focus();});
 dialog.querySelector('[data-viewer-prev]').addEventListener('click',()=>next(-1));dialog.querySelector('[data-viewer-next]').addEventListener('click',()=>next(1));
 dialog.querySelector('[data-viewer-zoom]').addEventListener('click',e=>{const zoom=wrap.classList.toggle('zoomed');e.currentTarget.setAttribute('aria-pressed',zoom);});
 dialog.querySelector('[data-viewer-fullscreen]').hidden=!dialog.requestFullscreen;
 dialog.querySelector('[data-viewer-fullscreen]').addEventListener('click',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await dialog.requestFullscreen();}catch{toast('Fullscreen is not available in this browser.');}});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next(1);}if(e.key==='ArrowLeft'){e.preventDefault();next(-1);}});
 let startX=0,startY=0;image.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY;},{passive:true});image.addEventListener('touchend',e=>{if(wrap.classList.contains('zoomed'))return;const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)next(dx<0?1:-1);},{passive:true});
}
