(() => {
"use strict";
const $=id=>document.getElementById(id), decks={};
let ctx=null;
const presets={
 "assets/alex-morgan-club-music-601087.mp3":"Alex Morgan — Club Music",
 "assets/arpmedia-club-party-dance-music-569466.mp3":"ARPMedia — Club Party Dance Music"
};
const fmt=n=>{n=Number.isFinite(n)&&n>0?n:0;return String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0")};
function draw(canvas,seed){const c=canvas.getContext("2d"),w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=window.devicePixelRatio||1;canvas.width=w*d;canvas.height=h*d;c.scale(d,d);c.fillStyle="#090a0b";c.fillRect(0,0,w,h);c.strokeStyle="#bfc4c7";c.globalAlpha=.7;for(let i=0;i<88;i++){const v=Math.abs(Math.sin((i+seed)*.31)*Math.cos((i+seed)*.13)),bh=5+v*h*.72,x=i/88*w;c.beginPath();c.moveTo(x,(h-bh)/2);c.lineTo(x,(h+bh)/2);c.stroke()}c.globalAlpha=1}
function initAudio(){
 if(ctx){if(ctx.state==="suspended")ctx.resume().catch(()=>{});return true}
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC){$("dj-status").textContent="WEB AUDIO NOT SUPPORTED";return false}
 try{
  ctx=new AC();
  ["a","b"].forEach(k=>{
   const d=decks[k],source=ctx.createMediaElementSource(d.audio);
   d.gain=ctx.createGain();
   d.low=ctx.createBiquadFilter();d.low.type="lowshelf";d.low.frequency.value=180;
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
 ["low","mid","high"].forEach(k=>$( "eq-"+k+"-value").textContent=$("eq-"+k).value+" dB");
}
function clock(k){const a=decks[k].audio;$("time-"+k).textContent=fmt(a.currentTime);$("duration-"+k).textContent=fmt(a.duration);if(Number.isFinite(a.duration)&&a.duration>0&&!decks[k].seeking)$("seek-"+k).value=Math.round(a.currentTime/a.duration*1000)}
function load(k,src,name){
 const d=decks[k],a=d.audio;
 a.pause();a.src=src;a.load();d.cue=0;d.loop=false;
 $("track-"+k).textContent=name;$("play-"+k).disabled=$("cue-"+k).disabled=$("loop-"+k).disabled=$("seek-"+k).disabled=false;
 $("loop-"+k).classList.remove("active");$("loop-"+k).textContent="LOOP 4";$("play-"+k).textContent="PLAY";
 $("dj-status").textContent="TRACK LOADED — "+k.toUpperCase();$("dj-led").classList.add("live");clock(k);
}
function setup(k){
 const a=$("audio-"+k);
 decks[k]={audio:a,cue:0,loop:false,loopStart:0,seeking:false,gain:null,low:null,mid:null,high:null};
 draw($("wave-"+k),k==="a"?3:11);
 $("file-"+k).addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)load(k,URL.createObjectURL(f),f.name)});
 $("preset-"+k).addEventListener("change",e=>{const src=e.target.value;if(src)load(k,src,presets[src])});
 $("play-"+k).addEventListener("click",async()=>{if(!initAudio())return;if(ctx.state==="suspended")await ctx.resume();if(a.paused){try{await a.play();$("dj-status").textContent="PLAYING DECK "+k.toUpperCase()}catch(e){$("dj-status").textContent="TAP PLAY TO START AUDIO"}}else a.pause()});
 $("cue-"+k).addEventListener("click",()=>{a.pause();a.currentTime=0;clock(k)});
 $("loop-"+k).addEventListener("click",()=>{const d=decks[k];d.loop=!d.loop;if(d.loop)d.loopStart=a.currentTime;$("loop-"+k).classList.toggle("active",d.loop);$("loop-"+k).textContent=d.loop?"LOOP ON":"LOOP 4"});
 $("seek-"+k).addEventListener("input",()=>{decks[k].seeking=true;if(Number.isFinite(a.duration)&&a.duration>0)a.currentTime=+$("seek-"+k).value/1000*a.duration;clock(k)});
 $("seek-"+k).addEventListener("change",()=>decks[k].seeking=false);
 a.addEventListener("loadedmetadata",()=>clock(k));
 a.addEventListener("timeupdate",()=>{clock(k);const d=decks[k];if(d.loop&&a.currentTime>=d.loopStart+4)a.currentTime=d.loopStart});
 a.addEventListener("play",()=>{$("play-"+k).classList.add("active");$("play-"+k).textContent="PAUSE"});
 a.addEventListener("pause",()=>{$("play-"+k).classList.remove("active");$("play-"+k).textContent="PLAY"});
 a.addEventListener("ended",()=>{$("play-"+k).classList.remove("active");$("play-"+k).textContent="PLAY"});
}
["a","b"].forEach(setup);
["gain-a","gain-b","crossfader"].forEach(id=>$(id).addEventListener("input",mix));
["low","mid","high"].forEach(k=>$("eq-"+k).addEventListener("input",equalize));
$("stop-all").addEventListener("click",()=>{["a","b"].forEach(k=>{const d=decks[k];d.audio.pause();d.audio.currentTime=0;d.loop=false;$("loop-"+k).classList.remove("active");$("loop-"+k).textContent="LOOP 4";clock(k)});$("dj-status").textContent="ALL DECKS STOPPED"});
mix();equalize();window.addEventListener("resize",()=>{draw($("wave-a"),3);draw($("wave-b"),11)});
})();

// Freitas Racing welcome and sponsorship film
(() => {
  const hero = document.querySelector(".hero");
  if (!hero || document.getElementById("welcome-video")) return;
  const style = document.createElement("style");
  style.textContent = `.welcome-film{background:linear-gradient(145deg,rgba(16,25,37,.96),rgba(8,13,20,.98));border:1px solid var(--line);padding:clamp(20px,4vw,42px)}.welcome-film-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:24px}.welcome-film-kicker{color:var(--accent);font-size:10px;font-weight:900;letter-spacing:.2em;text-transform:uppercase}.welcome-film h2{margin:10px 0 0;font-size:clamp(34px,5vw,58px);line-height:.95;letter-spacing:-.07em}.welcome-film p{max-width:680px;color:var(--muted);font-size:14px;line-height:1.8}.welcome-film video{display:block;width:100%;max-height:72vh;background:#030609;border:1px solid var(--line);aspect-ratio:16/9}.welcome-film-foot{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:14px;color:var(--muted);font-size:11px;letter-spacing:.08em;text-transform:uppercase}@media(max-width:700px){.welcome-film-head{display:block}}`;
  document.head.appendChild(style);
  const section = document.createElement("section");
  section.className = "section";
  section.id = "welcome-video";
  section.innerHTML = `<div class="wrap"><div class="welcome-film"><div class="welcome-film-head"><div><div class="welcome-film-kicker">Freitas Racing · Welcome film</div><h2>Happy life.<br>Happy racing.</h2></div><div class="welcome-film-kicker">90 seconds · #119</div></div><p>Meet the driver, look back at the 2026 season, and discover the planned 2027 RS1 program and partnership opportunities.</p><video controls playsinline preload="metadata" poster="assets/images/race-photo-01.jpg" aria-label="Freitas Racing welcome and sponsorship video"><source src="assets/video/freitas-racing-welcome-sponsorship.mp4" type="video/mp4">Your browser does not support MP4 video.</video><div class="welcome-film-foot"><span>Original drumbeat soundtrack</span><span>Partnership inquiries · freitasracing.team@gmail.com</span></div></div></div>`;
  hero.insertAdjacentElement("afterend", section);
})();
