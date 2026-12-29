// Generated: 2026-12-28T13:38:14.401Z | Build: #1
document.querySelectorAll('[data-copyright-year]').forEach(function(n){n.textContent=new Date().getFullYear()});
const nav=document.querySelector('.nav-row');
const menu=document.querySelector('.menu-toggle');
const links=document.querySelector('#site-links');
const smallScreen=window.matchMedia('(max-width: 800px)');
function setMenu(open){links.hidden=smallScreen.matches&&!open;menu.setAttribute('aria-expanded',String(smallScreen.matches&&open));menu.setAttribute('aria-label',smallScreen.matches&&open?'Close navigation':'Open navigation')}
nav.dataset.enhanced='true';
setMenu(false);
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
smallScreen.addEventListener('change',()=>setMenu(false));
links.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{if(!smallScreen.matches)return;setMenu(false);const target=document.querySelector(link.getAttribute('href'));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}}));
nav.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
document.addEventListener('DOMContentLoaded',()=>{if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;entry.target.style.opacity='';entry.target.style.transform='';observer.unobserve(entry.target)}},{threshold:.12});document.querySelectorAll('.fade-in').forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight)return;el.style.opacity='0';el.style.transform='translateY(10px)';observer.observe(el);el.addEventListener('focusin',()=>{el.style.opacity='';el.style.transform='';observer.unobserve(el)},{once:true})})});

const inquiryForm=document.querySelector('#workflow-inquiry');
inquiryForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const submitButton=inquiryForm.querySelector('[type="submit"]');
  if(submitButton.disabled)return;
  const status=inquiryForm.querySelector('[role="status"]');
  const values=new FormData(inquiryForm);
  submitButton.disabled=true;
  status.textContent='Sending your inquiry…';
  try {
    const response=await fetch('/api/project-email',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({projectId:'{{PROJECT_ID}}',formName:'contact',fields:{Name:values.get('Name'),Email:values.get('Email'),Message:values.get('Message')}})
    });
    if(!response.ok)throw new Error('Inquiry submission failed');
    inquiryForm.reset();
    status.textContent='Thank you for telling us about your workflow. We’ll be in touch.';
  } catch {
    status.textContent='Something went wrong. Please try again.';
  } finally {
    submitButton.disabled=false;
  }
});