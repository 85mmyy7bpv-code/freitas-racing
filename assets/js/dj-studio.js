(() => {
"use strict";
const $=id=>document.getElementById(id), decks={};
let ctx=null, ledMode="blue";
const trackPath="assets/audio/High%20Noon%20(feat.%20Gunna)%202.mp3";
const trackName="High Noon (feat. Gunna)";
const presets={[trackPath]:trackName};
const fmt=n=>{n=Number.isFinite(n)&&n>0?n:0;return String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0")};
function addStudioUpgrade(){
 const booth=document.querySelector(".dj-studio");
 if(!booth||document.getElementById("dj-upgrade"))return;
 const style=document.createElement("style");
 style.textContent=`
 .dj-studio{position:relative;isolation:isolate;overflow:hidden;border:1px solid rgba(75,166,255,.65);border-radius:18px;box-shadow:0 0 0 1px rgba(72,157,255,.12),0 0 28px rgba(37,132,255,.24),0 24px 70px rgba(0,0,0,.5);transition:box-shadow .25s,border-color .25s}
 .dj-studio:before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;z-index:-1;opacity:.5;background:radial-gradient(ellipse at 50% 0%,var(--dj-glow,rgba(40,140,255,.3)),transparent 58%)}
 .dj-studio[data-led="red"]{--dj-glow:rgba(255,35,48,.42);border-color:rgba(255,55,65,.8);box-shadow:0 0 0 1px rgba(255,50,60,.16),0 0 34px rgba(255,35,48,.28),0 24px 70px rgba(0,0,0,.5)}
 .dj-studio[data-led="blue"]{--dj-glow:rgba(35,140,255,.42)}
 .dj-studio.dj-playing{animation:dj-pulse 1.8s ease-in-out infinite}
 @keyframes dj-pulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.13)}}
 .dj-upgrade{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:15px 0;padding:14px;background:linear-gradient(110deg,#101a27,#17191d);border:1px solid #3c4652;border-radius:10px}
 .dj-upgrade-group{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
 .dj-upgrade-label{width:100%;color:#aeb9c6;font-size:9px;font-weight:900;letter-spacing:.16em}
 .dj-upgrade button{min-height:35px;padding:0 12px;background:#111923;border:1px solid #526173;border-radius:5px;color:#e9f2ff;font-size:9px;font-weight:900;letter-spacing:.1em;cursor:pointer}
 .dj-upgrade button[aria-pressed="true"]{background:#dcecff;color:#0a1522;border-color:#fff;box-shadow:0 0 14px rgba(80,165,255,.35)}
 .dj-studio[data-led="red"] .dj-upgrade button[aria-pressed="true"]{box-shadow:0 0 14px rgba(255,50,60,.4)}
 @media(prefers-reduced-motion:reduce){.dj-studio.dj-playing{animation:none}}
 `;
 document.head.appendChild(style);
 const panel=document.createElement("div");panel.className="dj-upgrade";panel.id="dj-upgrade";
 panel.innerHTML='<div class="dj-upgrade-group"><span class="dj-upgrade-label">BASS POWER</span><button type="button" data-bass="0" aria-pressed="true">LOW</button><button type="button" data-bass="4" aria-pressed="false">MEDIUM</button><button type="button" data-bass="9" aria-pressed="false">HIGH</button></div><div class="dj-upgrade-group"><span class="dj-upgrade-label">LED AMBIENCE · SCREEN GLOW</span><button type="button" data-led="blue" aria-pressed="true">BLUE LED</button><button type="button" data-led="red" aria-pressed="false">RED LED</button></div>';
 const topline=booth.querySelector(".dj-topline");topline.insertAdjacentElement("afterend",panel);
 booth.dataset.led=ledMode;
 panel.querySelectorAll("[data-bass]").forEach(btn=>btn.addEventListener("click",()=>{const value=Number(btn.dataset.bass);$("eq-low").value=value;equalize();panel.querySelectorAll("[data-bass]").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)))}));
 panel.querySelectorAll("[data-led]").forEach(btn=>btn.addEventListener("click",()=>{ledMode=btn.dataset.led;booth.dataset.led=ledMode;panel.querySelectorAll("[data-led]").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)))}));
 ["a","b"].forEach(k=>{const select=$("preset-"+k);if(!select)return;select.innerHTML='<option value="">SELECT BUILT-IN TRACK</option><option value="'+trackPath+'">'+trackName+'</option>'});
}
function draw(canvas,seed){const c=canvas.getContext("2d"),w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=Math.min(2,Math.max(1,window.devicePixelRatio||1));canvas.width=w*d;canvas.height=h*d;c.scale(d,d);c.fillStyle="#090a0b";c.fillRect(0,0,w,h);c.strokeStyle="#a9cfff";c.globalAlpha=.7;for(let i=0;i<56;i++){const v=Math.abs(Math.sin((i+seed)*.31)*Math.cos((i+seed)*.13)),bh=5+v*h*.72,x=i/56*w;c.beginPath();c.moveTo(x,(h-bh)/2);c.lineTo(x,(h+bh)/2);c.stroke()}c.globalAlpha=1}
function initAudio(){
 if(ctx){if(ctx.state==="suspended")ctx.resume().catch(()=>{});return true}
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC){$("dj-status").textContent="WEB AUDIO NOT SUPPORTED";return false}
 try{
  ctx=new AC();
  ["a","b"].forEach(k=>{
   const d=decks[k],source=ctx.createMediaElementSource(d.audio);
   d.gain=ctx.createGain();d.low=ctx.createBiquadFilter();d.low.type="lowshelf";d.low.frequency.value=180;
   d.mid=ctx.createBiquadFilter();d.mid.type="peaking";d.mid.frequency.value=1000;d.mid.Q.value=.8;
   d.high=ctx.createBiquadFilter();d.high.type="highshelf";d.high.frequency.value=4500;
   source.connect(d.gain);d.gain.connect(d.low);d.low.connect(d.mid);d.mid.connect(d.high);d.high.connect(ctx.destination);
  });
  mix();equalize();$("dj-status").textContent="AUDIO ENGINE READY";$("dj-led").classList.add("live");return true;
 }catch(err){$("dj-status").textContent="AUDIO INITIALIZATION FAILED";return false}
}
function mix(){
 const x=+$("crossfader").value/100,angle=x*Math.PI/2;
 if(ctx){decks.a.gain.gain.setTargetAtTime(+$("gain-a").value/100*Math.cos(angle),ctx.currentTime,.015);decks.b.gain.gain.setTargetAtTime(+$("gain-b").value/100*Math.sin(angle),ctx.currentTime,.015)}
 $("gain-a-value").textContent=$("gain-a").value+"%";$("gain-b-value").textContent=$("gain-b").value+"%";
 $("cross-value").textContent=x<.46?"DECK A":x>.54?"DECK B":"CENTER";
}
function equalize(){
 ["a","b"].forEach(k=>{const d=decks[k];if(d.low){d.low.gain.value=+$("eq-low").value;d.mid.gain.value=+$("eq-mid").value;d.high.gain.value=+$("eq-high").value}});
 ["low","mid","high"].forEach(k=>$("eq-"+k+"-value").textContent=$("eq-"+k).value+" dB");
}
function clock(k){const a=decks[k].audio;$("time-"+k).textContent=fmt(a.currentTime);$("duration-"+k).textContent=fmt(a.duration);if(Number.isFinite(a.duration)&&a.duration>0&&!decks[k].seeking)$("seek-"+k).value=Math.round(a.currentTime/a.duration*1000)}
function updatePlaying(){const booth=document.querySelector(".dj-studio");if(booth)booth.classList.toggle("dj-playing",["a","b"].some(k=>decks[k]&&!decks[k].audio.paused))}
function load(k,src,name){
 const d=decks[k],a=d.audio;a.pause();a.src=src;a.load();d.cue=0;d.loop=false;
 $("track-"+k).textContent=name;$("play-"+k).disabled=$("cue-"+k).disabled=$("loop-"+k).disabled=$("seek-"+k).disabled=false;
 $("loop-"+k).classList.remove("active");$("loop-"+k).textContent="LOOP 4";$("play-"+k).textContent="PLAY";
 $("dj-status").textContent="TRACK LOADED — "+k.toUpperCase();$("dj-led").classList.add("live");clock(k);updatePlaying();
}
function setup(k){
 const a=$("audio-"+k);decks[k]={audio:a,cue:0,loop:false,loopStart:0,seeking:false,gain:null,low:null,mid:null,high:null};
 draw($("wave-"+k),k==="a"?3:11);
 $("file-"+k).addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)load(k,URL.createObjectURL(f),f.name)});
 $("preset-"+k).addEventListener("change",e=>{const src=e.target.value;if(src)load(k,src,presets[src])});
 $("play-"+k).addEventListener("click",async()=>{if(!initAudio())return;if(ctx.state==="suspended")await ctx.resume();if(a.paused){try{await a.play();$("dj-status").textContent="PLAYING DECK "+k.toUpperCase()}catch(e){$("dj-status").textContent="TAP PLAY TO START AUDIO"}}else a.pause();updatePlaying()});
 $("cue-"+k).addEventListener("click",()=>{a.pause();a.currentTime=0;clock(k);updatePlaying()});
 $("loop-"+k).addEventListener("click",()=>{const d=decks[k];d.loop=!d.loop;if(d.loop)d.loopStart=a.currentTime;$("loop-"+k).classList.toggle("active",d.loop);$("loop-"+k).textContent=d.loop?"LOOP ON":"LOOP 4"});
 $("seek-"+k).addEventListener("input",()=>{decks[k].seeking=true;if(Number.isFinite(a.duration)&&a.duration>0)a.currentTime=+$("seek-"+k).value/1000*a.duration;clock(k)});
 $("seek-"+k).addEventListener("change",()=>decks[k].seeking=false);
 a.addEventListener("loadedmetadata",()=>clock(k));
 a.addEventListener("timeupdate",()=>{clock(k);const d=decks[k];if(d.loop&&a.currentTime>=d.loopStart+4)a.currentTime=d.loopStart});
 a.addEventListener("play",()=>{$("play-"+k).classList.add("active");$("play-"+k).textContent="PAUSE";updatePlaying()});
 a.addEventListener("pause",()=>{$("play-"+k).classList.remove("active");$("play-"+k).textContent="PLAY";updatePlaying()});
 a.addEventListener("ended",()=>{$("play-"+k).classList.remove("active");$("play-"+k).textContent="PLAY";updatePlaying()});
}
["a","b"].forEach(setup);
["gain-a","gain-b","crossfader"].forEach(id=>$(id).addEventListener("input",mix));
["low","mid","high"].forEach(k=>$("eq-"+k).addEventListener("input",equalize));
$("stop-all").addEventListener("click",()=>{["a","b"].forEach(k=>{const d=decks[k];d.audio.pause();d.audio.currentTime=0;d.loop=false;$("loop-"+k).classList.remove("active");$("loop-"+k).textContent="LOOP 4";clock(k)});$("dj-status").textContent="ALL DECKS STOPPED";updatePlaying()});
mix();equalize();addStudioUpgrade();
window.addEventListener("resize",()=>{draw($("wave-a"),3);draw($("wave-b"),11)});
})();