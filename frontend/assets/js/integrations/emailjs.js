import emailjs from '@emailjs/browser';
import {emailConfig} from '../config/emailjs-config.js';
export const emailReady=()=>!!(emailConfig.EMAILJS_PUBLIC_KEY&&emailConfig.EMAILJS_SERVICE_ID&&emailConfig.EMAILJS_COMPANY_TEMPLATE_ID&&(!emailConfig.REQUIRE_CAPTCHA||emailConfig.RECAPTCHA_SITE_KEY));
let inFlight=false,lastAccepted=0,captchaPromise,captchaId;
export async function prepareCaptcha(){
 if(!emailConfig.REQUIRE_CAPTCHA||!emailReady())return;
 if(captchaId!==undefined)return;
 if(!captchaPromise)captchaPromise=new Promise((resolve,reject)=>{if(window.grecaptcha?.render)return resolve();window.ncCaptchaReady=resolve;const script=document.createElement('script');script.src='https://www.google.com/recaptcha/api.js?onload=ncCaptchaReady&render=explicit';script.async=true;script.defer=true;script.onerror=()=>reject(new Error('Verification could not load. Please try again or contact the studio.'));document.head.append(script);});
 await captchaPromise;captchaId=window.grecaptcha.render('captcha-slot',{sitekey:emailConfig.RECAPTCHA_SITE_KEY});
}
export async function sendEnquiry(params){
 if(!emailReady())throw new Error('Email enquiries are not available yet. Please contact the studio on WhatsApp.');
 if(inFlight)throw new Error('Your enquiry is already being sent.');
 if(Date.now()-lastAccepted<60000)throw new Error('Please wait a minute before sending another enquiry.');
 const token=emailConfig.REQUIRE_CAPTCHA?window.grecaptcha?.getResponse(captchaId):'';
 if(emailConfig.REQUIRE_CAPTCHA&&!token)throw new Error('Please complete the verification before sending.');
 inFlight=true;
 try{const response=await emailjs.send(emailConfig.EMAILJS_SERVICE_ID,emailConfig.EMAILJS_COMPANY_TEMPLATE_ID,{...params,'g-recaptcha-response':token},{publicKey:emailConfig.EMAILJS_PUBLIC_KEY,blockHeadless:true,limitRate:{id:'nc-project-enquiry',throttle:60000}});if(response.status!==200)throw new Error('Your enquiry could not be accepted. Please try again.');lastAccepted=Date.now();return response;}
 finally{inFlight=false;if(emailConfig.REQUIRE_CAPTCHA&&window.grecaptcha&&captchaId!==undefined)window.grecaptcha.reset(captchaId);}
}
