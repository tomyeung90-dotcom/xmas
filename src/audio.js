let actx, master, bus, songBus, soundOn = false, loopTimer;
const NOTE = {C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46};
const MEL = 'G4 3,A4 1,G4 2,E4 6,G4 3,A4 1,G4 2,E4 6,D5 4,D5 2,B4 6,C5 4,C5 2,G4 6,A4 4,A4 2,C5 3,B4 1,A4 2,G4 3,A4 1,G4 2,E4 6,A4 4,A4 2,C5 3,B4 1,A4 2,G4 3,A4 1,G4 2,E4 6,D5 4,D5 2,F5 3,D5 1,B4 2,C5 6,E5 6,C5 3,G4 1,E4 2,G4 3,F4 1,D4 2,C4 12'
  .split(',').map(s => { const [n,d] = s.split(' '); return [NOTE[n], +d]; });
const BASS = 'C C C C G G C C F F C C F F C C G G C C C G C C'.split(' ');
const BF = {C:130.81, F:174.61, G:196}, CHD = {C:[261.63,329.63,392], F:[261.63,349.23,440], G:[246.94,293.66,392]}, E8 = .33;
function initAudio(){
  if (actx) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  actx = new AC(); master = actx.createGain(); master.gain.value = 1.15; master.connect(actx.destination);
  bus = actx.createGain(); const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2300; lp.Q.value = .3;
  const rev = actx.createConvolver(), len = actx.sampleRate*3, buf = actx.createBuffer(2, len, actx.sampleRate);
  for (let c = 0; c < 2; c++){ const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random()*2-1)*Math.pow(1-i/len, 3.2); }
  rev.buffer = buf; const wet = actx.createGain(); wet.gain.value = .5; const dry = actx.createGain(); dry.gain.value = .75;
  bus.connect(lp); lp.connect(dry); dry.connect(master); lp.connect(rev); rev.connect(wet); wet.connect(master);
}
function tone(dest, f, t, dur, vol, type = 'sine', attack = .006){
  const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0005, t + dur); o.start(t); o.stop(t + dur + .05);
}
function bell(dest, f, t, vol){ tone(dest, f, t, 2.6, vol, 'sine', .018); tone(dest, f*2, t, .9, vol*.1, 'sine', .018); tone(dest, f*.5, t, 1.8, vol*.18, 'sine', .03); }
function chime(f, vol = .2){ if (!soundOn || !actx) return; while (f > 1050) f /= 2; bell(bus, f, actx.currentTime + .01, vol); }
function chimeUp(fs, gap = .12){ fs.forEach((f, i) => setTimeout(() => chime(f, .2), i * gap * 1000)); }
function noise(dur, f0, f1, vol){
  if (!soundOn || !actx) return; const t = actx.currentTime, n = actx.createBufferSource(), b = actx.createBuffer(1, actx.sampleRate*dur, actx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random()*2-1; n.buffer = b;
  const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = actx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur*.3); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  n.connect(bp); bp.connect(g); g.connect(bus); n.start(t); n.stop(t + dur);
}
const whoosh = (d = 1) => noise(d, 260, 1100, .1);
const squeak = () => noise(.22, 700, 1100, .03);
const thump = () => { if (!soundOn || !actx) return; tone(bus, 90, actx.currentTime, .5, .25, 'sine', .005); noise(.4, 900, 300, .1); };
function playSong(t0){
  let t = t0, total = 0;
  for (const [f,d] of MEL){ bell(songBus, f, t, .16); t += d*E8; total += d; }
  BASS.forEach((b,i) => { const tt = t0 + i*6*E8; tone(songBus, BF[b], tt, 6*E8*1.1, .045, 'triangle', .08);
    CHD[b].forEach((f,j) => tone(songBus, f, tt + (j+1)*.02 + 2*E8, 1.6, .014, 'sine', .05)); });
  const next = t0 + total*E8 + 2.5;
  loopTimer = setTimeout(() => { if (soundOn) playSong(next); }, Math.max(0, (next - actx.currentTime - 1.5)*1000));
}
function unlockAudio(){
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e){}
  initAudio(); if (!actx) return;
  try { actx.resume(); const b = actx.createBuffer(1, 1, 22050), src = actx.createBufferSource(); src.buffer = b; src.connect(actx.destination); src.start(0); } catch(e){}
  // HTML audio nudges iOS into the media audio session
  try { const a = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='); a.playsInline = true; a.play().catch(() => {}); } catch(e){}
}
['touchend','click'].forEach(ev => document.addEventListener(ev, () => { if (actx && actx.state !== 'running') actx.resume(); }, {passive:true}));
function startAudio(){
  unlockAudio(); if (!actx) return;
  soundOn = true; songBus = actx.createGain(); songBus.connect(bus); playSong(actx.currentTime + .4);
  $('#music').classList.add('on','ready');
}
function stopAudio(){
  soundOn = false; clearTimeout(loopTimer);
  if (songBus){ const sb = songBus; sb.gain.setTargetAtTime(0, actx.currentTime, .15); setTimeout(() => sb.disconnect(), 900); songBus = null; }
  $('#music').classList.remove('on');
}
$('#music').addEventListener('click', e => { e.stopPropagation(); soundOn ? stopAudio() : startAudio(); });

