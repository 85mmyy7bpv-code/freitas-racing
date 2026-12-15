(() => {
"use strict";
const $=id=>document.getElementById(id), decks={};
let ctx=null;
const presets={
 "assets/audio/alex-morgan-club-music.mp3":"Alex Morgan — Club Music",
 "assets/audio/arpmedia-club-party-dance-music.mp3":"ARPMedia — Club Party Dance Music"
};
const fmt=n=>{n=Number.isFinite(n)&&n>0?n:0;return String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0")};
function draw(canvas,seed){const c=canvas.getContext("2d"),w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),d=Math.min(2,Math.max(1,window.devicePixelRatio||1));canvas.width=w*d;canvas.height=h*d;c.scale(d,d);c.fillStyle="#090a0b";c.fillRect(0,0,w,h);c.strokeStyle="#bfc4c7";c.globalAlpha=.7;for(let i=0;i<56;i++){const v=Math.abs(Math.sin((i+seed)*.31)*Math.cos((i+seed)*.13)),bh=5+v*h*.72,x=i/56*w;c.beginPath();c.moveTo(x,(h-bh)/2);c.lineTo(x,(h+bh)/2);c.stroke()}c.globalAlpha=1}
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
