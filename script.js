const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});}
const year=document.getElementById('year');
if(year)year.textContent=String(new Date().getFullYear());
const current=location.pathname.split('/').pop()||'index.html';
if(nav)nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page')});
const form=document.getElementById('enquiry');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name');const service=document.getElementById('service');const message=document.getElementById('message');if(!name||!service||!message||!name.value.trim()){name?.focus();return;}const text='Hello AMFA TAX & ADVISORY, my name is '+name.value.trim()+'. I need help with '+service.value+'. '+message.value.trim()+' Please share the required documents and service fee.';const url='https://wa.me/923335232992?text='+encodeURIComponent(text);const status=document.getElementById('enquiry-status');if(status)status.textContent='Opening WhatsApp. Review your message and press Send there.';window.location.assign(url)});
