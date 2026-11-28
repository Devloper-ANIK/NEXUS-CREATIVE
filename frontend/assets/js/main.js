import {initNavigation} from './components/navigation.js';
import {initSelection} from './core/selection.js';
import {getServices,getProjects} from './api/content.js';
import {initExplorer} from './services/explorer.js';
import {initPortfolio} from './portfolio/gallery.js';
import {initEnquiry} from './enquiry/form.js';
import {initMotion} from './animations/motion.js';
import {toast} from './core/dom.js';
initNavigation();initMotion();
async function boot(){
 try{const services=await getServices();const responses=await Promise.allSettled(services.map(s=>getProjects(s.id)));const projects=responses.flatMap(r=>r.status==='fulfilled'?r.value:[]);initSelection(services);initExplorer(services,projects);initPortfolio(services,projects);initEnquiry(services,projects);if(responses.some(r=>r.status==='rejected'))toast('Some gallery content could not load. Please try again.');}
 catch{toast('Interactive content could not load. Please refresh or contact the studio directly.');}
}
boot();
