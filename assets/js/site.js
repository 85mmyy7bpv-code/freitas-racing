(()=> {
 const progress=document.getElementById('scroll-progress');
 const topButton=document.getElementById('back-top');
 let scrollQueued=false;const update=()=>{if(scrollQueued)return;scrollQueued=true;requestAnimationFrame(()=>{scrollQueued=false;const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';if(topButton)topButton.classList.toggle('visible',scrollY>500)})};
 addEventListener('scroll',update,{passive:true});update();
 if(topButton)topButton.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});
 document.querySelectorAll('.section-top,.profile-grid,.timeline,.program,.build-lead,.build-steps,.rs1-feature,.media-gallery,.metrics,.media-kit-panel,.supporter-grid,.fans-panel,.news-grid,.premium-strip,.sponsor-wall,.hq-grid,.hq-statusbar,.proposal-layout,.store-preview').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 const modal=document.getElementById('gallery-lightbox'),large=document.getElementById('lightbox-image'),close=document.getElementById('lightbox-close');
 document.querySelectorAll('.media-gallery img,.rs1-photo img').forEach(img=>{img.addEventListener('click',()=>{large.src=img.src;large.alt=img.alt;modal.classList.add('open');close.focus()})});
 const hide=()=>{modal.classList.remove('open');large.removeAttribute('src')};
 close.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide()});
 addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
})();

(()=> {
 const toggle=document.querySelector('.mobile-menu-toggle');
 const nav=document.getElementById('main-navigation');
 if(toggle&&nav){
  toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('is-open');
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'Close ✕':'Menu ☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
   nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu ☰';
  }));
 }
 const form=document.getElementById('partnership-inquiry');
 if(form)form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const subject='Freitas Racing Partnership Inquiry — '+data.get('business');
  const body=[
   'Business / brand: '+data.get('business'),
   'Contact: '+data.get('contact'),
   'Email: '+data.get('email'),
   'Interest: '+data.get('interest'),
   '',
   'Message:',
   data.get('message'),
   '',
   'Sent through the Freitas Racing website. Parent/guardian involvement is part of partnership decisions.'
  ].join('\n');
  const link='mailto:freitasracing.team@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  document.getElementById('inquiry-status').textContent='Your email app should open with the inquiry ready for review.';
  window.location.href=link;
 });
})();

/* Partner proposal email builder — user reviews before sending */
(()=>{
 const form=document.getElementById("proposal-builder");
 if(!form)return;
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const support=data.getAll("support");
  const lines=[
   "Business / brand: "+data.get("company"),
   "Contact person: "+data.get("contact"),
   "Business email: "+data.get("email"),
   "Areas to discuss: "+(support.length?support.join(", "):"Open to discussing options"),
   "",
   "Additional notes:",
   data.get("notes")||"No additional notes provided.",
   "",
   "Prepared through the Freitas Racing website. This is an initial inquiry only; all potential arrangements are subject to discussion and parent/guardian involvement."
  ];
  const subject="Partnership conversation — "+data.get("company");
  const mailto="mailto:freitasracing.team@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(lines.join("\n"));
  const status=document.getElementById("proposal-status");
  status.textContent="Your email app should open with the proposal outline ready for review. Nothing has been sent.";
  window.location.href=mailto;
 });
})();
