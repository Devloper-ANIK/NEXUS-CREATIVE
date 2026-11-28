import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import Lenis from 'lenis';
import {reduceMotion} from '../core/dom.js';
gsap.registerPlugin(ScrollTrigger,SplitText);
let lenis;
export function revealWithin(root=document){
 if(reduceMotion())return;
 root.querySelectorAll('.reveal:not([data-animated])').forEach(node=>{node.dataset.animated='true';gsap.from(node,{y:24,opacity:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:node,start:'top 94%',once:true}});});
 ScrollTrigger.refresh();
}
export async function initMotion(){
 const progress=document.querySelector('.scroll-progress');
 const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?scrollY/max*100:0}%`;document.querySelector('.site-header').classList.toggle('compact',scrollY>20);};addEventListener('scroll',onScroll,{passive:true});onScroll();
 if(reduceMotion())return;
 if(matchMedia('(pointer:fine)').matches){lenis=new Lenis({autoRaf:true,duration:.9,smoothWheel:true,anchors:true});lenis.on('scroll',ScrollTrigger.update);}
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(()=>{document.querySelector('dialog[open]')?lenis?.stop():lenis?.start();}).observe(dialog,{attributes:true,attributeFilter:['open']}));
 gsap.from('.hero-in',{opacity:0,y:24,stagger:.13,duration:.9,ease:'power3.out',clearProps:'transform'});
 revealWithin();
 const art=document.querySelector('.hero-art');
 if(art&&matchMedia('(pointer:fine)').matches){art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();gsap.to('.art-frame',{rotateY:(e.clientX-r.left-r.width/2)/55,rotateX:-(e.clientY-r.top-r.height/2)/65,duration:.8,ease:'power2.out'});});art.addEventListener('pointerleave',()=>gsap.to('.art-frame',{rotateX:0,rotateY:0,duration:.8}));gsap.to('.art-disc',{y:35,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});}
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.hero .button').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.08,y:(e.clientY-r.top-r.height/2)*.12,duration:.3});});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.4}));});}
 try{await document.fonts.ready;const headline=document.querySelector('.hero h1');if(headline)SplitText.create(headline,{type:'lines',mask:'lines',autoSplit:true,onSplit(self){return gsap.from(self.lines,{yPercent:100,stagger:.1,duration:.9,ease:'power3.out',clearProps:'all'});}});}catch{}
}
