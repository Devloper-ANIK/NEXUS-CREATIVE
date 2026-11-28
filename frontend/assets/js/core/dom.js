import {createIcons, Menu, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, PenTool, Clapperboard, Sparkles, Layers, Box, Armchair, Monitor, ChartNoAxesCombined, Check, Image, Maximize, ZoomIn, Plus} from 'lucide';
const icons={Menu,X,ChevronDown,ChevronUp,ChevronLeft,ChevronRight,PenTool,Clapperboard,Sparkles,Layers,Box,Armchair,Monitor,ChartNoAxesCombined,Check,Image,Maximize,ZoomIn,Plus};
export function refreshIcons(){createIcons({icons,attrs:{'aria-hidden':'true'}});}
export function el(tag, attrs={}, text=''){
  const node=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){if(v!==undefined&&v!==null)node.setAttribute(k,String(v));}
  if(text)node.textContent=text;
  return node;
}
export function safeUrl(value,local=false){
  try{const url=new URL(value,location.origin);if(!['https:','http:'].includes(url.protocol))return null;if(local&&url.origin!==location.origin)return null;return url.href;}catch{return null;}
}
let toastTimer;
export function toast(message){const box=document.querySelector('#toast');if(!box)return;box.textContent=message;box.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('visible'),3500);}
export const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function closeDialog(dialog){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});dialog.close();}
