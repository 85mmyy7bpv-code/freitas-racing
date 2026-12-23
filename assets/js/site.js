(() => {
 "use strict";
 const progress=document.getElementById("scroll-progress");
 const topButton=document.getElementById("back-top");
 let scrollQueued=false;
 const update=()=>{
  if(scrollQueued)return;
  scrollQueued=true;
  requestAnimationFrame(()=>{
   scrollQueued=false;
   const max=document.documentElement.scrollHeight-window.innerHeight;
   if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
   if(topButton)topButton.classList.toggle("visible",window.scrollY>500);
  });
 };
 window.addEventListener("scroll",update,{passive:true});
 update();
 if(topButton)topButton.addEventListener("click",()=>window.scrollTo({
  top:0,
  behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"
 }));
 const revealItems=document.querySelectorAll(".section-top,.profile-grid,.timeline,.program,.build-lead,.build-steps,.rs1-feature,.media-gallery,.metrics,.media-kit-panel,.supporter-grid,.fans-panel,.news-grid,.premium-strip,.sponsor-wall,.hq-grid,.hq-statusbar,.proposal-layout,.store-preview");
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
  }),{threshold:.08});
  revealItems.forEach(el=>{el.classList.add("reveal");observer.observe(el);});
 }else{
  revealItems.forEach(el=>el.classList.add("is-visible"));
 }
 const modal=document.getElementById("gallery-lightbox");
 const large=document.getElementById("lightbox-image");
 const close=document.getElementById("lightbox-close");
 const galleryImages=document.querySelectorAll(".media-gallery img,.rs1-photo img");
 if(modal&&large&&close){
  let opener=null;
  const show=(img)=>{
   opener=img;
   large.src=img.currentSrc||img.src;
   large.alt=img.alt||"Expanded Freitas Racing photograph";
   modal.classList.add("open");
   close.focus();
  };
  const hide=()=>{
   modal.classList.remove("open");
   large.removeAttribute("src");
   if(opener)opener.focus();
   opener=null;
  };
  galleryImages.forEach(img=>{
   img.addEventListener("click",()=>show(img));
   img.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){event.preventDefault();show(img);}
   });
  });
  close.addEventListener("click",hide);
  modal.addEventListener("click",event=>{if(event.target===modal)hide();});
  window.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal.classList.contains("open"))hide();});
 }
 const toggle=document.querySelector(".mobile-menu-toggle");
 const nav=document.getElementById("main-navigation");
 if(toggle&&nav){
  toggle.addEventListener("click",()=>{
   const open=nav.classList.toggle("is-open");
   toggle.setAttribute("aria-expanded",String(open));
   toggle.textContent=open?"Close ✕":"Menu ☰";
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
   nav.classList.remove("is-open");
   toggle.setAttribute("aria-expanded","false");
   toggle.textContent="Menu ☰";
  }));
 }
 const proposalForm=document.getElementById("proposal-builder");
 if(proposalForm)proposalForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!proposalForm.reportValidity())return;
  const data=new FormData(proposalForm);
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
  const status=document.getElementById("proposal-status");
  if(status)status.textContent="Your email app should open with the proposal outline ready for review. Nothing has been sent.";
  window.location.href="mailto:freitasracing.team@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(lines.join("\n"));
 });

 // Freitas Racing film: let the browser handle its native media controls.
 // A direct MP4 link is available in the page as a fallback.
 const teamVideo=document.getElementById("freitas-team-video");
 const filmError=document.getElementById("freitas-film-error");
 if(teamVideo){
  teamVideo.addEventListener("error",()=>{
   if(filmError)filmError.hidden=false;
  });
 }
})();

/* Freitas Racing music dock: track switching + hide/show */
(() => {
  const initMusicDock = () => {
    const dock = document.getElementById("floating-youtube-playlist");
    const toggle = document.getElementById("youtube-player-toggle");
    const list = document.getElementById("youtube-track-list");
    const player = document.getElementById("youtube-music-player");
    const tracks = document.querySelectorAll(".youtube-track-button");
    if (!dock || !toggle || !list || !player || toggle.dataset.ready === "true") return;
    toggle.dataset.ready = "true";
    const setHidden = (hidden) => {
      dock.classList.toggle("is-collapsed", hidden);
      toggle.textContent = hidden ? "SHOW MUSIC" : "HIDE MUSIC";
      toggle.setAttribute("aria-expanded", String(!hidden));
      list.setAttribute("aria-hidden", String(hidden));
    };
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      setHidden(!dock.classList.contains("is-collapsed"));
    });
    tracks.forEach((button) => {
      button.addEventListener("click", () => {
        const videoId = button.dataset.video;
        const title = button.dataset.title || "Freitas Racing music";
        if (!videoId) return;
        player.title = title;
        player.src = "https://www.youtube.com/embed/" + encodeURIComponent(videoId) +
          "?playsinline=1&rel=0&origin=" + encodeURIComponent(window.location.origin);
        tracks.forEach((track) => track.classList.toggle("is-active", track === button));
      });
    });
    setHidden(false);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMusicDock, { once: true });
  } else {
    initMusicDock();
  }
})();