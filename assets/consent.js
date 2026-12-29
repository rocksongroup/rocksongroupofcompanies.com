(()=>{
'use strict';
const key='rockson-consent-v2';
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
const save=val=>{try{localStorage.setItem(key,val)}catch{}};
const start=()=>{
 if(window.rocksonAnalytics)return;
 window.rocksonAnalytics=true;
 window.dataLayer=window.dataLayer||[];
 const gtag=window.gtag=function(){window.dataLayer.push(arguments)};
 gtag('js',new Date());
 gtag('config','G-NB60ML0180',{page_location:location.origin+location.pathname,allow_google_signals:false,allow_ad_personalization_signals:false});
 const tag=document.createElement('script');
 tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id=G-NB60ML0180';
 document.head.append(tag);
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if(!a)return;
  const t=a.getAttribute('href')||'';
  const type=/^https:\/\/(wa.me|api.whatsapp.com)\//.test(t)?'whatsapp_click':t.startsWith('tel:')?'call_click':t.startsWith('mailto:')?'email_click':null;
  if(type)gtag('event',type,{page_path:location.pathname,transport_type:'beacon'});
 },true);
 // A validated draft was opened, not a lead sent or an order confirmed.
 // Track only allowlisted division and channel, never personal content.
 window.addEventListener('rockson-enquiry-draft',ev=>{
  const d=ev.detail||{};
  if(!['trading','digital','travel','general'].includes(d.division)||!['email','whatsapp'].includes(d.method))return;
  gtag('event','enquiry_draft',{page_path:location.pathname,division:d.division,method:d.method,transport_type:'beacon'});
 });
};
function offer(){
 if(document.querySelector('#rock-cookie'))return;
 const ur=document.documentElement.lang==='ur';
 const bar=document.createElement('div');bar.id="rock-cookie";bar.setAttribute('role','region');
 bar.setAttribute('aria-label','Analytics preferences');
 bar.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#0b2447;color:white;padding:16px;border-radius:14px;box-shadow:0 8px 30px #0003;font:15px/1.6 system-ui;max-width:640px;margin:auto';
 if(ur)bar.dir='rtl';
 const message=ur?'کیا ہم گوگل اینالیٹکس کے ذریعے ویب سائٹ کے استعمال کو سمجھنے کے لیے کوکیز استعمال کر سکتے ہیں؟':'May we use Google Analytics cookies to understand visits and improve the website?';
 bar.textContent=message+' ';
 const a=document.createElement('a');a.href="legal.html#privacy";a.textContent=ur?'رازداری':'Privacy';a.style.cssText="text-decoration:underline;color:#ace4ff";bar.append(a,document.createElement('br'));
 for(const [label,val] of [[ur?'اجازت دیں':'Allow analytics','analytics'],[ur?'اجازت نہیں':'Decline','essential']]){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='border:0;border-radius:8px;padding:9px 15px;margin:9px 9px 0 0;background:#eef6ff;color:#0b2447;cursor:pointer;font:600 14px/1.4 system-ui';
  b.onclick=()=>{save(val);bar.remove();if(val==='analytics')start();else if(window.rocksonAnalytics){window['ga-disable-G-NB60ML0180']=true;if(read()==='essential')location.reload()}};
  bar.append(b);
 }
 document.body.append(bar);
}
if(read()==='analytics')start();
else if(read()!=='essential')offer();
document.querySelector('[data-analytics-settings]')?.addEventListener('click',offer);
})();
