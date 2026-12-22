(() => {
"use strict";
const $ = id => document.getElementById(id);
const audio = $("audio-a");
const booth = document.querySelector(".dj-studio");
// The DJ controller is optional. Stop cleanly when its markup is not on this page.
if (!audio || !booth) return;
const trackPath = "assets/audio/High%20Noon%20(feat.%20Gunna)%202.mp3";
const trackName = "High Noon (feat. Gunna)";
let audioContext = null;
let source = null;
let master = null;
let low = null;
let mid = null;
let high = null;
let loopEnabled = false;
let localAudioUrl = null;
let loopStart = 0;
let seeking = false;
let ledMode = "blue";
const fmt = seconds => {
  const value = Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
  return String(Math.floor(value / 60)).padStart(2, "0") + ":" + String(Math.floor(value % 60)).padStart(2, "0");
};
function status(message) {
  const el = $("dj-status");
  if (el) el.textContent = message;
}
function updateClock() {
  $("time-a").textContent = fmt(audio.currentTime);
  $("duration-a").textContent = fmt(audio.duration);
  if (Number.isFinite(audio.duration) && audio.duration > 0 && !seeking) {
    $("seek-a").value = String(Math.round(audio.currentTime / audio.duration * 1000));
  }
}
function updatePlaying() {
  booth.classList.toggle("dj-playing", !audio.paused);
  $("play-a").textContent = audio.paused ? "PLAY" : "PAUSE";
  $("play-a").classList.toggle("active", !audio.paused);
}
function drawWaveform() {
  const canvas = $("wave-a");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  const ratio = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.fillStyle = "#090a0b";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = ledMode === "red" ? "#ff626b" : "#a9cfff";
  context.globalAlpha = .78;
  for (let i = 0; i < 64; i++) {
    const level = Math.abs(Math.sin((i + 3) * .31) * Math.cos((i + 3) * .13));
    const barHeight = 5 + level * height * .72;
    const x = i / 64 * width;
    context.beginPath();
    context.moveTo(x, (height - barHeight) / 2);
    context.lineTo(x, (height + barHeight) / 2);
    context.stroke();
  }
  context.globalAlpha = 1;
}
function addUpgradeControls() {
  if (document.getElementById("dj-upgrade")) return;
  const panel = document.createElement("div");
  panel.className = "dj-upgrade";
  panel.id = "dj-upgrade";
  panel.innerHTML = '<div class="dj-upgrade-group"><span class="dj-upgrade-label">BASS POWER</span><button type="button" data-bass="0" aria-pressed="true">LOW</button><button type="button" data-bass="4" aria-pressed="false">MEDIUM</button><button type="button" data-bass="9" aria-pressed="false">HIGH</button></div><div class="dj-upgrade-group"><span class="dj-upgrade-label">LED AMBIENCE · SCREEN GLOW</span><button type="button" data-led="blue" aria-pressed="true">BLUE LED</button><button type="button" data-led="red" aria-pressed="false">RED LED</button></div>';
  $("dj-topline").insertAdjacentElement("afterend", panel);
  panel.querySelectorAll("[data-bass]").forEach(button => {
    button.addEventListener("click", () => {
      $("eq-low").value = button.dataset.bass;
      applyEqualizer();
      panel.querySelectorAll("[data-bass]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    });
  });
  panel.querySelectorAll("[data-led]").forEach(button => {
    button.addEventListener("click", () => {
      ledMode = button.dataset.led;
      booth.dataset.led = ledMode;
      panel.querySelectorAll("[data-led]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      drawWaveform();
    });
  });
}
function initializeAudio() {
  if (audioContext) {
    if (audioContext.state === "suspended") return audioContext.resume();
    return Promise.resolve();
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    status("AUDIO NOT SUPPORTED IN THIS BROWSER");
    return Promise.reject(new Error("Web Audio API unavailable"));
  }
  try {
    audioContext = new AudioContextClass();
    source = audioContext.createMediaElementSource(audio);
    master = audioContext.createGain();
    low = audioContext.createBiquadFilter();
    mid = audioContext.createBiquadFilter();
    high = audioContext.createBiquadFilter();
    low.type = "lowshelf";
    low.frequency.value = 180;
    mid.type = "peaking";
    mid.frequency.value = 1000;
    mid.Q.value = .8;
    high.type = "highshelf";
    high.frequency.value = 4500;
    source.connect(low);
    low.connect(mid);
    mid.connect(high);
    high.connect(master);
    master.connect(audioContext.destination);
    applyEqualizer();
    applyMasterLevel();
    status("AUDIO ENGINE READY");
    $("dj-led").classList.add("live");
    return audioContext.state === "suspended" ? audioContext.resume() : Promise.resolve();
  } catch (error) {
    status("AUDIO INITIALIZATION FAILED");
    return Promise.reject(error);
  }
}
function applyEqualizer() {
  const values = { low: $("eq-low").value, mid: $("eq-mid").value, high: $("eq-high").value };
  if (low && mid && high) {
    low.gain.value = Number(values.low);
    mid.gain.value = Number(values.mid);
    high.gain.value = Number(values.high);
  }
  Object.entries(values).forEach(([key, value]) => {
    $("eq-" + key + "-value").textContent = value + " dB";
  });
}
function applyMasterLevel() {
  const value = Number($("master-gain").value);
  if (master && audioContext) master.gain.setTargetAtTime(value / 100, audioContext.currentTime, .015);
  $("master-gain-value").textContent = value + "%";
}
function loadTrack(src, name) {
  audio.pause();
  audio.src = src;
  audio.load();
  loopEnabled = false;
  $("loop-a").classList.remove("active");
  $("loop-a").textContent = "LOOP 4";
  $("track-a").textContent = name;
  $("play-a").disabled = false;
  $("cue-a").disabled = false;
  $("loop-a").disabled = false;
  $("seek-a").disabled = false;
  status("TRACK LOADED");
  updateClock();
  updatePlaying();
}
$("file-a").addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  if (file) {
    if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
    localAudioUrl = URL.createObjectURL(file);
    loadTrack(localAudioUrl, file.name);
  }
});
$("preset-a").addEventListener("change", event => {
  if (event.target.value) {
    if (localAudioUrl) { URL.revokeObjectURL(localAudioUrl); localAudioUrl = null; }
    loadTrack(event.target.value, trackName);
  }
});
$("play-a").addEventListener("click", async () => {
  try {
    await initializeAudio();
    if (audio.paused) {
      await audio.play();
      status("PLAYING DECK A");
    } else {
      audio.pause();
      status("PLAYBACK PAUSED");
    }
    updatePlaying();
  } catch (error) {
    status("PLAYBACK UNAVAILABLE — CHECK AUDIO FILE OR BROWSER");
  }
});
$("cue-a").addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  updateClock();
  updatePlaying();
});
$("loop-a").addEventListener("click", () => {
  loopEnabled = !loopEnabled;
  if (loopEnabled) loopStart = audio.currentTime;
  $("loop-a").classList.toggle("active", loopEnabled);
  $("loop-a").textContent = loopEnabled ? "LOOP ON" : "LOOP 4";
});
$("seek-a").addEventListener("input", () => {
  seeking = true;
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = Number($("seek-a").value) / 1000 * audio.duration;
  }
  updateClock();
});
$("seek-a").addEventListener("change", () => { seeking = false; });
audio.addEventListener("loadedmetadata", updateClock);
audio.addEventListener("durationchange", updateClock);
audio.addEventListener("timeupdate", () => {
  updateClock();
  if (loopEnabled && audio.currentTime >= loopStart + 4) audio.currentTime = loopStart;
});
audio.addEventListener("play", updatePlaying);
audio.addEventListener("pause", updatePlaying);
audio.addEventListener("ended", updatePlaying);
audio.addEventListener("error", () => status("AUDIO FILE COULD NOT BE LOADED"));
$("stop-all").addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  loopEnabled = false;
  $("loop-a").classList.remove("active");
  $("loop-a").textContent = "LOOP 4";
  updateClock();
  updatePlaying();
  status("STOPPED");
});
["low", "mid", "high"].forEach(key => $("eq-" + key).addEventListener("input", applyEqualizer));
$("master-gain").addEventListener("input", applyMasterLevel);
booth.dataset.led = ledMode;
addUpgradeControls();
drawWaveform();
applyEqualizer();
applyMasterLevel();
window.addEventListener("resize", drawWaveform);
window.addEventListener("pagehide", () => { if (localAudioUrl) URL.revokeObjectURL(localAudioUrl); });
})();
