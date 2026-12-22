/* ===================== 卡片內容：只需改引號內的文字 ===================== */
const CARD = {
  name: 'Tiffany',
  message: [
    '雖然我們隔著螢幕認識，但同你傾偈一直好舒服、好開心。',
    '多謝你今年的陪伴同分享。',
    '願這個冬天有暖暖的燈光陪你，新的一年平安、順利，遇到的人都待你溫柔。'
  ],
  from: '來自螢幕另一邊的朋友',
  date: '2026 年冬',
  sign: '天蠍座',
  starWish: '願你在每個寒冷的冬夜，都有星光作伴',
  // 可選的小互動：輕觸時出現的一句話
  secrets: {
    ring: '慢慢來，每個人都會跳舞',
    dancer: '音樂一響，她就會跳舞',
    candle: '這盞燈會一直亮著',
    snow: '雪人說，今晚很冷，他很開心',
    pink: '這個小女孩剛剛學會轉圈',
    teach: '老師牽著大家，慢慢走',
    homeL: '有人在家裡煮著熱湯',
    homeR: '門沒有鎖，隨時可以進來坐',
    church: '鐘聲，是祝你平安的意思',
    tree: '樹上每一盞燈，都是一個願望',
    moon: '看到流星，記得許願'
  },
  allFound: '小鎮的秘密，都給你找到了'
};
/* ===================================================================== */
const OG = /[?&]og=1/.test(location.search);
document.querySelectorAll('.nm').forEach(e => e.textContent = CARD.name);
$('#sig').textContent = CARD.from; $('#date').textContent = CARD.date; $('#csSub').textContent = CARD.sign; $('#csSub2').textContent = CARD.starWish;
const SVGNS = 'http://www.w3.org/2000/svg', SCP = scorpionPaths();
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch(e){} };
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; };
const fonts = (async () => { try { await Promise.race([Promise.all([document.fonts.load('60px "Pinyon Script"', CARD.name), document.fonts.load('17px "LXGW WenKai TC"', CARD.message.join(''))]), sleep(3500)]); } catch(e){} })();

let W = 0, H = 0, U = 1, WR = {x:0,y:0,w:0,h:0,rise:0}, scene = 'window', windowOpened = false, camY = 0;
let TB = {x:0,y:0,w:0,h:0}, TOWN = {top:0,h:0}, FAR = {top:0,h:0}, MOON = {x:0,y:0,r:0}, OUT = null;

/* ---------- the night outside ---------- */
function paintSky(){
  const g = fit($('#skyC'), W, H), hy = H - 205*U, r = seeded(11), bg = g.createLinearGradient(0, 0, 0, hy + 40);
  [[0,'#050a1c'],[.24,'#0a1433'],[.5,'#132557'],[.74,'#243f80'],[.92,'#456099'],[1,'#6c83b4']].forEach(([o,c]) => bg.addColorStop(o, c)); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // the milky way, rising from the lower left
  const ax = W*.02, ay = H*.62, bx = W*.98, by = -H*.04, L = Math.hypot(bx-ax, by-ay), nx = -(by-ay)/L, ny = (bx-ax)/L, G = () => (r()+r()+r()+r()-2)/2, wd = Math.min(W, H)*.17;
  for (let i = 0; i < 70; i++){ const t = r(), k = G()*wd*.8; spr(g, GLOW.mist, lerp(ax,bx,t) + nx*k, lerp(ay,by,t) + ny*k, 40 + r()*90, .05 + r()*.07); }
  const dots = Math.round(clamp(W*H/420, 700, 2300)); for (let i = 0; i < dots; i++){ const t = r(), k = G()*wd, x = lerp(ax,bx,t) + nx*k, y = lerp(ay,by,t) + ny*k; g.globalAlpha = r()*.42*clamp(1 - y/(hy*.95), 0, 1); g.fillStyle = r() < .2 ? '#ffe9cf' : '#d7e6ff'; g.fillRect(x, y, .5 + r()*.7, .5 + r()*.7); }
  const n = Math.round(clamp(W*H/1900, 170, 460)); for (let i = 0; i < n; i++){ const y = Math.pow(r(), 1.25)*hy*.92, m = Math.pow(r(), 5); spr(g, r() < .16 ? GLOW.bulb : GLOW.star, r()*W, y, 1.3 + m*9, (.35 + r()*.6)*clamp(1.15 - y/hy, .15, 1)); }
  // the moon
  MOON = {x: W < 700 ? W*.16 : W*.17, y: Math.max(H*.115, 62), r: clamp(Math.min(W,H)*.06, 22, 40)}; const {x, y, r:q} = MOON;
  spr(g, GLOW.mist, x, y, q*7, .8); spr(g, GLOW.mist, x, y, q*3.4, 1);
  g.save(); g.beginPath(); g.arc(x, y, q, 0, TAU); g.clip(); const m = g.createRadialGradient(x - q*.35, y - q*.3, q*.1, x, y, q*1.1); m.addColorStop(0, '#fffefa'); m.addColorStop(.6, '#eceff8'); m.addColorStop(1, '#b9c5de'); g.fillStyle = m; g.fillRect(x-q, y-q, q*2, q*2);
  [[-.28,-.32,.34],[.1,-.4,.22],[-.42,.08,.26],[.02,.04,.2],[.36,-.12,.2],[.42,.24,.13],[-.1,.52,.15],[.2,.62,.09]].forEach(([a,b,c]) => { const s = g.createRadialGradient(x+a*q, y+b*q, 0, x+a*q, y+b*q, c*q*1.2); s.addColorStop(0, 'rgba(142,158,194,.5)'); s.addColorStop(.7, 'rgba(142,158,194,.3)'); s.addColorStop(1, 'rgba(142,158,194,0)'); g.fillStyle = s; g.fillRect(x-q, y-q, q*2, q*2); });
  g.restore();
  // curtains of aurora, painted small and stretched so they stay soft
  [['#aurA', 5, [[126,255,214],[70,190,226],[120,120,246]], .95], ['#aurB', 9, [[104,226,255],[104,140,255],[172,120,246]], .8]].forEach(([id, sd, col, str]) => {
    const c = $(id), cw = 420, ch = 200, g2 = fit(c, cw, ch, 1), nA = noise1(sd), nB = noise1(sd + 40); g2.globalCompositeOperation = 'lighter';
    for (let i = 0; i < cw; i++){ const e = Math.sin(Math.PI*i/cw), base = 150 + 22*Math.sin(i*.017 + sd) + 9*Math.sin(i*.049 + sd*2), I = Math.pow(e, 1.3)*(.25 + .75*nA(i*.045))*(.55 + .45*nB(i*.33))*str, hh = 70 + 74*nA(i*.02 + 9);
      const q2 = g2.createLinearGradient(0, base + 9, 0, base - hh), k = (c3, a) => `rgba(${c3[0]},${c3[1]},${c3[2]},${a})`; q2.addColorStop(0, k(col[0], 0)); q2.addColorStop(.09, k(col[0], .46*I)); q2.addColorStop(.36, k(col[1], .24*I)); q2.addColorStop(.72, k(col[2], .1*I)); q2.addColorStop(1, k(col[2], 0)); g2.fillStyle = q2; g2.fillRect(i, base - hh, 1.6, hh + 10); }
    c.style.width = W*1.5 + 'px'; c.style.height = H*.6 + 'px'; c.style.left = -W*.25 + 'px'; c.style.top = (id === '#aurA' ? H*.1 : H*.02) + 'px'; });
}
function paintFar(){
  FAR = {top: H - 480*U, h: 480*U}; const c = $('#farC'), g = fit(c, W, FAR.h); c.style.top = FAR.top + 'px'; g.translate(0, -FAR.top);
  const peaks = (seed, base, list, lit, sh, haze, deep) => {
    const n = noise1(seed), n2 = noise1(seed + 3), q = 2, w2 = Math.ceil(W/q), h2 = Math.ceil(FAR.h/q), [cc, cg] = off(w2, h2, 1), im = cg.createImageData(w2, h2), f2 = (x, y) => { let s = 0, k = .5, X = x, Y = y; for (let o = 0; o < 4; o++){ const a = n(X + 37*Math.floor(Y) + 500), b2 = n(X + 37*Math.floor(Y) + 537), t = Y - Math.floor(Y), v = lerp(a, b2, t*t*(3-2*t)); s += k*(1 - Math.abs(2*v - 1)); k *= .5; X = X*2.03 + 11; Y = Y*2.03 + 7; } return s; };
    const top = u => { let z = -1e9, id = 0; list.forEach(([pu, ph, sl], i) => { const v = ph - Math.pow(Math.abs(u - pu), .94)*sl; if (v > z){ z = v; id = i; } }); return [Math.max(z, 0) + (n2(u*.06 + 60) - .5)*17 + (n2(u*.2 + 90) - .5)*7 + (n2(u*.6 + 10) - .5)*3, id]; };
    for (let X = 0; X < w2; X++){ const u = (X*q - W/2)/U, [hh] = top(u), y0 = (H - (base + hh)*U - FAR.top)/q, nb = list.filter(p => Math.abs(p[0] - u) < 210);
      for (let Y = Math.max(0, Math.floor(y0)); Y < h2; Y++){ const d = (Y - y0)*q/U; let sw = 0, sv = 0; for (const [pu, ph, sl] of nb){ const e = pu*.013, wob = (n2(d*.05 + e + 30) - .5)*24 + (n2(d*.17 + e + 80) - .5)*9, dx = u - pu - wob - d*.16, wt = Math.exp((ph - Math.abs(dx)*sl)/(4 + d*.05)); sw += wt; sv += wt*clamp(.5 - dx/(6 + d*.16), 0, 1); } const side = sw ? sv/sw : .5, r1 = f2(u*.024 + d*.012, d*.03 + 4), r2 = f2(u*.024 + d*.012 + .05, d*.03 + 4), rel = clamp((r1 - r2)*9, -1, 1);
        let v = clamp(lerp(.12, .86, side) + rel*.34 - clamp((r1 - .62)*1.6, 0, .4)*(.4 + d/90), 0, 1); const hz = clamp(d/deep, 0, 1), al = Math.min(1, (Y - y0)), k = (Y*w2 + X)*4; for (let o = 0; o < 3; o++) im.data[k+o] = lerp(lerp(sh[o], lit[o], v), haze[o], Math.pow(hz, 1.25)); im.data[k+3] = clamp(al, 0, 1)*255; } }
    cg.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cc, 0, FAR.top, w2*q, h2*q); return x => H - (base + top((x - W/2)/U)[0])*U; };
  peaks(21, 196, [[-640,120,.62],[-520,86,.6],[-405,142,.66],[-300,92,.62],[-196,112,.6],[-104,150,.7],[-20,82,.6],[62,104,.62],[150,166,.68],[246,96,.6],[338,136,.66],[452,104,.6],[560,150,.66],[668,110,.6]], [214,226,248], [62,86,144], [118,142,192], 130);
  for (let x = -40; x < W + 80; x += 70*U) spr(g, GLOW.mist, x, H - 214*U, 90*U, .5);
  const y2 = peaks(33, 150, [[-600,52,.4],[-450,70,.44],[-330,44,.4],[-210,74,.46],[-90,40,.36],[30,30,.3],[120,56,.42],[230,78,.46],[360,50,.4],[480,76,.44],[620,54,.4]], [150,174,220], [50,74,132], [100,126,180], 90), r = seeded(5);
  for (let x = -10; x < W + 10; x += (5 + r()*7)*U) pine(g, x, y2(x) + 22*U + r()*16*U, (16 + r()*20)*U, r, {dark:'#1d3566', mid:'#33508a', snow:.32, n:4, trunk:'#1d3566'});
  for (let x = -40; x < W + 80; x += 84*U) spr(g, GLOW.mist, x, H - 158*U, 84*U, .55);
}
const lowY = x => H - (30 + 7*Math.sin((x-W/2)/(110*U) + 3.4))*U, hB = x => H - (128 + 15*Math.sin((x-W/2)/(150*U) + 2.1) + 6*Math.sin((x-W/2)/(61*U)))*U, hF = x => H - (74 + 9*Math.sin((x-W/2)/(128*U) + .4) + 3*Math.sin((x-W/2)/(47*U) + 2))*U;
function paintTown(){
  TOWN = {top: H - 400*U, h: 400*U + 170}; const c = $('#townC'), g = fit(c, W, TOWN.h), gl = $('#glowC'); c.style.top = gl.style.top = TOWN.top + 'px'; g.translate(0, -TOWN.top);
  const r = seeded(8), end = TOWN.top + TOWN.h, X = u => W/2 + u*U, bank = (f, a, b, m) => { const k = g.createLinearGradient(0, f(W/2) - 12*U, 0, f(W/2) + m*U); k.addColorStop(0, a); k.addColorStop(1, b); g.fillStyle = k; g.beginPath(); g.moveTo(0, end); for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, f(x)); g.lineTo(W, end); g.fill(); g.strokeStyle = 'rgba(248,251,255,.75)'; g.lineWidth = 1.4; g.beginPath(); for (let x = 0; x <= W + 6; x += 6) x ? g.lineTo(x, f(x) + .6) : g.moveTo(x, f(x) + .6); g.stroke(); };
  OUT = {lights:[], smoke:[], pools:[]};
  const P = [{wall:'#5a5597',wall2:'#403f7a',side:'#39407c',side2:'#2b3265'},{wall:'#84506a',wall2:'#603e62',side:'#503a62',side2:'#3a2e55',door:'#1f5560'},{wall:'#3f6d8c',wall2:'#30507a',side:'#2d4a76',side2:'#243a64',door:'#7c2f3d'},{wall:'#6b5a86',wall2:'#4b4474',side:'#3f3d70',side2:'#30315e',door:'#26525c'}];
  for (let u = -640; u <= 640; u += 17 + r()*26){ const x = X(u); if (x < -30 || x > W + 30 || Math.abs(u) < 34) continue; pine(g, x, hB(x) + 7*U, (38 + r()*48)*U, r, {snow:.62, dark:'#122a54', mid:'#25487e', trunk:'#14264e'}); }
  bank(hB, '#b8cbea', '#6f8dc4', 70);
  const back = [[-206,62,1,1],[-318,66,2,0],[-424,60,3,1],[-528,66,0,0],[318,64,3,1],[420,68,1,0],[528,60,2,1]]; back.forEach(([u,w,p,f], i) => house(g, X(u), hB(X(u)) + 22*U, w*U, {...P[p], flip:f, plan:1 + i%2}, OUT));
  church(g, X(212), hB(X(212)) + 18*U, 62*U, OUT);
  [[-262,66],[-158,58],[262,72],[160,50],[-370,80],[370,62],[-476,70],[474,78]].forEach(([u,h]) => pine(g, X(u), hB(X(u)) + 26*U, h*U, r));
  for (let x = -40; x < W + 80; x += 90*U) spr(g, GLOW.mist, x, H - 92*U, 60*U, .5);
  bank(hF, '#eff5ff', '#a9c0e6', 90);
  house(g, X(-124), hF(X(-124)) + 14*U, 88*U, {...P[1]}, OUT); house(g, X(126), hF(X(126)) + 13*U, 92*U, {...P[0], flip:1, plan:2}, OUT);
  if (W > 560*U){ house(g, X(-262), hF(X(-262)) + 16*U, 84*U, {...P[2], flip:1}, OUT); house(g, X(268), hF(X(268)) + 16*U, 86*U, {...P[3], plan:2}, OUT); pine(g, X(-196), hF(X(-196)) + 12*U, 82*U, r); pine(g, X(200), hF(X(200)) + 12*U, 70*U, r); }
  if (W > 860*U){ house(g, X(-410), hF(X(-410)) + 18*U, 90*U, {...P[3]}, OUT); house(g, X(414), hF(X(414)) + 18*U, 88*U, {...P[1], flip:1}, OUT); pine(g, X(-338), hF(X(-338)) + 12*U, 96*U, r); pine(g, X(342), hF(X(342)) + 12*U, 88*U, r); }
  // lamp posts, and footprints to the tree
  [-72, 74, -334, 338].forEach(u => { const x = X(u), y = hF(x) + 22*U, q = U; g.fillStyle = '#1a2650'; g.fillRect(x - 1.1*q, y - 50*q, 2.2*q, 50*q); g.fillRect(x - 3*q, y - 3*q, 6*q, 3*q); g.fillStyle = '#ffd591'; g.fillRect(x - 3.4*q, y - 60*q, 6.8*q, 9.500*q); g.strokeStyle = '#1a2650'; g.lineWidth = 1.1*q; g.strokeRect(x - 3.4*q, y - 60*q, 6.8*q, 9.5*q); g.fillStyle = '#f5f9ff'; g.beginPath(); g.ellipse(x, y - 60.5*q, 5.4*q, 2.7*q, 0, Math.PI, 0); g.fill(); OUT.lights.push([x, y - 55*q, 34*q, 1]); OUT.pools.push([x, y + 3*q, 30*q, 7*q]); });
  const lowr = lowY; g.fillStyle = 'rgba(120,150,205,.5)';
  for (let i = 0; i < 15; i++){ const t = i/14, x = X(lerp(-92, -24, t) + Math.sin(t*4)*5), y = hF(W/2) + lerp(26, 38, t)*U; g.beginPath(); g.ellipse(x + (i%2 ? 1.7 : -1.7)*U, y, 2.1*U, 1.05*U, -.3, 0, TAU); g.fill(); }
  bank(lowr, '#fbfdff', '#c3d4ef', 60);
  g.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < W/7; i++){ g.globalAlpha = .3 + r()*.6; g.fillRect(r()*W, H - r()*66*U, 1, 1); } g.globalAlpha = 1;
  if (W > 700){ pine(g, 26*U, H + 14*U, 236*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); pine(g, 96*U, H + 20*U, 150*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); pine(g, W - 30*U, H + 14*U, 216*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); }
  const q = fit(gl, W, TOWN.h, 1); q.translate(0, -TOWN.top); q.globalCompositeOperation = 'lighter';
  OUT.pools.forEach(([x,y,a,b]) => { q.save(); q.translate(x, y); q.scale(1, b/a); spr(q, GLOW.warm, 0, 0, a*1.25, .5); q.restore(); }); OUT.lights.forEach(([x,y,a,s]) => spr(q, GLOW.warm, x, y, a*1.5, s*.62));
}
/* people in the snow: still most of the time, they hop, wave or twirl when touched */
let fG = null, FTOP = 0; const ACT = {snow:-9, pink:-9, teach:-9};
const folkY = u => Math.min(hF(W/2 + u*U) + 34*U, lowY(W/2 + u*U) - 5*U);
function paintFolk(){
  if (!fG) return; const g = fG, hair = '#4b323c'; g.save(); g.setTransform(1,0,0,1,0,0); g.clearRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); g.save(); g.translate(0, -FTOP);
  const F = (u, d, h, o) => figure(g, W/2 + u*U, folkY(u) + d*U, h*U, o), hop = (k, n) => { const e = T - ACT[k] - n*.13; return e > 0 && e < 1.35 ? Math.abs(Math.sin(e*Math.PI/.45))*(1 - e/1.5)*7*U : 0; };
  const es = T - ACT.snow, sx = W/2 - 122*U, sy = folkY(-122); g.save(); if (es > 0 && es < 2.4){ g.translate(sx, sy); g.rotate(Math.sin(es*13)*.16*Math.exp(-es*1.9)); g.translate(-sx, -sy - hop('snow', 0)*.6); } snowman(g, sx, sy, 27*U); g.restore();
  F(-141, 2, 17, {coat:'#c9535a', hat:'#f2c46d', arms:[[-2.2,3.6],[3.4,6.6]], look:.4, lift:hop('snow', 1)}); F(-101, 3, 16, {coat:'#4f8fb0', hat:'#d8646a', arms:[[-3.3,6.2],[2.3,3.8]], look:-.4, scarf:'#f6e3b4', lift:hop('snow', 2)});
  const ep = clamp((T - ACT.pink)/2.1, 0, 1), k = ep*ep*(3-2*ep); F(-80, 4, 17.5, {coat:'#e3a3b1', skirt:3.2, hair, bun:1, arms:[[-1.1,11.7],[1.1,11.7]], elbow:[[-2.9,9],[2.9,9]], legs:[[[0,3],[0,0]],[[.5,3],[2.2,2],[.35,1.5]]], boot:'#f0c3c6', lift:Math.sin(Math.PI*ep)*3.5*U, sx:Math.cos(k*TAU*3)});
  const et = T - ACT.teach, wave = et > 0 && et < 2.4; F(100, 3, 28, {coat:'#5a79b8', skirt:2.6, head:1.18, hair, bun:1, bunx:.35, arms:[[-3.4,3.7], wave ? [2.9 + Math.sin(et*11)*.7, 9.3] : [3.4,3.7]], elbow:wave ? [[-2.4,5],[2.9,6.4]] : null, scarf:'#f3ead2', tail:1, look:-.2});
  F(86, 4, 17, {coat:'#e0b25a', hat:'#5b86c4', arms:[[-2.4,4],[2.9,6.6]], look:.4, lift:hop('teach', 0)}); F(114, 4, 16.5, {coat:'#7fae95', hat:'#d8646a', arms:[[-3.1,6.7],[2.8,4.4]], look:-.4, lift:hop('teach', 1)}); F(125, 5, 15.5, {coat:'#c9535a', hat:'#f5f7fc', arms:[[-3,4.7],[2.2,3.6]], look:-.4, lift:hop('teach', 2)});
  g.restore();
}
function layFolk(){ const c = $('#folkC'), h = 100*U; FTOP = H - 118*U; fG = fit(c, W, h); c.style.top = FTOP + 'px'; paintFolk(); }

/* ---------- small secrets, all optional ---------- */
const found = new Set(); let sayT, exploring = false;
function say(k, x, y){ const e = $('#say'); clearTimeout(sayT); e.textContent = CARD.secrets[k] || k; e.style.left = '0px'; e.classList.remove('on'); const w = e.offsetWidth; e.style.left = clamp(x - w/2, 10, W - w - 10) + 'px'; e.style.top = Math.max(8, y - e.offsetHeight - 12) + 'px'; void e.offsetWidth; e.classList.add('on'); sayT = setTimeout(() => e.classList.remove('on'), 3400); }
const spots = () => { const V = u => W/2 + u*U, L = [
  {k:'snow', x:V(-126), y:folkY(-122) - 14*U, r:22*U}, {k:'pink', x:V(-80), y:folkY(-80) - 9*U, r:15*U}, {k:'teach', x:V(104), y:folkY(100) - 15*U, r:26*U},
  {k:'homeL', x:V(-126), y:hF(V(-124)) - 30*U, r:34*U}, {k:'homeR', x:V(130), y:hF(V(126)) - 32*U, r:34*U}, {k:'church', x:V(201), y:hB(V(212)) - 34*U, r:34*U}, {k:'tree', x:W/2, y:TB.y + TB.h*.42, r:52*U}, {k:'moon', x:MOON.x, y:MOON.y, r:MOON.r + 12}]; return L.filter(s => s.x > 16 && s.x < W - 16); };
function touchSecret(k){
  const s = spots().find(q => q.k === k), notes = (a, g = .13) => chimeUp(a, g); if (!s) return; buzz(8);
  if (k === 'snow'){ ACT.snow = T; burst(s.x, s.y - 14*U, 16, .35); notes([329.63, 293.66, 392]); }
  if (k === 'pink'){ ACT.pink = T; burst(s.x, s.y - 8*U, 14, .3, true); notes([523.25, 659.25, 783.99, 880, 1046.5], .15); }
  if (k === 'teach'){ ACT.teach = T; notes([261.63, 329.63, 392, 523.25], .13); }
  if (k === 'homeL' || k === 'homeR'){ const hx = W/2 + (k === 'homeL' ? -124 : 126)*U, near2 = OUT.smoke.reduce((p, q) => Math.abs(q[0] - hx) < Math.abs(p[0] - hx) && q[1] > hF(W/2) - 110*U ? q : p, [1e9, 0, 0]); FLASH.push({x:s.x, y:s.y + 10*U, r:92*U, t:0}); notes(k === 'homeL' ? [392, 493.88, 587.33] : [349.23, 440, 523.25]); if (near2[0] < 1e8) for (let i = 0; i < 4; i++) setTimeout(() => puffs.push({x:near2[0], y:near2[1], t:0, k:near2[2], h:1}), i*420); }
  if (k === 'church'){ [0, 900, 1800].forEach(d => setTimeout(() => { FLASH.push({x:W/2 + 201*U, y:hB(W/2 + 212*U) - 40*U, r:80*U, t:0}); if (soundOn && actx) bell(bus, 220, actx.currentTime + .01, .3); }, d)); }
  if (k === 'tree'){ const t = $('#lights'); t.classList.remove('dance'); void t.offsetWidth; t.classList.add('dance'); for (let i = 0; i < 9; i++) setTimeout(() => burst(W/2 + rnd(-1,1)*TB.w*.36*(1 - i/11), TB.y + TB.h*(.12 + i*.085), 6, .22, true), i*110); notes([783.99, 659.25, 587.33, 523.25, 440, 392], .11); }
  if (k === 'moon'){ lastSh = -9e9; meteors(); }
  say(k, s.x, k === 'tree' ? TB.y + TB.h*.3 : s.y - s.r*.8); found.add(k); if (exploring) tally();
}
function tally(){ const L = spots(), n = L.filter(s => found.has(s.k)).length; $('#tally').textContent = n < L.length ? `小鎮的秘密　${n}／${L.length}` : CARD.allFound; document.querySelectorAll('.spot').forEach(e => e.classList.toggle('seen', found.has(e.dataset.k)));
  if (n === L.length && !tally.done){ tally.done = true; setTimeout(() => { ACT.snow = ACT.pink = ACT.teach = T; lastSh = -9e9; meteors(); chimeUp([261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5], .14); for (let i = 0; i < 7; i++) setTimeout(() => burst(rnd(W*.1, W*.9), rnd(H*.12, H*.5), 22, .7, i % 2 === 0), i*230); }, 2200); } }
function layoutSpots(){ const h = $('#spots'); h.innerHTML = ''; spots().forEach((s, i) => { const e = document.createElement('button'), z = Math.max(46, Math.min(s.r*2, 92)); e.className = 'spot'; e.dataset.k = s.k; e.setAttribute('aria-label', '小鎮的秘密'); e.style.cssText = `left:${s.x - z/2}px;top:${s.y - z/2}px;width:${z}px;height:${z}px;z-index:${s.k === 'tree' ? 0 : s.k.startsWith('home') || s.k === 'church' ? 1 : 2}`; e.innerHTML = `<svg viewBox="-12 -12 24 24" style="animation-delay:${-i*.63}s"><path d="M0-11 2-2 11 0 2 2 0 11-2 2-11 0-2-2Z"/></svg>`; e.onclick = () => touchSecret(s.k); h.appendChild(e); }); tally(); }
function explore(on){ exploring = on; $('#tour').classList.toggle('on', on); hideHint(); $('#say').classList.remove('on'); if (on){ away(true); $('#dusk').classList.remove('on'); $('#sky').classList.remove('far'); layoutSpots(); } else { $('#dusk').classList.add('on'); $('#sky').classList.add('far'); away(false); } }
setInterval(() => { if (scene !== 'window' && !document.hidden && (!card.classList.contains('show') || card.classList.contains('away'))) ACT[Math.random() < .5 ? 'pink' : Math.random() < .5 ? 'teach' : 'snow'] = T; }, 5200);
addEventListener('pointerdown', e => { TAP = [e.clientX, e.clientY]; }, true); let TAP = [0, 0];
addEventListener('pointerup', e => { const [x, y] = TAP; if (Math.hypot(e.clientX - x, e.clientY - y) > 9 || e.target.closest('button,.slip,#gift,#book')) return;
  if (scene === 'window'){ if (fogReady && !windowOpened) twirl(x, y); return; } if (card.classList.contains('show') || scene === 'lake') return; const s = spots().filter(q => q.k !== 'tree' && q.k !== 'moon').find(q => Math.hypot(q.x - x, q.y - y) < Math.max(q.r, 20)); if (s) touchSecret(s.k); }, true);

let treeModel = null;
function paintTreeAll(){
  const w = 184*U, h = 240*U; TB = {x: W/2 - w/2, y: H - 46*U - h*.985, w, h}; Object.assign($('#tree').style, {left:TB.x+'px', top:TB.y+'px', width:w+'px', height:h+'px'});
  treeModel = paintTree(fit($('#treeC'), w, h), w, h, seeded(3));
  const a = fit($('#lt1'), w, h), b = fit($('#lt2'), w, h); a.globalCompositeOperation = b.globalCompositeOperation = 'lighter'; paintTreeLights([a, b], w, h, treeModel);
  const tc = $('#topper'), t = fit(tc, w*1.2, w*1.2), tx = w*.6, ty = w*.6; tc.style.left = -w*.1 + 'px'; tc.style.top = h*.066 - w*.6 + 'px'; spr(t, GLOW.bulb, tx, ty, w*.46, .85); t.globalAlpha = .6; t.fillStyle = '#fff3cf'; spark4(t, tx, ty, w*.17); t.globalAlpha = 1; star5(t, tx, ty, w*.078, '#d9a94e', '#fff0bf');
  const hc = $('#halo'), hg = fit(hc, w*2.4, h*1.7, 1); hc.style.left = -w*.7 + 'px'; hc.style.top = -h*.3 + 'px'; hg.save(); hg.scale(1, (h*1.7)/(w*2.4)); spr(hg, GLOW.warm, w*1.2, w*1.2, w*1.2, .55); hg.restore();
}
let farX = 0;
function setCam(y, fx = 0){ camY = y; farX = fx; $('#near').style.transform = `translate3d(0,${y}px,0)`; $('#farC').style.transform = `translate3d(0,${y*.82 + fx}px,0)`; }

/* ---------- the room ---------- */
let dG = null, dAng = .5, dSpin = 0, MB = [0,0,0,0];
function twirl(x, y){ if (!dG) return; const cy = WR.y + WR.h - 60;
  if (Math.abs(x - MB[0]) < MB[2] && Math.abs(y - MB[1]) < MB[3]){ dSpin = 9; burst(MB[0], MB[1] - MB[3]*.3, 12, .3, true); chimeUp([523.25, 659.25, 783.99, 1046.5], .13); say('dancer', MB[0], MB[1] - MB[3]); $('#wink').classList.remove('on'); }
  else if (Math.abs(x - W/2) < 34 && y > cy - 85 && y < cy + 70){ const f = $('#flame'); f.classList.remove('leap'); void f.offsetWidth; f.classList.add('leap'); burst(W/2, WR.y + WR.h - 108, 10, .22, true); chimeUp([392, 523.25], .12); say('candle', W/2, WR.y + WR.h - 150); } }
const arch = (o = 0) => { const {x,y,w,h,rise} = WR; return `M${x-o} ${y+h} V${y+rise} A${w/2+o} ${rise+o} 0 0 1 ${x+w+o} ${y+rise} V${y+h}`; };
function inArch(px, py){ const {x,y,w,h,rise} = WR; if (px < x || px > x+w || py > y+h || py < y) return false; if (py >= y + rise) return true; const a = (px - x - w/2)/(w/2), b = (py - y - rise)/rise; return a*a + b*b <= 1; }
function layoutWindow(){
  let top = clamp(H*.092, 58, 84), h = H - top - clamp(H*.235, 150, 200), w = Math.min(W - 2*Math.max(42, W*.115), 470, h*.8); if (OG){ top = 44; h = H - 44 - 92; w = 430; }
  WR = {x:(W-w)/2, y:top, w, h, rise:w*.37};
  Object.assign($('#fogHit').style, {left:WR.x+'px', top:WR.y+'px', width:w+'px', height:h+'px'});
}
function paintRoom(){
  const c = $('#roomC'), g = fit(c, W, H), {x,y,w,h,rise} = WR, r = seeded(17), cx = x + w/2, by = y + h;
  const wl = g.createRadialGradient(cx, by, 30, cx, by, Math.max(W,H)*.8); wl.addColorStop(0, '#27376e'); wl.addColorStop(.3, '#17244f'); wl.addColorStop(1, '#090f26'); g.fillStyle = wl; g.fillRect(0, 0, W, H);
  // wallpaper: a tone-on-tone snowflake damask, and panelling below the sill
  g.strokeStyle = 'rgba(150,178,232,.085)'; const st = 46; for (let j = 0; j*st*.86 < by + 20; j++) for (let i = -1; i*st < W + st; i++) snowflake(g, i*st + (j%2)*st/2 + ((W/2) % st), j*st*.86 + 10, 11, 1, (i + j)*.5);
  const dado = by + 58; g.fillStyle = '#111c42'; g.fillRect(0, dado, W, H - dado); [[0,'#3b4f8c'],[2,'#5b71ae'],[4,'#22315f'],[8,'#0b132f']].forEach(([o,k]) => { g.fillStyle = k; g.fillRect(0, dado + o, W, 2); });
  const pw = Math.min(210, W*.42), n = Math.ceil(W/2/(pw+16)) + 1; for (let i = -n; i <= n; i++){ const X = cx + (i-.5)*(pw + 16) + 8, Y = dado + 24; g.strokeStyle = '#0a122d'; g.lineWidth = 2.5; g.strokeRect(X, Y, pw, H); g.strokeStyle = 'rgba(120,146,206,.4)'; g.lineWidth = 1; g.strokeRect(X + 2.5, Y + 2.5, pw - 5, H); }
  // moulded casing
  const cs = 30, prof = [.97,.95,.84,.72,.7,.8,.9,.96,.99,1,.99,.98,.97,.96,.95,.94,.94,.95,.78,.66,.74,.86,.95,.98,.95,.88,.78,.68,.62,.56];
  g.save(); g.shadowColor = 'rgba(0,2,16,.8)'; g.shadowBlur = 24*DPR; g.shadowOffsetY = 8*DPR; g.fillStyle = '#8494b6'; g.fill(new Path2D(arch(cs) + 'Z')); g.restore();
  for (let o = cs; o > 0; o--){ const v = prof[cs - o], gr = g.createLinearGradient(x - cs, y, x + w + cs, y + h*.8), C = (k, q) => `rgb(${Math.round(232*k*q)},${Math.round(239*k*q)},${Math.round(252*k*q)})`; gr.addColorStop(0, C(v, 1)); gr.addColorStop(.5, C(v, .95)); gr.addColorStop(1, C(v, .84)); g.strokeStyle = gr; g.lineWidth = 1.7; g.stroke(new Path2D(arch(o - .5))); }
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(new Path2D(arch(0) + 'Z')); g.globalCompositeOperation = 'source-over';
  // fanlight, one tall pane beneath it
  const ty = y + rise, bars = new Path2D(); [36, 63, 90, 117, 144].forEach(a => { const t = a*Math.PI/180; bars.moveTo(cx - Math.cos(t)*w*.15, ty - Math.sin(t)*rise*.36); bars.lineTo(cx - Math.cos(t)*w*.5, ty - Math.sin(t)*rise); }); bars.moveTo(cx - w*.15, ty); bars.ellipse(cx, ty, w*.15, rise*.36, 0, Math.PI, 0); bars.moveTo(x, ty); bars.lineTo(x + w, ty);
  g.save(); g.clip(new Path2D(arch(0) + 'Z')); g.save(); g.shadowColor = 'rgba(2,6,26,.55)'; g.shadowBlur = 7*DPR; g.shadowOffsetY = 3*DPR; g.strokeStyle = '#76879f'; g.lineWidth = 8; g.stroke(bars); g.restore(); g.strokeStyle = '#9badcd'; g.lineWidth = 7.5; g.stroke(bars); g.strokeStyle = '#eef3fb'; g.lineWidth = 4.2; g.stroke(bars); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1; g.stroke(bars);
  g.strokeStyle = 'rgba(4,10,34,.5)'; g.lineWidth = 9; g.stroke(new Path2D(arch(1))); g.restore();
  // evergreen garland along the arch
  const pts = [], lt = []; const R1 = w/2 + 17, R2 = rise + 17, N = Math.round(w*.42); for (let i = 0; i <= N; i++){ const a = Math.PI*(1 + i/N), X = cx + Math.cos(a)*R1, Y = ty + Math.sin(a)*R2; pts.push([X, Y + Math.sin(i*.35)*2, a + Math.PI/2]); } for (let k = 1; k < 24; k++) for (const s of [-1,1]) pts.push([cx + s*(R1 + Math.sin(k*.5)*2), ty + k*4.4, Math.PI/2 + s*.12]); const tip = []; for (let k = 24; k < 34; k++) for (const s of [-1,1]) tip.push([cx + s*(R1 + Math.sin(k*.5)*2), ty + k*4.4, Math.PI/2]);
  const q = clamp(w/300, .9, 1.35); g.save(); g.shadowColor = 'rgba(0,3,20,.7)'; g.shadowBlur = 8*DPR; g.shadowOffsetY = 5*DPR; needles(g, pts, r, 12*q, 4, ['#0c2b30']); g.restore();
  needles(g, pts, r, 15*q, 13, ['#0f3436','#164643','#1d5a50','#123c42']); needles(g, pts, r, 13*q, 8, ['#2f7a68','#3e8d78','#246456']); needles(g, pts, r, 11*q, 2, ['#cfe3f0','#a9cbdc']); tip.forEach((t, i) => needles(g, [t], r, (12 - i*.42)*q, 11 - Math.floor(i/3), ['#164643','#1d5a50','#2f7a68','#3e8d78']));
  const ball = (X, Y, z, a, b) => { const k = g.createRadialGradient(X - z*.35, Y - z*.4, z*.08, X, Y, z); k.addColorStop(0, '#fff'); k.addColorStop(.28, a); k.addColorStop(1, b); g.fillStyle = k; g.beginPath(); g.arc(X, Y, z, 0, TAU); g.fill(); };
  pts.forEach(([X,Y], i) => { if (i % 13 === 5) ball(X + (r()-.5)*9, Y + 4 + r()*5, 5.2*q, ...(i % 2 ? ['#e6ecf7','#7488b0'] : ['#ecca86','#8c6530'])); if (i % 11 === 2) for (let k = 0; k < 3; k++) ball(X + [-3,3,0][k], Y + [0,0,-4][k], 2.5*q, '#d8584c', '#771d2a'); if (i % 8 === 3) lt.push([X + (r()-.5)*10, Y + (r()-.5)*8]); });
  let drape = null;
  // velvet curtains, gathered at gold cords
  const rod = y - 40, tie = y + h*.6, wt = Math.max(x + w*.035, 46), wn = Math.max(x*.4, 15), wb = wt*1.06;
  [0, 1].forEach(sd => { g.save(); if (sd){ g.translate(W, 0); g.scale(-1, 1); }
    const E = t => [[wt*t, rod],[wt*t*.98, y + h*.26],[wn*t*1.5, tie - 70],[wn*t, tie],[wn*t*1.45, tie + 60],[wb*t*.94, H*.86],[wb*t, H + 14]], path = (a, b) => { const A = E(a), B = E(b), p = new Path2D(); p.moveTo(...A[0]); p.bezierCurveTo(...A[1], ...A[2], ...A[3]); p.bezierCurveTo(...A[4], ...A[5], ...A[6]); p.lineTo(...B[6]); p.bezierCurveTo(...B[5], ...B[4], ...B[3]); p.bezierCurveTo(...B[2], ...B[1], ...B[0]); p.closePath(); return p; };
    drape = path(0, 1); g.save(); g.shadowColor = 'rgba(0,2,16,.85)'; g.shadowBlur = 20*DPR; g.shadowOffsetX = (sd ? -7 : 7)*DPR; g.fillStyle = '#0b1536'; g.fill(path(0, 1)); g.restore();
    const f = Math.max(4, Math.round(wt/27)), sub = 9; let at = []; for (let i = 0, a = 0; i < f; i++){ const z = 1 + (r()-.5)*.5; at.push([a, z]); a += z; } const tot = at.reduce((s, v) => s + v[1], 0);
    at.forEach(([a, z], i) => { for (let j = 0; j < sub; j++){ const t0 = (a + z*j/sub)/tot, t1 = Math.min(1, (a + z*(j+1)/sub)/tot + .004), v = Math.pow(.5 - .5*Math.cos(TAU*((j+.5)/sub*.92 + .04)), 1.25), k = .82 + .18*Math.sin(i*2.3); g.fillStyle = `rgb(${Math.round(lerp(7,66,v)*k)},${Math.round(lerp(13,96,v)*k)},${Math.round(lerp(38,186,v)*k)})`; g.fill(path(t0, t1)); } });
    const vs = g.createLinearGradient(0, rod, 0, H); vs.addColorStop(0, 'rgba(2,5,22,.6)'); vs.addColorStop(.18, 'rgba(2,5,22,.08)'); vs.addColorStop((tie-rod)/(H-rod) - .03, 'rgba(2,5,22,.0)'); vs.addColorStop((tie-rod)/(H-rod) + .01, 'rgba(2,5,22,.42)'); vs.addColorStop((tie-rod)/(H-rod) + .14, 'rgba(2,5,22,.05)'); vs.addColorStop(1, 'rgba(2,5,22,.6)'); g.fillStyle = vs; g.fill(path(0, 1));
    const B = E(1), ed = new Path2D(); ed.moveTo(...B[0]); ed.bezierCurveTo(...B[1], ...B[2], ...B[3]); ed.bezierCurveTo(...B[4], ...B[5], ...B[6]); g.strokeStyle = '#8b6a36'; g.lineWidth = 3; g.stroke(ed); g.strokeStyle = '#e6c88a'; g.lineWidth = 1.1; g.stroke(ed);
    for (let k = 0; k < 2; k++){ g.strokeStyle = '#7a5a2a'; g.lineWidth = 4.2; g.beginPath(); g.moveTo(-4, tie - 9 + k*6); g.quadraticCurveTo(wn*.6, tie + 5 + k*6, wn + 2, tie + k*4); g.stroke(); g.strokeStyle = '#ecd096'; g.lineWidth = 2; g.stroke(); }
    const X = wn + 2, Y = tie + 6; g.strokeStyle = '#d7b571'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X, Y - 4); g.lineTo(X, Y + 12); g.stroke(); ball(X, Y + 14, 5, '#efd295', '#83602c'); for (let k = -5; k <= 5; k++){ g.strokeStyle = k % 2 ? '#e9cb8c' : '#a88243'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(X + k*.6, Y + 18); g.quadraticCurveTo(X + k*1.1, Y + 30, X + k*1.25, Y + 45 - Math.abs(k)*.5); g.stroke(); } g.fillStyle = '#c69f5c'; g.fillRect(X - 4.5, Y + 19, 9, 2.4);
    g.restore(); });
  const la = fit($('#bulbA'), W, H, 1), lb = fit($('#bulbB'), W, H, 1), hid = X => lt2 => la.isPointInPath(drape, X, lt2); lt.forEach(([X,Y], i) => { if (!hid(X + 5)(Y) && !hid(W - X + 5)(Y) && !hid(X - 5)(Y) && !hid(W - X - 5)(Y)) spr(i % 2 ? la : lb, GLOW.bulb, X, Y, 15*q, 1); });
  const rg = g.createLinearGradient(0, rod - 7, 0, rod + 3); rg.addColorStop(0, '#8b6a36'); rg.addColorStop(.35, '#f8e6b8'); rg.addColorStop(1, '#7a5828'); g.save(); g.shadowColor = 'rgba(0,2,16,.7)'; g.shadowBlur = 8*DPR; g.shadowOffsetY = 4*DPR; g.fillStyle = rg; g.fillRect(0, rod - 7, W, 9); g.restore();
  for (let X = 9; X < wt - 4; X += 26) for (const Z of [X, W - X]){ g.strokeStyle = '#a58044'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(Z, rod - 2, 3.4, 8, 0, 0, TAU); g.stroke(); g.strokeStyle = '#f5e0ae'; g.lineWidth = .9; g.stroke(); }
  // the sill
  const sx = x - cs - 12, sw = w + (cs + 12)*2, sy = by - 1; g.save(); g.shadowColor = 'rgba(0,2,14,.8)'; g.shadowBlur = 18*DPR; g.shadowOffsetY = 12*DPR; g.fillStyle = '#8a9bbd'; g.fillRect(sx + 3, sy + 15, sw - 6, 20); g.restore();
  const s1 = g.createLinearGradient(0, sy, 0, sy + 18); s1.addColorStop(0, '#9fb0d0'); s1.addColorStop(1, '#e9eff9'); g.fillStyle = s1; g.beginPath(); g.moveTo(sx + 14, sy); g.lineTo(sx + sw - 14, sy); g.lineTo(sx + sw, sy + 18); g.lineTo(sx, sy + 18); g.fill();
  const s2 = g.createLinearGradient(0, sy + 18, 0, sy + 38); s2.addColorStop(0, '#fafcff'); s2.addColorStop(.3, '#d5dfef'); s2.addColorStop(.62, '#b4c2dc'); s2.addColorStop(.66, '#7f90b4'); s2.addColorStop(1, '#5d6f98'); g.fillStyle = s2; g.fillRect(sx, sy + 18, sw, 14); g.fillRect(sx + 12, sy + 32, sw - 24, 9);
  // a little arrangement on the sill
  const ax = x + w - 34*q, ay = sy + 9; for (const s of [-1, 1]){ const P2 = []; for (let k = 0; k < 14; k++) P2.push([ax + s*k*2.7*q, ay - 2 - Math.sin(k*.22)*5*q, s > 0 ? -.2 : Math.PI + .2]); needles(g, P2, r, 11*q, 11, ['#123c42','#1d5a50','#2f7a68','#3e8d78']); needles(g, P2, r, 9*q, 1, ['#cfe3f0']); } ball(ax - 11*q, ay - 3, 9*q, '#e9eef8', '#6d82ad'); ball(ax + 8*q, ay - 2, 7.4*q, '#ecca86', '#8c6530'); ball(ax + 20*q, ay + 1, 3*q, '#d8584c', '#771d2a'); ball(ax + 25*q, ay - 1, 3*q, '#d8584c', '#771d2a'); ball(ax - 1*q, ay + 3, 3*q, '#d8584c', '#771d2a');
  // the music box
  const mq = clamp(w/330, .84, 1.3), mb = $('#mbox'), mx = x + Math.max(w*.17, 44*mq); mb.style.left = (mx - 42) + 'px'; mb.style.top = (sy + 15 - 108) + 'px'; mb.style.transform = `scale(${mq})`; MB = [mx, sy - 40*mq, 40*mq, 62*mq]; Object.assign($('#wink').style, {left:(mx + 15*mq) + 'px', top:(sy - 78*mq) + 'px'}); paintMusicBox(fit($('#mboxC'), 84, 112, 3)); dG = fit($('#dancer'), 84, 112, 3); paintDancer(dG, dAng);
  // the candle
  const k = $('#candle'); k.style.top = (sy + 14 - 142) + 'px'; $('#warm').style.top = (sy - 112) + 'px'; $('#dark').style.setProperty('--cy', ((sy - 90)/H*100) + '%'); $('#room').style.transformOrigin = `${cx}px ${y + h*.62}px`; paintCandle();
}
function paintCandle(){
  const g = fit($('#candleC'), 92, 150), br = (a, b) => { const k = g.createLinearGradient(12, 0, 80, 0); k.addColorStop(0, '#7d5b2a'); k.addColorStop(.22, a); k.addColorStop(.34, '#fff1c4'); k.addColorStop(.52, a); k.addColorStop(1, b); return k; };
  g.fillStyle = 'rgba(0,4,24,.5)'; g.beginPath(); g.ellipse(46, 141, 37, 6, 0, 0, TAU); g.fill();
  g.strokeStyle = '#7d5b2a'; g.lineWidth = 6; g.beginPath(); g.ellipse(80, 126, 8, 10, 0, 0, TAU); g.stroke(); g.strokeStyle = '#e6c582'; g.lineWidth = 3; g.stroke();
  g.fillStyle = br('#c99f56','#6d4d22'); g.beginPath(); g.ellipse(46, 135, 34, 8, 0, 0, TAU); g.fill(); g.fillStyle = br('#e2bd76','#93703a'); g.beginPath(); g.ellipse(46, 132, 34, 7.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(84,56,20,.6)'; g.beginPath(); g.ellipse(46, 132.5, 27, 5, 0, 0, TAU); g.fill();
  g.fillStyle = br('#cfa65c','#6d4d22'); g.fillRect(33, 116, 26, 16); g.beginPath(); g.ellipse(46, 132, 13, 3.4, 0, 0, TAU); g.fill();
  const wx = g.createLinearGradient(35, 0, 57, 0); wx.addColorStop(0, '#c9bfae'); wx.addColorStop(.3, '#fffaf0'); wx.addColorStop(.62, '#f4eadb'); wx.addColorStop(1, '#b3a48f'); g.fillStyle = wx; g.fillRect(35, 50, 22, 68); g.beginPath(); g.ellipse(46, 118, 11, 3, 0, 0, TAU); g.fill();
  const up = g.createLinearGradient(0, 50, 0, 84); up.addColorStop(0, 'rgba(255,196,110,.85)'); up.addColorStop(1, 'rgba(255,196,110,0)'); g.fillStyle = up; g.fillRect(35, 50, 22, 34);
  g.fillStyle = '#ffe9c2'; g.beginPath(); g.ellipse(46, 50, 11, 3.2, 0, 0, TAU); g.fill(); g.fillStyle = '#ffd492'; g.beginPath(); g.ellipse(46, 50.4, 7.5, 2, 0, 0, TAU); g.fill();
  g.fillStyle = '#fff6e6'; [[36,72,3.2],[41.5,62,2.4],[54,80,2.8]].forEach(([X,Y,z]) => { g.beginPath(); g.moveTo(X - z, 50); g.lineTo(X - z, Y); g.arc(X, Y, z, Math.PI, 0, true); g.lineTo(X + z, 50); g.fill(); });
  g.strokeStyle = '#2a2026'; g.lineWidth = 1.8; g.lineCap = 'round'; g.beginPath(); g.moveTo(46, 50); g.quadraticCurveTo(45.4, 44, 46.6, 38); g.stroke();
}

/* ---------- fog on the glass ---------- */
const brush = (() => { const [c, g] = off(96, 96, 1), r = g.createRadialGradient(48,48,0,48,48,48); r.addColorStop(0,'#000'); r.addColorStop(.58,'rgba(0,0,0,.96)'); r.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0,0,96,96); return c; })();
let xG = null, fogReady = false, grid = [], gridDone = 0, drips = [];
function paintFog(){
  const {x,y,w,h} = WR; xG = fit($('#fog'), W, H); const g = xG; g.save(); g.beginPath(); g.rect(x - 4, y - 4, w + 8, h + 8); g.clip();
  let [a, ag] = off(W/12, H/12, 1); ag.imageSmoothingQuality = 'high'; const D = (c, X, Y, ww, hh) => ag.drawImage(c, X/12, Y/12, ww/12, hh/12);
  D($('#skyC'), 0, 0, W, H); D($('#farC'), 0, FAR.top + camY*.82 + farX, W, FAR.h); D($('#townC'), 0, TOWN.top + camY, W, TOWN.h); ag.globalCompositeOperation = 'lighter'; D($('#glowC'), 0, TOWN.top + camY, W, TOWN.h); ag.globalCompositeOperation = 'source-over'; D($('#treeC'), TB.x, TB.y + camY, TB.w, TB.h);
  for (const k of [7, 4, 2]){ const [b, bg] = off(W/k, H/k, 1); bg.imageSmoothingEnabled = true; bg.imageSmoothingQuality = 'high'; bg.drawImage(a, 0, 0, W/k, H/k); a = b; }
  g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, W, H);
  const v = g.createRadialGradient(x+w/2, y+h*.52, w*.1, x+w/2, y+h*.5, h*.72); v.addColorStop(0, 'rgba(176,197,230,.56)'); v.addColorStop(.55, 'rgba(192,210,238,.66)'); v.addColorStop(1, 'rgba(232,240,252,.9)'); g.fillStyle = v; g.fillRect(x - 4, y - 4, w + 8, h + 8);
  for (let i = 0; i < w*h/70; i++){ g.fillStyle = `rgba(255,255,255,${rnd(.03,.17)})`; g.fillRect(x + Math.random()*w, y + Math.random()*h, rnd(.5,1.5), rnd(.5,1.5)); }
  // feather frost creeping in from the edges
  const plume = (px, py, a0, L) => { let X = px, Y = py, an = a0; const bend = rnd(-.035,.035), n = Math.round(L/2.6); for (let i = 0; i < n; i++){ const t = i/n; an += bend + rnd(-.02,.02); const X2 = X + Math.cos(an)*2.6, Y2 = Y + Math.sin(an)*2.6; g.strokeStyle = `rgba(255,255,255,${.75*(1-t*.6)})`; g.lineWidth = 1.2*(1-t) + .35; g.beginPath(); g.moveTo(X, Y); g.lineTo(X2, Y2); g.stroke();
      const bl = L*.34*Math.sin(Math.PI*Math.min(1, t*1.15 + .12))*(1-t*.35); if (i % 2 === 0) for (const s of [-1,1]){ const b = an + s*.95, q = bl*rnd(.65,1.05), ex = X + Math.cos(b)*q, ey = Y + Math.sin(b)*q; g.strokeStyle = `rgba(255,255,255,${.36*(1-t*.5)})`; g.lineWidth = .7; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(b - s*.3)*q*.5, Y + Math.sin(b - s*.3)*q*.5, ex, ey); g.stroke();
        for (let k = 1; k < 5; k++){ const u = k/5, bx = lerp(X, ex, u), by2 = lerp(Y, ey, u), l = q*.24*(1-u*.6), c = b + s*.7; g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = .5; g.beginPath(); g.moveTo(bx, by2); g.lineTo(bx + Math.cos(c)*l, by2 + Math.sin(c)*l); g.moveTo(bx, by2); g.lineTo(bx + Math.cos(b - s*.7)*l, by2 + Math.sin(b - s*.7)*l); g.stroke(); } }
      X = X2; Y = Y2; } };
  g.lineCap = 'round'; const S = clamp(w/300, .9, 1.4), rise = WR.rise;
  for (let i = 0; i < 9; i++){ const s = i % 2 ? 1 : -1, bx = s < 0 ? x : x + w; plume(bx, y + h - rnd(0, h*.24), (s < 0 ? -1.05 : -Math.PI + 1.05) + rnd(-.45,.45), rnd(52,104)*S); }
  for (let i = 0; i < 8; i++){ const s = i % 2 ? 1 : -1; plume(x + w/2 + s*rnd(w*.12, w*.5), y + h, -Math.PI/2 - s*rnd(.1,.6), rnd(30,66)*S); }
  for (let i = 0; i < 9; i++){ const a1 = Math.PI*(1 + (i + .5)/9), X = x + w/2 + Math.cos(a1)*w*.5, Y = y + rise + Math.sin(a1)*rise; plume(X, Y, a1 + Math.PI + rnd(-.5,.5), rnd(26,48)*S); }
  for (let i = 0; i < 6; i++){ const s = i % 2 ? 1 : -1; plume(s < 0 ? x : x + w, y + rise + rnd(0, h*.42), (s < 0 ? 0 : Math.PI) + rnd(-.6,.6), rnd(24,46)*S); }
  for (let i = 0; i < w*h/620; i++){ const X = x + Math.random()*w, Y = y + Math.random()*h, z = Math.pow(Math.random(), 3)*2.6 + .5, k = g.createLinearGradient(X, Y - z, X, Y + z); k.addColorStop(0, 'rgba(60,88,146,.42)'); k.addColorStop(1, 'rgba(255,255,255,.6)'); g.fillStyle = k; g.beginPath(); g.arc(X, Y, z, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(X - z*.4, Y - z*.5, z*.4, z*.4); }
  g.restore();
  grid = []; gridDone = 0; for (let Y = y + 11; Y < y + h; Y += 22) for (let X = x + 11; X < x + w; X += 22) if (inArch(X, Y)) grid.push([X, Y, false]);
}
const BR = () => clamp(WR.w*.105, 30, 46);
function wipeDot(px, py, r){ xG.globalCompositeOperation = 'destination-out'; xG.drawImage(brush, px - r, py - r, r*2, r*2); const rr = (r*.8)**2; for (const c of grid) if (!c[2] && (c[0]-px)**2 + (c[1]-py)**2 < rr){ c[2] = true; gridDone++; } }
function wipeLine(ax, ay, bx, by){ const r = BR(), n = Math.max(1, Math.ceil(Math.hypot(bx-ax, by-ay)/(r/3))); for (let i = 1; i <= n; i++) wipeDot(lerp(ax,bx,i/n), lerp(ay,by,i/n), r); if (Math.random() < .1) drips.push({x: bx + rnd(-r*.6, r*.6), y: by + r*.6, v: rnd(26,54), t: 0, m: rnd(1.2,2.8), w: rnd(1.6,3)}); }
function stepDrips(dt){ if (!xG) return; xG.globalCompositeOperation = 'destination-out'; xG.lineCap = 'round'; xG.strokeStyle = '#000'; for (let i = drips.length - 1; i >= 0; i--){ const d = drips[i]; d.t += dt; if (d.t < 0) continue; const ny = d.y + d.v*dt*(.5 + .5*Math.sin(d.t*5 + d.x)); xG.lineWidth = d.w; xG.beginPath(); xG.moveTo(d.x, d.y); xG.lineTo(d.x, ny); xG.stroke(); d.y = ny; if (d.t > d.m || d.y > WR.y + WR.h) drips.splice(i, 1); } }
async function writeHello(quick){
  const {x,y,w,h,rise} = WR, top = rise + 12, bot = h*.62 - 12*U, two = Math.min(w*.3, (bot - top)/1.95, 132), one = Math.min(w*.25, (bot - top)/1.05, 124), mid = (top + bot)/2, solo = two < one*.82, ms = off(4, 4, 1)[1]; let sz = solo ? one : two;
  ms.font = `${sz}px "Pinyon Script","Snell Roundhand",cursive`; sz *= Math.min(1, w*.84/ms.measureText(solo ? 'Hi, ' + CARD.name : CARD.name).width);
  const L = solo ? [['Hi, ' + CARD.name, w*.5, mid]] : [['Hi,', w*.3, mid - sz*.42], [CARD.name, w*.53, mid + sz*.52]];
  for (const [txt, tx, tyy] of L){
    const [oc, o] = off(w, h); o.font = `${sz}px "Pinyon Script","Snell Roundhand",cursive`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round'; o.lineWidth = quick ? Math.max(2, sz*.03) : Math.max(.7, sz*.009); o.strokeText(txt, tx, tyy); o.fillText(txt, tx, tyy);
    const tw = o.measureText(txt).width, x0 = tx - tw/2 - sz*.3, x1 = tx + tw/2 + sz*.35, R = sz*.72, [tc, t] = off(R*2, R*2), all = () => { xG.globalCompositeOperation = 'destination-out'; xG.drawImage(oc, x, y, w, h); };
    if (quick){ all(); continue; }
    let px = x0; const speed = (x1 - x0)/(txt.length < 4 ? 850 : 2100); let lastT = performance.now();
    await new Promise(res => { const st = () => { const n = performance.now(), to = Math.min(x1, px + speed*Math.min(60, n - lastT)); lastT = n; for (; px < to; px += 4){ const py = tyy + Math.sin(px*.09)*sz*.22; t.globalCompositeOperation = 'source-over'; t.clearRect(0,0,R*2,R*2); t.drawImage(oc, -(px - R), -(py - R), w, h); t.globalCompositeOperation = 'destination-in'; t.drawImage(brush, 0, 0, R*2, R*2); xG.globalCompositeOperation = 'destination-out'; xG.drawImage(tc, x + px - R, y + py - R, R*2, R*2); } if (Math.random() < .1) squeak(); if (px < x1 - 1 && !windowOpened) requestAnimationFrame(st); else { if (!windowOpened) all(); res(); } }; st(); });
    for (let i = 0; i < 2; i++) drips.push({x: x + rnd(tx - tw*.4, tx + tw*.4), y: y + tyy + sz*.18, v: rnd(16,30), t: -rnd(.2,1.4), m: rnd(1.6,3), w: rnd(1.4,2.2)});
    await sleep(160);
  }
}

/* ---------- guidance ---------- */
const ICO = {
  wipe:'<path d="M3 9c4-5 7 4 11-1s6 1 9-2"/><path d="M3 18c4-5 7 4 11-1s6 1 9-2"/>', stars:'<path d="M4 20 11 13 15 16 22 5"/><circle cx="4" cy="20" r="2"/><circle cx="11" cy="13" r="2"/><circle cx="15" cy="16" r="1.500"/><circle cx="22" cy="5" r="2"/>',
  tree:'<path d="M13 3 6 13h3.500L4 21h18l-5.500-8H20z"/><path d="M13 21v3"/>', bow:'<path d="M13 12C8 5 2 6 3 11s7 4 10 1Zm0 0c5-7 11-6 10-1s-7 4-10 1Z"/><path d="M12 13 7 22M14 13l5 9"/>', up:'<path d="M13 21V5M7 11l6-6 6 6"/>',
  card:'<path d="M5 4h14v18H5z"/><path d="M5 4 14 7v18l-9-3"/>', hand:'<path d="M4 13h18M8 8l-4 5 4 5M18 8l4 5-4 5"/>', star:'<path d="M13 3l2.600 7.400L23 13l-7.400 2.600L13 23l-2.600-7.400L3 13l7.400-2.600z"/>'
};
let hintT; const showHint = (t, d = 0, ico = 'star') => { clearTimeout(hintT); $('#hint').classList.add('off'); hintT = setTimeout(() => { $('#hintText').textContent = t; $('#hintIco').innerHTML = ICO[ico]; $('#hint').classList.remove('off'); }, d + 380); };
const hideHint = () => { clearTimeout(hintT); $('#hint').classList.add('off'); };
const touchAt = (x, y, m) => { const f = $('#touch'); f.className = ''; f.style.left = x + 'px'; f.style.top = y + 'px'; void f.offsetWidth; f.className = 'on ' + m; }, touchOff = () => { $('#touch').className = ''; };

/* ---------- wiping the window ---------- */
(() => { const hit = $('#fogHit'); let down = false, lx = 0, ly = 0, sq = 0;
  hit.addEventListener('pointerdown', e => { if (!fogReady || windowOpened) return; down = true; lx = e.clientX; ly = e.clientY; hit.setPointerCapture(e.pointerId); hideHint(); touchOff(); wipeDot(lx, ly, BR()); squeak(); });
  hit.addEventListener('pointermove', e => { if (!down || windowOpened) return; const p = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (p.length ? p : [e]).forEach(q => { wipeLine(lx, ly, q.clientX, q.clientY); lx = q.clientX; ly = q.clientY; }); if (performance.now() - sq > 260){ sq = performance.now(); squeak(); } chk(); });
  const chk = () => { if (!windowOpened && gridDone/grid.length > .4) openWindow(); }, up = () => { if (down){ down = false; chk(); } }; hit.addEventListener('pointerup', up); hit.addEventListener('pointercancel', up); })();
async function openWindow(){
  windowOpened = true; hideHint(); touchOff(); $('#wink').classList.remove('on'); $('#say').classList.remove('on'); chimeUp([392, 523.25, 659.25, 783.99], .16); $('#fog').style.opacity = 0; $('#fogHit').style.display = 'none';
  await sleep(1300); whoosh(1.8); document.body.classList.add('fly'); $('#room').classList.add('leave'); setCam(0); snowBoost = 1.6;
  await sleep(2700); $('#room').style.display = 'none'; $('#fog').style.display = 'none'; ['#roomC','#bulbA','#bulbB','#fog'].forEach(s => { $(s).width = $(s).height = 1; }); xG = null; dG = null; drips = []; document.body.classList.remove('fly');
  startStars();
}

/* ---------- Scorpius ---------- */
let csNext = 0, csDone = false, K = 10, ox = 0, oy = 0;
const proj = s => [ox + (s.u - SCO.u0)*K, oy + (s.v - SCO.v0)*K];
function layoutStars(){
  $('#sky').setAttribute('viewBox', `0 0 ${W} ${H}`); const bw = SCO.u1 - SCO.u0, bh = SCO.v1 - SCO.v0, top = Math.max(H*(W > H ? .045 : .062), W > H ? 26 : 48); K = Math.min(W*.95/bw, H*(W > H ? .375 : H < 700 ? .39 : .425)/bh, Math.max((TB.y - 172 - top)/bh, H*.33/bh)); ox = W/2 - bw*K/2; oy = top;
  STARS.forEach(s => { [s.x, s.y] = proj(s); if (s.el) s.el.setAttribute('transform', `translate(${s.x} ${s.y})`); if (s.ln) setLine(s); });
  $('#eng').innerHTML = `<g transform="translate(${ox - SCO.u0*K} ${oy - SCO.v0*K}) scale(${K})"><g class="m" stroke-width="${1.05/K}">${SCP.main.map(d => `<path pathLength="1" d="${d}"/>`).join('')}</g><g class="f" stroke-width="${.6/K}">${SCP.fine.map(d => `<path pathLength="1" d="${d}"/>`).join('')}</g></g>`;
  const cx = W/2, cy = oy + bh*K*.5, R = Math.min(bh*K*.56, W*.49); let tk = ''; for (let i = 0; i < 120; i++){ const a = i/120*TAU, l = i % 10 ? 4 : 10; tk += `M${cx + Math.cos(a)*R} ${cy + Math.sin(a)*R}L${cx + Math.cos(a)*(R-l)} ${cy + Math.sin(a)*(R-l)}`; }
  $('#ring').innerHTML = `<g style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#cfe0fb" stroke-width=".8"/><path d="${tk}" stroke="#cfe0fb" stroke-width=".7"/><circle cx="${cx}" cy="${cy}" r="${R-15}" fill="none" stroke="#ecd29c" stroke-width=".6" stroke-dasharray="1 6"/></g>`;
  const b = oy + bh*K + (W > H || H < 700 ? 2 : 14); [['#csName', 30],['#csSub', 58],['#csSub2', 84]].forEach(([s, d]) => { $(s).setAttribute('x', W/2); $(s).setAttribute('y', b + d); });
  const h = STARS.find(s => s.heart); const [lx, ly] = proj({u:20.2, v:15.6}); $('#heartLbl').setAttribute('transform', `translate(${lx} ${ly})`); $('#heartLine').setAttribute('d', `M${h.x + 5} ${h.y + 6}L${lx - 14} ${ly - 5}H${lx - 5}`);
}
const setLine = s => { const p = STARS[s.p]; [['x1',p.x],['y1',p.y],['x2',s.x],['y2',s.y]].forEach(([k,v]) => s.ln.setAttribute(k, v)); };
const uri = c => c.toDataURL();
function startStars(){
  scene = 'stars'; const a = uri(GLOW.star), b = uri(glowSprite([[0,'rgba(255,250,240,1)'],[.1,'rgba(255,196,146,.95)'],[.3,'rgba(255,120,70,.36)'],[1,'rgba(255,90,50,0)']]));
  STARS.forEach(s => { const g = document.createElementNS(SVGNS, 'g'), r = s.heart ? 40 : 34 - s.mag*4.4; g.setAttribute('class', 'st'); g.innerHTML = `<circle class="rg" r="34"/><circle class="rg" r="34"/><image href="${s.heart ? b : a}" x="${-r}" y="${-r}" width="${r*2}" height="${r*2}"/>`; $('#csStars').appendChild(g); s.el = g; });
  layoutStars(); $('#sky').classList.add('on'); STARS[0].el.classList.add('next'); $('#skyHit').style.display = 'block';
  showHint('順著光圈，把星星連起來', 700, 'stars'); setTimeout(() => { if (!csNext) touchAt(STARS[0].x, STARS[0].y, 'tap'); }, 1400);
}
const SCALE = [196,220,261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880,1046.5];
function lightStar(i){
  const s = STARS[i]; s.el.classList.remove('next'); s.el.classList.add('lit'); burst(s.x, s.y, s.heart ? 34 : 13, s.heart ? .6 : .4, s.heart); chime(SCALE[i], .2); buzz(8);
  if (s.heart) { $('#heartLbl').classList.add('in'); $('#heartLine').classList.add('in'); }
  if (s.p >= 0){ const p = STARS[s.p], l = document.createElementNS(SVGNS, 'line'), L = Math.hypot(s.x - p.x, s.y - p.y); l.setAttribute('class', 'csl'); s.ln = l; setLine(s); l.style.strokeDasharray = L; l.style.strokeDashoffset = L; $('#csLines').appendChild(l); requestAnimationFrame(() => requestAnimationFrame(() => { l.style.strokeDashoffset = 0; setTimeout(() => l.style.strokeDasharray = 'none', 700); })); }
  csNext = i + 1; const n = STARS[csNext], gd = $('#guide'); if (n){ n.el.classList.add('next'); const p = STARS[n.p]; gd.style.display = ''; [['x1',p.x],['y1',p.y],['x2',n.x],['y2',n.y]].forEach(([k,v]) => gd.setAttribute(k, v)); if (csNext < 4) touchAt(n.x, n.y, 'tap'); else touchOff(); } else { gd.style.display = 'none'; touchOff(); finishStars(); }
}
(() => { const hit = $('#skyHit'); let down = false; const near = (x, y) => { const n = STARS[csNext]; if (!n) return false; const d = Math.hypot(n.x - x, n.y - y); return d < Math.max(30, K*2.6); };
  hit.addEventListener('pointerdown', e => { if (csDone) return; down = true; hit.setPointerCapture(e.pointerId); if (moonHit(e.clientX, e.clientY)) return meteors(); if (near(e.clientX, e.clientY)){ hideHint(); lightStar(csNext); } else burst(e.clientX, e.clientY, 7, .3); });
  hit.addEventListener('pointermove', e => { if (!down || csDone) return; const n = STARS[csNext]; if (n && Math.hypot(n.x - e.clientX, n.y - e.clientY) < Math.max(20, K*1.7)) lightStar(csNext); });
  const up = () => { down = false; }; hit.addEventListener('pointerup', up); hit.addEventListener('pointercancel', up); })();
async function finishStars(){
  csDone = true; hideHint(); await sleep(450); $('#cs').classList.add('done'); chimeUp([261.63, 392, 523.25, 659.25, 783.99], .16); STARS.forEach((s, i) => setTimeout(() => burst(s.x, s.y, 9, .4), i*90));
  await sleep(4300); await treeStep(); await lakeStep();
  // the scorpion's heart sends down its light
  const h = STARS.find(s => s.heart), gift = $('#gift'); $('#stage').classList.add('show'); gift.style.visibility = 'hidden'; const r = gift.getBoundingClientRect(), tx = r.left + r.width/2, ty = r.top + r.height*.6; burst(h.x, h.y, 40, .7, true); whoosh(1.3);
  comets.push({x0:h.x, y0:h.y, cx:h.x + W*.3, cy:h.y + (ty - h.y)*.15, x1:tx, y1:ty, t:0, dur:1.35, warm:true, end:() => landGift(tx, ty)}); $('#skyHit').style.display = 'none';
}
function treeStep(){ return new Promise(res => { const p = 34, t = $('#treeHit'); Object.assign(t.style, {left:(TB.x - p)+'px', top:(TB.y - p)+'px', width:(TB.w + p*2)+'px', height:(TB.h + p*2)+'px', display:'block'}); $('#hint').style.bottom = (H - TB.y + 14) + 'px'; showHint('輕觸聖誕樹，把它點亮', 0, 'tree'); touchAt(W/2, TB.y + TB.h*.6, 'tap');
  t.addEventListener('click', async () => { t.style.display = 'none'; touchOff(); hideHint(); $('#tree').classList.add('lit'); [261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880].forEach((f, i) => setTimeout(() => { chime(f, .12); burst(W/2 + rnd(-1,1)*TB.w*.36*(1 - i/11), TB.y + TB.h*(.88 - i*.078), 5, .24, true); }, i*185)); await sleep(2050); burst(W/2, TB.y + TB.h*.066, 46, .8, true); chimeUp([523.25, 659.25, 783.99, 1046.5], .1); buzz(18); await sleep(1700); $('#hint').style.bottom = ''; res(); }, {once:true}); }); }
const moonHit = (x, y) => Math.hypot(x - MOON.x, y - MOON.y) < MOON.r + 20; let lastSh = -9e9;
function meteors(){ if (performance.now() - lastSh < 2500) return; lastSh = performance.now(); burst(MOON.x, MOON.y, 24, .6); for (let i = 0; i < 7; i++) setTimeout(() => { const x0 = rnd(W*.3, W*1.05), y0 = rnd(-20, H*.14); comets.push({x0, y0, cx:x0 - W*.2, cy:y0 + H*.12, x1:x0 - rnd(W*.4, W*.7), y1:y0 + rnd(H*.24, H*.38), t:0, dur:rnd(.9,1.4)}); chime([523.25,587.33,659.25,783.99,880,987.77,1046.5][i], .1); }, i*250); }

/* ---------- the frozen lake: she leads the dancer, the children join in ---------- */
let lake = null; const LC = () => H*.56, KIDS = [
  {coat:'#c9535a', hat:'#f5f7fc', scarf:'#f2c46d'}, {coat:'#e0b25a', hat:'#4f7fb4', scarf:'#f5f7fc'}, {coat:'#7fae95', hat:'#d8646a', scarf:'#f6e3b4'},
  {coat:'#5f80c0', hat:'#f2c46d', scarf:'#f5f7fc'}, {coat:'#e3a3b1', skirt:3.1, hair:'#4b323c', bun:1, scarf:'#fff'}, {coat:'#9a7fb8', hat:'#fbf6ec', scarf:'#f2c46d'}],
  SEAT = [[.17,.16],[.82,.12],[.9,.5],[.1,.56],[.72,.88],[.26,.9]], NOTE6 = [261.63,329.63,392,440,523.25,659.25];
function paintLake(){
  const c = $('#lakeC'), top = H - 40*U, h = LC() + 60*U, g = fit(c, W, h), r = seeded(23); c.style.top = top + 'px'; g.translate(0, -top); const S = x => H - 6*U + 6*U*Math.sin((x-W/2)/(96*U) + .8) + 2.5*U*Math.sin((x-W/2)/(31*U)), end = top + h;
  g.save(); g.beginPath(); g.moveTo(0, end); for (let x = 0; x <= W + 4; x += 4) g.lineTo(x, S(x)); g.lineTo(W, end); g.closePath(); g.clip();
  const ice = g.createLinearGradient(0, H - 12*U, 0, end); [[0,'#27468b'],[.3,'#3d66ae'],[.7,'#6d97d3'],[1,'#a4c4ec']].forEach(([o,k]) => ice.addColorStop(o, k)); g.fillStyle = ice; g.fillRect(0, top, W, h);
  // the village upside down in the ice, softened by the frost
  const q = 9; let [sm, sg] = off(W/q, h/q, 1); sg.imageSmoothingQuality = 'high'; sg.scale(1/q, 1/q); sg.translate(0, -top); sg.save(); sg.translate(0, 2*H - 24*U); sg.scale(1, -1); sg.drawImage($('#farC'), 0, FAR.top + 40*U, W, FAR.h); sg.drawImage($('#townC'), 0, 0, $('#townC').width, Math.round((H - 30*U - TOWN.top)*DPR), 0, TOWN.top, W, H - 30*U - TOWN.top); sg.drawImage($('#treeC'), TB.x, TB.y, TB.w, TB.h); sg.globalCompositeOperation = 'lighter'; sg.drawImage($('#glowC'), 0, TOWN.top, W, TOWN.h); ['#lt1','#lt2'].forEach(s => sg.drawImage($(s), TB.x, TB.y, TB.w, TB.h)); sg.restore();
  for (const k of [5, 3, 1.7]){ const [n2, ng] = off(W/k, h/k, 1); ng.imageSmoothingQuality = 'high'; ng.drawImage(sm, 0, 0, W/k, h/k); sm = n2; }
  g.imageSmoothingQuality = 'high'; g.globalAlpha = .46; g.drawImage(sm, 0, top, W, h); g.globalAlpha = 1; const veil = g.createLinearGradient(0, H, 0, end); veil.addColorStop(0, 'rgba(60,100,176,0)'); veil.addColorStop(.75, 'rgba(120,164,222,.72)'); veil.addColorStop(1, 'rgba(150,190,234,.9)'); g.fillStyle = veil; g.fillRect(0, top, W, h);
  for (let i = 0; i < 9; i++){ const x = r()*W, y = H + (.08 + r()*.8)*LC(); g.save(); g.translate(x, y); g.scale(1, .2); spr(g, GLOW.soft, 0, 0, (60 + r()*130)*U, .1 + r()*.1); g.restore(); }
  g.lineCap = 'round'; for (let i = 0; i < 46; i++){ const x = r()*W, y = H + (.04 + r()*.95)*LC(), R1 = (30 + r()*150)*U, a0 = r()*TAU, l = .25 + r()*.9; g.strokeStyle = `rgba(240,248,255,${.08 + r()*.2})`; g.lineWidth = .6 + r()*.8; g.beginPath(); g.ellipse(x, y, R1, R1*.36, 0, a0, a0 + l); g.stroke(); }
  for (let i = 0; i < 70; i++){ g.fillStyle = `rgba(255,255,255,${.25 + r()*.5})`; g.fillRect(r()*W, H + r()*LC(), 1 + r(), 1 + r()*.5); }
  const sh = g.createLinearGradient(0, H - 8*U, 0, H + 26*U); sh.addColorStop(0, 'rgba(18,36,84,.55)'); sh.addColorStop(1, 'rgba(18,36,84,0)'); g.fillStyle = sh; g.fillRect(0, H - 14*U, W, 42*U); g.restore();
  g.strokeStyle = '#fbfdff'; g.lineWidth = 5*U; g.beginPath(); for (let x = -4; x <= W + 4; x += 4) x < 0 ? g.moveTo(x, S(x) - 1.5*U) : g.lineTo(x, S(x) - 1.5*U); g.stroke();
  // snow drifts and small firs frame the near shore
  for (const s of [-1, 1]){ const X = v => s < 0 ? v*U : W - v*U, B = H + LC(); const k = g.createLinearGradient(0, B - 60*U, 0, B); k.addColorStop(0, '#ffffff'); k.addColorStop(1, '#c6d7f1'); if (W > 560){ pine(g, X(30), B - 14*U, 120*U, r, {dark:'#0d2146', mid:'#1f3d70'}); pine(g, X(82), B - 4*U, 78*U, r, {dark:'#0d2146', mid:'#1f3d70'}); } g.fillStyle = k; g.beginPath(); g.moveTo(X(-10), B + 40*U); g.lineTo(X(-10), B - (W > 560 ? 46 : 30)*U); g.quadraticCurveTo(X(46), B - 44*U, X(W > 560 ? 150 : 84), B - 4*U); g.quadraticCurveTo(X(W > 560 ? 190 : 104), B + 8*U, X(W > 560 ? 220 : 120), B + 40*U); g.fill(); }
}
function lakeBox(){ const w = Math.min(W - 40, 680), y0 = H - LC() + 48*U, y1 = H - 58*U; return {x:(W - w)/2, y:y0, w, h:y1 - y0}; }
const lakeScale = y => lerp(.78, 1.2, clamp((y - (H - LC()))/LC(), 0, 1))*clamp(Math.min(W, H*.8)/430, .86, 1.3);
function lakeLayout(){ const L = lake; L.b = lakeBox(); L.g = fit($('#ice'), W, H, Math.min(DPR, 2)); [L.mk, L.mg] = off(W, H, 1); L.mg.lineCap = 'round'; L.kids.forEach((k, i) => { if (k.n < 0){ k.x = L.b.x + SEAT[i][0]*L.b.w; k.y = L.b.y + SEAT[i][1]*L.b.h; } }); if (L.x === undefined){ L.x = L.tx = L.b.x + L.b.w*.5; L.y = L.ty = L.b.y + L.b.h*.5; } L.x = clamp(L.x, 20, W - 20); L.path = []; }
function lakeStep(){ return new Promise(async res => {
  paintLake(); lake = {t:0, still:0, n:0, a:.6, spin:0, phase:'wait', kids:KIDS.map(o => ({o, n:-1, x:0, y:0, hop:0})), res}; lakeLayout(); $('#skyHit').style.display = 'none'; puffs = [];
  const sky = $('#sky'); sky.style.setProperty('--up', -LC()*.72 + 'px'); document.body.classList.add('fly'); void sky.offsetWidth; sky.classList.add('up'); setCam(-LC()); whoosh(1.6); await sleep(2100); $('#ice').classList.add('on'); scene = 'lake'; await sleep(700); document.body.classList.remove('fly');
  lake.phase = 'play'; showHint('帶著小舞者，邀請小朋友跳舞', 0, 'hand'); touchAt(lake.x, lake.y - 30, 'pull'); }); }
(() => { const c = $('#ice'); let down = false; const go = e => { const L = lake; if (!L || L.phase !== 'play') return; L.tx = clamp(e.clientX, 14, W - 14); L.ty = clamp(e.clientY + 26, H - LC() + 26*U, H - 24*U); L.still = 0; L.auto = false; };
  c.addEventListener('pointerdown', e => { if (!lake || lake.phase !== 'play') return; down = true; c.setPointerCapture(e.pointerId); hideHint(); touchOff(); go(e); }); c.addEventListener('pointermove', e => { if (down) go(e); }); const up = () => { down = false; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); })();
async function lakeRing(){
  const L = lake; L.phase = 'ring'; L.rt = 0; L.from = L.kids.map(k => [k.x, k.y]); L.fx = L.x; L.fy = L.y; L.cx = W/2; L.cy = L.b.y + L.b.h*.52; chimeUp([392, 523.25, 659.25, 783.99, 1046.5], .16); buzz(20); await sleep(1300); say('ring', W/2, L.cy - Math.min(L.b.w*.36, 170)*.42 - 96*lakeScale(L.cy)); [523.25,587.33,659.25,523.25,659.25,783.99,659.25,1046.5].forEach((f, i) => setTimeout(() => chime(f, .13), i*420));
  await sleep(4300); L.phase = 'end'; for (let i = 0; i < 12; i++){ const q = i/12*TAU; setTimeout(() => burst(L.cx + Math.cos(q)*L.R, L.cy + Math.sin(q)*L.R*.42, 8, .45, i % 2 === 0), i*45); } chimeUp([523.25, 659.25, 783.99, 1046.5], .09); await sleep(900);
  $('#say').classList.remove('on'); $('#ice').classList.remove('on'); document.body.classList.add('fly'); $('#sky').classList.remove('up'); setCam(0); whoosh(1.5); await sleep(2700); document.body.classList.remove('fly'); const done = L.res; lake = null; for (const s of ['#ice','#lakeC']) $(s).width = $(s).height = 1; scene = 'stars'; done(); }
function stepLake(dt){
  const L = lake, g = L.g; L.t += dt; g.clearRect(0, 0, W, H); if (L.phase === 'wait' && L.t < 1.6) return;
  if (L.phase === 'play'){
    L.still += dt; if (L.still > (L.auto ? .1 : 6.5)){ const k = L.kids.filter(q => q.n < 0).sort((p, q) => Math.hypot(p.x - L.x, p.y - L.y) - Math.hypot(q.x - L.x, q.y - L.y))[0]; if (k){ L.tx = k.x; L.ty = k.y; L.auto = true; hideHint(); touchOff(); } } // she can also just watch
    const dx = L.tx - L.x, dy = L.ty - L.y, d = Math.hypot(dx, dy), sp = Math.min(d*4.6, (L.auto ? 230 : 640)*Math.max(.8, W/900)), vx = d ? dx/d*sp : 0, vy = d ? dy/d*sp : 0, e = 1 - Math.pow(.004, dt); L.vx = lerp(L.vx || 0, vx, e); L.vy = lerp(L.vy || 0, vy, e); const ox1 = L.x, oy1 = L.y; L.x += L.vx*dt; L.y += L.vy*dt; const v = Math.hypot(L.vx, L.vy);
    if (v > 16){ const h = Math.atan2(L.vy, L.vx), da = Math.atan2(Math.sin(h - L.a), Math.cos(h - L.a)); L.a += da*(1 - Math.pow(.02, dt)); } else L.a += dt*.9;
    const lp = L.path[L.path.length-1]; if (!lp || Math.hypot(lp[0] - L.x, lp[1] - L.y) > 4){ L.path.push([L.x, L.y, L.t]); if (L.path.length > 900) L.path.shift(); L.mg.strokeStyle = 'rgba(244,250,255,.5)'; L.mg.lineWidth = 1.3; if (lp){ L.mg.beginPath(); L.mg.moveTo(lp[0], lp[1]); L.mg.lineTo(L.x, L.y); L.mg.stroke(); if (Math.random() < .5) parts.push({x:L.x + rnd(-4,4), y:L.y + rnd(-2,3), vx:-L.vx*.08 + rnd(-14,14), vy:rnd(-26,-6), t:0, m:rnd(.4,.9), s:rnd(1.2,2.8), r:0, w:3, c:COLS[Math.random()*4|0], st:Math.random() < .5}); } }
    for (const k of L.kids) if (k.n < 0 && Math.hypot(k.x - L.x, (k.y - L.y)*1.3) < 40*lakeScale(k.y)){ k.n = L.n++; k.jt = L.t; L.spin += TAU; burst(k.x, k.y - 30, 18, .45, true); chime(NOTE6[k.n], .2); buzz(12); if (L.n === L.kids.length) setTimeout(lakeRing, 700); }
    let back = 0, pi = L.path.length - 1; const line = L.kids.filter(k => k.n >= 0).sort((p, q) => p.n - q.n); let need = 0, cur = [L.x, L.y]; for (const k of line){ need += 37*lakeScale(k.y); while (pi >= 0 && back < need){ const p = L.path[pi]; back += Math.hypot(cur[0] - p[0], cur[1] - p[1]); cur = p; pi--; } const f = 1 - Math.pow(.0025, dt), nx = lerp(k.x, cur[0], f), ny = lerp(k.y, cur[1], f); k.mv = Math.hypot(nx - k.x, ny - k.y)/Math.max(dt, .001); k.x = nx; k.y = ny; }
  } else if (L.phase !== 'wait'){ L.rt += dt; L.R = Math.min(L.b.w*.36, 170); const k0 = clamp(L.rt/1.2, 0, 1), k1 = k0*k0*(3-2*k0), w = L.rt*.85; L.x = lerp(L.fx, L.cx, k1); L.y = lerp(L.fy, L.cy, k1); L.a += dt*(2 + 3.4*k1); L.kids.forEach((k, i) => { const q = k.n/L.kids.length*TAU + w; k.x = lerp(L.from[i][0], L.cx + Math.cos(q)*L.R, k1); k.y = lerp(L.from[i][1], L.cy + Math.sin(q)*L.R*.42, k1); k.mv = 60; }); }
  g.globalAlpha = L.phase === 'play' ? 1 : Math.max(0, 1 - (L.rt || 0)*.5); g.drawImage(L.mk, 0, 0, W, H); g.globalAlpha = 1;
  if (L.phase === 'play' || L.phase === 'ring'){ g.globalCompositeOperation = 'lighter'; const n = L.path.length; for (let i = Math.max(0, n - 70); i < n; i += 2){ const p = L.path[i], q = clamp(1 - (L.t - p[2])/2.2, 0, 1); if (q > 0) spr(g, GLOW.ice, p[0], p[1], 11*q + 3, .5*q); } g.globalCompositeOperation = 'source-over'; }
  if (L.rt){ const q = clamp((L.rt - .7)/2.4, 0, 1)*(L.phase === 'end' ? .9 : 1); if (q > 0){ g.save(); g.translate(L.cx, L.cy); g.scale(1, .42); g.globalCompositeOperation = 'lighter'; spr(g, GLOW.warm, 0, 0, L.R*1.7*q, .5*q); g.globalAlpha = .3*q; g.strokeStyle = '#ffdf9e'; snowflake(g, 0, 0, L.R*1.42*q, 9, L.rt*.12); g.globalAlpha = .95*q; g.strokeStyle = '#fff6dc'; snowflake(g, 0, 0, L.R*1.42*q, 2.2, L.rt*.12); g.restore(); } }
  const all = L.kids.map((k, i) => ({y:k.y, d:() => { const s = lakeScale(k.y), h = 47*s, joined = k.n >= 0, bob = Math.abs(Math.sin(L.t*(joined ? 6.500 : 3.200) + i*1.300)), lift = (joined ? (k.mv > 14 ? bob*3.4 : 0) : bob*2.2)*s + (joined && L.t - k.jt < .5 ? Math.sin((L.t - k.jt)/.5*Math.PI)*12*s : 0), wv = Math.sin(L.t*8 + i), o = {...k.o, lift, arms: L.rt ? [[-3.6,5.2],[3.6,5.2]] : joined ? [[-3.3,5.4],[3.3,5.4]] : i % 2 ? [[-2.4,3.9],[2.9 + wv*.7, 9.4]] : [[-2.9 + wv*.7, 9.4],[2.4,3.9]], look: clamp((L.x - k.x)/200, -.4, .4)};
      g.save(); g.translate(0, k.y*2); g.scale(1, -1); g.globalAlpha = .15; figure(g, k.x, k.y, h*.92, {...o, lift:-lift}); g.restore(); g.globalAlpha = 1; figure(g, k.x, k.y, h, o); if (!joined && L.phase === 'play'){ g.globalAlpha = .5 + .5*Math.sin(L.t*3.4 + i); g.fillStyle = '#fff1c8'; spark4(g, k.x, k.y - h*1.38, 6.5*s); g.globalAlpha = 1; } }}));
  if (L.rt > .9 && L.phase !== 'end'){ /* hands joined round the ring */ const o = L.kids.slice().sort((p, q) => p.n - q.n); g.strokeStyle = 'rgba(255,244,214,.55)'; g.lineWidth = 1.6; g.beginPath(); o.forEach((k, i) => { const q = o[(i+1) % o.length], s = lakeScale(k.y), s2 = lakeScale(q.y); g.moveTo(k.x, k.y - 24*s); g.quadraticCurveTo((k.x + q.x)/2, (k.y - 24*s + q.y - 24*s2)/2 + 7, q.x, q.y - 24*s2); }); g.stroke(); }
  L.spin = Math.max(0, L.spin - dt*Math.max(3, L.spin*3.2)); all.push({y:L.y, d:() => { const s = lakeScale(L.y)*1.42, up = L.spin > 0 ? Math.sin(clamp(L.spin/TAU, 0, 1)*Math.PI)*7 : 0, T2 = (al, fl) => { g.save(); g.globalAlpha = al; g.translate(L.x - 42*s, L.y + (fl ? 81*s*.9 : -81*s) - (fl ? 0 : up)); g.scale(s, fl ? -s*.9 : s); paintDancer(g, L.a + L.spin, true); g.restore(); }; g.fillStyle = 'rgba(30,54,110,.34)'; g.beginPath(); g.ellipse(L.x, L.y + 1, 15*s, 4*s, 0, 0, TAU); g.fill(); T2(.14, true); T2(1, false); }});
  all.sort((p, q) => p.y - q.y).forEach(q => q.d());
}

/* ---------- the gift ---------- */
let gState = 0, gBusy = false; const gift = $('#gift'), setV = (k, v) => gift.style.setProperty(k, v);
function paintGift(){
  const [c, g] = off(256, 256, 2), r = seeded(6), b = g.createLinearGradient(0, 0, 256, 256); b.addColorStop(0, '#3f6cc0'); b.addColorStop(.5, '#2a4f9e'); b.addColorStop(1, '#1b3576'); g.fillStyle = b; g.fillRect(0, 0, 256, 256);
  // wrapping paper printed with silver snowflakes and sprigs
  const S = (x, y, L, a) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = 'rgba(232,240,255,.6)'; g.lineWidth = .9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); for (let i = 1; i < 8; i++){ const u = L*i/8, l = L*.26*(1 - i/11); g.moveTo(u, 0); g.lineTo(u + l*.7, -l*.7); g.moveTo(u, 0); g.lineTo(u + l*.7, l*.7); } g.stroke(); g.fillStyle = '#f3cf8c'; [[-3,-3],[-4,2],[1,4]].forEach(([p, q]) => { g.beginPath(); g.arc(p, q, 2, 0, TAU); g.fill(); }); g.restore(); };
  g.strokeStyle = 'rgba(238,244,255,.85)'; [[40,44,17],[214,30,12],[150,96,10],[28,150,11],[226,150,18],[96,222,15],[186,226,10]].forEach(([x,y,q], i) => snowflake(g, x, y, q, 1.15, i*.4)); S(94, 58, 40, -.5); S(164, 176, 42, -2.5); S(66, 112, 34, .7); S(196, 90, 34, 2.3);
  for (let i = 0; i < 70; i++){ g.fillStyle = r() < .3 ? 'rgba(243,207,140,.85)' : 'rgba(236,243,255,.75)'; g.beginPath(); g.arc(r()*256, r()*256, .5 + r()*.8, 0, TAU); g.fill(); }
  gift.style.setProperty('--wrap', `url(${c.toDataURL()})`);
  const q = fit($('#raysC'), 480, 480, 1); q.translate(240, 240); q.globalCompositeOperation = 'lighter'; for (let i = 0; i < 34; i++){ const a = r()*TAU, w = .02 + r()*.075, L = 150 + r()*90, k = q.createRadialGradient(0,0,20,0,0,L); k.addColorStop(0, `rgba(255,240,206,${.26 + r()*.2})`); k.addColorStop(.5, 'rgba(206,226,255,.12)'); k.addColorStop(1, 'rgba(206,226,255,0)'); q.fillStyle = k; q.beginPath(); q.moveTo(0,0); q.arc(0, 0, L, a - w, a + w); q.fill(); }
}
function landGift(x, y){ $('#sky').classList.add('dim'); gift.style.visibility = ''; gift.classList.add('landing'); burst(x, y, 70, 1.1, true); snowBoost = 2.4; thump(); setTimeout(() => { gift.classList.remove('landing'); scene = 'gift'; showHint('按住蝴蝶結，向外拉', 150, 'bow'); const [a, b] = center($('#bow')); touchAt(a, b, 'pull'); }, 1300); }
const tween = (ms, f) => new Promise(res => { const t0 = performance.now(), st = () => { const k = Math.min(1, (performance.now() - t0)/ms); f(k); k < 1 ? requestAnimationFrame(st) : res(); }; requestAnimationFrame(st); });
function pull(dx, dy){ const d = Math.hypot(dx, dy), p = Math.min(1, d/130), f = Math.min(1, 60/Math.max(d, 1)); setV('--bp', p.toFixed(3)); setV('--bx', dx*.55*f + 'px'); setV('--by', dy*.55*f + 'px'); setV('--br', dx*.14 + 'deg'); return p; }
function lift(dy){ const p = clamp(-dy/100, 0, 1); setV('--ly', -p*36 + 'px'); setV('--lr', -p*8 + 'deg'); setV('--lp', p.toFixed(3)); return p; }
const slack = () => ['--bp','--bx','--by','--br','--ly','--lr','--lp'].forEach(k => gift.style.removeProperty(k));
function tail(fx, fy, p){ const [bx, by] = center($('#bow')), d = `M${bx} ${by + 6}Q${(bx+fx)/2 + (fy-by)*.18} ${(by+fy)/2 + 26*(1-p)} ${fx} ${fy}`; $('#tailP').setAttribute('d', d); $('#tailH').setAttribute('d', d); $('#tail').style.opacity = Math.min(1, p*3); }
const tailOff = () => { $('#tail').style.opacity = 0; };
(() => { let sx = 0, sy = 0, down = false, moved = false, tk = 0;
  gift.addEventListener('pointerdown', e => { if (scene !== 'gift' || gBusy || gState > 1) return; touchOff(); hideHint(); down = true; moved = false; sx = e.clientX; sy = e.clientY; gift.setPointerCapture(e.pointerId); gift.classList.add('dragging'); if (gState === 1) gift.classList.add('peek'); });
  gift.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 6) moved = true;
    if (!gState){ const p = pull(dx, dy); tail(e.clientX, e.clientY, p); if (p > .25 && performance.now() - tk > 150){ tk = performance.now(); noise(.12, 420 + p*400, 560 + p*460, .02 + p*.025); } if (p >= 1){ down = false; gift.classList.remove('dragging'); tailOff(); untie(Math.atan2(dy, dx)); } }
    else if (lift(dy) >= 1){ down = false; gift.classList.remove('dragging'); openBox(); } });
  const up = async () => { if (!down) return; down = false; gift.classList.remove('dragging'); tailOff();
    if (!moved){ gBusy = true; if (!gState){ const [a, b] = center($('#bow')); await tween(700, k => { const p = pull(k*80, -k*100); tail(a + k*80, b - k*100, p); }); tailOff(); untie(-.9); } else { gift.classList.add('dragging'); await tween(520, k => lift(-k*100)); gift.classList.remove('dragging'); openBox(); } return; }
    slack(); gift.classList.remove('peek'); showHint(gState ? '再向上推高一點' : '再拉遠一點，絲帶就會鬆開', 150, gState ? 'up' : 'bow'); };
  gift.addEventListener('pointerup', up); gift.addEventListener('pointercancel', up);
  gift.addEventListener('keydown', e => { if (scene === 'gift' && !gBusy && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); gState ? openBox() : untie(-.9); } }); })();
function untie(a){
  if (gState) return; gState = 1; gBusy = true; hideHint(); touchOff(); const [x, y] = center($('#bow')); gift.classList.add('untied'); slack(); burst(x, y, 28, .7); buzz(25); noise(.5, 420, 1000, .07); chimeUp([392, 587.33], .16);
  for (const s of [0, 1]){ const el = document.createElement('div'); el.className = 'fall'; el.innerHTML = '<svg viewBox="0 0 150 60" width="150" height="60"><path d="M4 30C30 6 50 54 75 30S120 6 146 30L146 39C120 15 100 63 75 39S30 15 4 39Z" fill="url(#sa)" stroke="#c9a35e" stroke-width=".8"/></svg>'; el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.appendChild(el); const b = a + s*2.4, dx = Math.cos(b)*140, dy = Math.sin(b)*110; el.animate([{transform:'scale(.4)', opacity:0},{transform:`translate(${dx*.6}px,${dy*.6 - 20}px) rotate(${b*57 + 20}deg)`, opacity:1, offset:.22},{transform:`translate(${dx}px,${dy + H*.5}px) rotate(${b*57 + 210}deg) scale(.8)`, opacity:0}], {duration:2300 + s*300, easing:'cubic-bezier(.3,.6,.4,1)', fill:'forwards'}).onfinish = () => el.remove(); }
  setTimeout(() => { showHint('按住盒子，把蓋推開', 0, 'up'); const r = $('#gift .boxRoot').getBoundingClientRect(); touchAt(r.left + r.width/2, r.top + r.height*.45, 'push'); gBusy = false; }, 1300);
}
function openBox(){
  if (gState !== 1) return; gState = 2; gBusy = true; hideHint(); touchOff(); gift.classList.remove('peek'); gift.classList.add('opening'); const r = $('#gift .boxRoot').getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height*.3; buzz([20,40,30]);
  setTimeout(() => { gift.classList.add('glow'); burst(cx, cy, 90, 1.3, true); snowBoost = 3; chimeUp([261.63,392,523.25,659.25,783.99,1046.5], .11); }, 380); setTimeout(() => burst(cx, cy, 46, 1.5), 900);
  setTimeout(() => { $('#card').style.setProperty('--fromY', (cy - bookTop - CH/2) + 'px'); raiseCard(); }, 1250); setTimeout(() => gift.classList.add('sunk'), 1700);
}
setInterval(() => { if (scene === 'gift' && gState < 2 && !gBusy && !gift.classList.contains('dragging')){ gift.classList.add('wiggle'); setTimeout(() => gift.classList.remove('wiggle'), 950); } }, 4600);

/* ---------- the card ---------- */
let CW = 340, CH = 520, bookTop = 60, wide = false, opened = false; const card = $('#card');
function layoutCard(){
  const land = W > 860 && W > H, av = H - (land ? 146 : 128) - (W < 700 ? 62 : 24); CW = Math.min(W*.865, W > 700 ? 440 : 410); CH = Math.min(av, CW*(land ? 1.42 : 1.55)); CW = Math.min(CW, CH/1.28); if (W >= 720) CW = Math.min(CW, (W - 56)/2); CH = Math.min(CH, CW*1.55); wide = W >= CW*2 + 50; card.classList.toggle('two', wide); document.body.classList.toggle('land', land); bookTop = (W < 700 ? 60 : 24) + Math.max(0, (av - CH)*.45); const b = $('#book'); b.style.top = bookTop + 'px'; card.style.setProperty('--cw', CW + 'px'); card.style.setProperty('--ch', CH + 'px'); if (opened) card.style.setProperty('--shift', wide ? CW/2 + 'px' : side ? CW + 'px' : '0px'); paintCard(); }
function grain(dark){ const [c, g] = off(120, 120, 1), im = g.createImageData(120, 120), r = seeded(dark ? 2 : 1); for (let i = 0; i < im.data.length; i += 4){ const v = r(); im.data[i] = im.data[i+1] = im.data[i+2] = v < .5 ? 0 : 255; im.data[i+3] = Math.pow(Math.abs(v - .5)*2, 2)*(dark ? 13 : 8); } g.putImageData(im, 0, 0); return `url(${c.toDataURL()})`; }
function paintCard(){
  // foil stamping on the cover: her constellation
  const [c, g] = off(CW, CH), r = seeded(12); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 1.5; g.strokeRect(13, 13, CW - 26, CH - 26); g.lineWidth = .6; g.strokeRect(18, 18, CW - 36, CH - 36);
  for (const [X, Y] of [[18,18],[CW-18,18],[18,CH-18],[CW-18,CH-18]]){ g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(X, Y, 15, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; snowflake(g, X, Y, 11, 1.1, .26); }
  const wr = Math.min(CW*.29, CH*.205); coverArt(g, CW/2, CH*.485, wr, r); g.strokeStyle = g.fillStyle = '#fff';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${CW*.128}px "Pinyon Script","Snell Roundhand",cursive`; g.lineWidth = .5; g.fillText('Merry Christmas', CW/2, CH*.14); g.strokeText('Merry Christmas', CW/2, CH*.14); g.font = `${CW*.185}px "Pinyon Script","Snell Roundhand",cursive`; g.fillText(CARD.name, CW/2, CH*.865); g.strokeText(CARD.name, CW/2, CH*.865);
  for (let i = 0; i < 64; i++){ const x = 30 + r()*(CW - 60), y = 30 + r()*(CH - 60); if (Math.abs(y - CH*.14) < CW*.09 || Math.abs(y - CH*.865) < CW*.12 || Math.hypot(x - CW/2, y - CH*.485) < wr*1.5) continue; g.globalAlpha = .35 + r()*.5; g.beginPath(); g.arc(x, y, .5 + r()*.9, 0, TAU); g.fill(); } g.globalAlpha = 1;
  const u = `url(${c.toDataURL()})`, f = $('#foil'); f.style.webkitMaskImage = u; f.style.maskImage = u;
  // facing page
  const lw = CW*.84, lh = CH*.7, pk = Math.round(lw) + 'x' + Math.round(lh); if (paintCard.k !== pk){ paintCard.k = pk; paintPicture(fit($('#leafC'), lw, lh), lw, lh); }
  $('#leafT').innerHTML = CARD.starWish.replace('，', '，<br>');
  // night sky printed behind the pop-up
  const pw = CW*.89, ph = CH*.36, p = fit($('#popSky'), pw, ph), r2 = seeded(31); for (let i = 0; i < 90; i++) spr(p, GLOW.star, r2()*pw, r2()*ph*.8, 1.5 + Math.pow(r2(),4)*8, .4 + r2()*.6); spr(p, GLOW.mist, pw*.24, ph*.3, ph*.42, 1); p.fillStyle = '#f7f3e4'; p.beginPath(); p.arc(pw*.24, ph*.3, ph*.085, 0, TAU); p.fill(); p.fillStyle = 'rgba(170,184,214,.5)'; [[-.03,-.02,.025],[.03,.015,.018],[-.005,.04,.014]].forEach(([a,b,z]) => { p.beginPath(); p.arc(pw*.24 + a*ph, ph*.3 + b*ph, z*ph, 0, TAU); p.fill(); });
  fitLetter();
}
function paper(){ // three paper-cut layers that stand up when the card opens
  const pn = (x, y, h, f) => { let d = `M${x} ${y-h}`; const n = 5, R = [], L = []; for (let i = 1; i <= n; i++){ const t = i/n, w = h*.27*t; R.push(`L${x + w} ${y - h + h*t*.94}`, i < n ? `L${x + w*.62} ${y - h + h*t*.90}` : ''); L.unshift(`L${x - w} ${y - h + h*t*.94}`, ''); if (i < n) L.unshift(`L${x - w*.62} ${y - h + h*t*.90}`); } return `<path d="${d}${R.join('')}${L.join('')}Z" fill="${f}"/>`; };
  let a = '<path d="M0 190V118Q40 84 84 108T170 96T250 104T320 88V190Z" fill="#7b97cd"/>'; [[18,112,30],[34,106,38],[52,104,26],[266,106,30],[284,102,42],[303,98,30],[112,108,24],[214,104,26]].forEach(q => a += pn(q[0], q[1] + 8, q[2], '#7b97cd')); $('.p1').innerHTML = a;
  const hs = (x, y, w, h, f, ch) => `${ch ? `<path d="M${x + w*.66} ${y-h*1.62}h${w*.12}v${h*.5}h-${w*.12}z" fill="${f}"/>` : ''}<path d="M${x-4} ${y-h}L${x+w/2} ${y-h*1.75}L${x+w+4} ${y-h}H${x+w}V${y}H${x}V${y-h}Z" fill="${f}"/><path d="M${x-5} ${y-h+2}L${x+w/2} ${y-h*1.8}L${x+w+5} ${y-h+2}" fill="none" stroke="#f3f7fe" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + [[.18,.62],[.62,.62]].map(([u,v]) => `<path d="M${x+w*u} ${y-h*v}h${w*.2}v${h*.3}h-${w*.2}z" fill="#ffcf7c"/><path d="M${x+w*(u+.1)} ${y-h*v}v${h*.3}M${x+w*u} ${y-h*v+h*.15}h${w*.2}" stroke="${f}" stroke-width="1"/>`).join('') + `<circle cx="${x+w/2}" cy="${y-h*1.2}" r="${w*.07}" fill="#ffcf7c"/>`;
  $('.p2').innerHTML = `<path d="M0 190V148Q80 132 160 144T320 138V190Z" fill="#c3d2ec"/>` + hs(20, 152, 46, 30, '#b3c5e6', 1) + hs(84, 148, 34, 24, '#a7bbe0', 0) + hs(206, 148, 38, 25, '#a7bbe0', 1) + hs(256, 152, 48, 31, '#b3c5e6', 1);
  const T = [160, 172, 122]; let t = pn(...T, '#fbfcff'), dots = ''; for (let i = 0; i < 6; i++) for (let j = 0; j <= i; j++) dots += `<circle cx="${160 + (j - i/2)*10.500}" cy="${78 + i*15.500}" r="${i % 2 ? 2 : 2.500}" fill="${(i + j) % 3 ? '#8ea9da' : '#d9ae62'}"/>`; let s = ''; for (let i = 0; i < 10; i++){ const q = i % 2 ? 4 : 9.5, an = -Math.PI/2 + i*Math.PI/5; s += (i ? 'L' : 'M') + (160 + Math.cos(an)*q).toFixed(1) + ' ' + (48 + Math.sin(an)*q).toFixed(1); }
  const doll = (x, y, h, k, f = '#fbfcff') => { const u = h/20, q = (a, e) => `${(x + a*u).toFixed(1)} ${(y - e*u).toFixed(1)}`; const hd = `<circle cx="${x}" cy="${y - 16.8*u}" r="${3.1*u}" fill="${f}"/>`, bun = k === 'girl' || k === 'miss' ? `<circle cx="${x}" cy="${y - 20.4*u}" r="${1.35*u}" fill="${f}"/>` : '', sk = k === 'boy' ? 3.4 : k === 'miss' ? 5 : 5.6;
    return `<path d="M${q(-2.2,14)}L${q(-8.200,9.400)}L${q(-7.600,8)}L${q(-2.200,11)}L${q(-sk,4.600)}L${q(-2.400,4.600)}L${q(-2.400,0)}L${q(-.5,0)}L${q(-.5,4.600)}L${q(.5,4.600)}L${q(.5,0)}L${q(2.400,0)}L${q(2.400,4.600)}L${q(sk,4.600)}L${q(2.200,11)}L${q(7.600,8)}L${q(8.200,9.400)}L${q(2.200,14)}Z" fill="${f}"/>${hd}${bun}`; };
  const kids = doll(72, 165.6, 21, 'girl') + doll(89, 166.8, 21, 'boy') + doll(106, 168.8, 21, 'girl') + doll(212, 173.4, 21, 'boy') + doll(231.5, 170, 28, 'miss') + doll(251.5, 165, 21, 'girl');
  $('.p3').innerHTML = `${kids}<path d="M0 190V170Q60 158 120 170T230 168T320 162V190Z" fill="#fbfcff"/><path d="M155 166h10v12h-10z" fill="#fbfcff"/>${t}${dots}<path d="${s}Z" fill="#dcb166"/>${pn(22, 178, 58, '#fbfcff')}${pn(46, 182, 38, '#eef3fc')}${pn(298, 176, 62, '#fbfcff')}${pn(272, 181, 36, '#eef3fc')}`;
}
function paintSeal(){
  const g = fit($('#sealC'), 120, 120, 2), n = noise1(4), R = a => 50 + 5*n((a/TAU)*9 + 20) + 2.5*Math.sin(a*3 + 1), blob = (k, dx = 0, dy = 0) => { g.beginPath(); for (let i = 0; i <= 90; i++){ const a = i/90*TAU, q = (i === 90 ? R(0) : R(a)*lerp(1, R(0)/R(TAU), i/90))*k; g.lineTo(60 + dx + Math.cos(a)*q, 60 + dy + Math.sin(a)*q); } g.closePath(); };
  g.save(); g.shadowColor = 'rgba(20,16,50,.45)'; g.shadowBlur = 12; g.shadowOffsetY = 5; g.fillStyle = '#7c1f2b'; blob(1); g.fill(); g.restore(); let k = g.createRadialGradient(42, 36, 4, 60, 60, 60); k.addColorStop(0, '#d8606a'); k.addColorStop(.4, '#a93240'); k.addColorStop(1, '#701a27'); g.fillStyle = k; blob(.98); g.fill();
  k = g.createLinearGradient(30, 24, 92, 98); k.addColorStop(0, '#641521'); k.addColorStop(.5, '#a12d3b'); k.addColorStop(1, '#d6646c'); g.strokeStyle = k; g.lineWidth = 3.4; g.beginPath(); g.arc(60, 60, 39, 0, TAU); g.stroke(); g.fillStyle = 'rgba(112,24,36,.4)'; g.beginPath(); g.arc(60, 60, 37, 0, TAU); g.fill();
  for (const [dx, dy, w, k2] of [[1.5,1.9,5.2,'rgba(80,12,24,.8)'],[-.9,-1.1,4.8,'#e88f91'],[0,0,4.2,'#c14c58']]){ g.strokeStyle = k2; snowflake(g, 60 + dx, 60 + dy, 29, w, .26); }
}
function fillLetter(){ const m = $('#msg'); m.innerHTML = ''; let n = 0; CARD.message.forEach(t => { const p = document.createElement('p'); p.className = 'ms'; const a = [...t], keep = a.length - 4; let host = p; a.forEach((c, i) => { if (i === keep && a.length > 8){ host = document.createElement('span'); host.style.whiteSpace = 'nowrap'; p.appendChild(host); } const s = document.createElement('span'); s.className = 'c'; s.textContent = c; s.style.animationDelay = (n*.058).toFixed(2) + 's'; n += /[，。、！？]/.test(c) ? 4.5 : 1; host.appendChild(s); }); n += 5; m.appendChild(p); }); return n*58 + 700; }
function fitLetter(){ const l = $('#letter'); for (let f = Math.min(22, CW*.058); f > 11; f -= .25){ card.style.setProperty('--fs', f + 'px'); if (l.children[0].offsetHeight + $('#msg').offsetHeight + l.children[2].offsetHeight + f*.5 <= l.clientHeight) break; } }
function raiseCard(){ scene = 'card'; card.classList.add('show'); card.setAttribute('aria-hidden', 'false'); $('#sky').classList.add('far'); $('#dusk').classList.add('on'); whoosh(1); setTimeout(() => { $('#stage').classList.add('gone'); card.classList.add('steady'); showHint('輕觸賀卡，把它打開', 0, 'card'); }, 1750); }
let side = 0, turning = 0; // on a narrow screen: 1 shows the picture, 0 the letter
function turnTo(s, ms = 1300){ side = s; const id = ++turning; card.classList.add('turning'); card.style.setProperty('--shift', wide ? CW/2 + 'px' : s ? CW*1.0 + 'px' : '0px'); setTimeout(() => { if (id === turning) card.classList.remove('turning'); }, ms + 250); }
async function openCard(){
  if (!card.classList.contains('steady')) return; if (opened){ if (!wide && card.classList.contains('signed')){ noise(.35, 600, 1300, .05); turnTo(side ? 0 : 1); if (!tilted){ tilted = true; hideHint(); } } else if (!wide && side) side = 0; return; }
  opened = true; hideHint(); touchOff(); card.classList.add('open'); turnTo(1, 1900); noise(.7, 500, 1500, .07); $('#cover').tabIndex = -1; await sleep(1150); chimeUp([293.66, 392, 523.25], .13);
  if (wide){ card.classList.add('up'); await sleep(900); } else { for (let i = 0; i < 42 && side; i++) await sleep(100); turnTo(0); await sleep(450); card.classList.add('up'); chimeUp([392, 523.25, 659.25], .12); await sleep(900); }
  card.classList.add('write'); await sleep(writeMs - 300); card.classList.add('signed'); setTimeout(() => { thump(); buzz(30); }, 1350);
  await sleep(2200); if (H - bookTop - CH - 64 < 124 && !document.body.classList.contains('land') && !tilted){ showHint(tiltText(), 0, 'hand'); for (let i = 0; i < 24 && !tilted; i++) await sleep(200); hideHint(); await sleep(450); tilted = true; } $('#acts').classList.add('in'); for (let i = 0; i < 4; i++) setTimeout(() => burst(rnd(0,W), rnd(H*.06, H*.24), 16, .6), i*240); if (!tilted) showTilt();
}
const tiltText = () => wide ? '拖動賀卡，看看立體的小鎮' : '拖動看立體小鎮，輕觸可翻頁';
let writeMs = 0, tilted = false; const showTilt = () => { $('#hint').style.bottom = (document.body.classList.contains('land') ? 82 : Math.max(H - bookTop - CH - 64, 124)) + 'px'; showHint(tiltText(), 500, 'hand'); setTimeout(() => { if (scene === 'card') hideHint(); }, 6500); };
(() => { const b = $('#book'); let act = false, sx = 0, sy = 0, mv = false; const S = (k, v) => card.style.setProperty(k, v), ap = (x, y) => { const c = W/2, nx = clamp((x - c)/(CW*.62), -1, 1), ny = clamp((y - bookTop - CH/2)/(CH/2), -1, 1); S('--ty', nx*17 + 'deg'); S('--tx', -ny*11 + 'deg'); S('--gx', 50 + nx*46 + '%'); S('--gy', 50 + ny*42 + '%'); };
  b.addEventListener('pointerdown', e => { if (!card.classList.contains('steady')) return; act = true; mv = false; sx = e.clientX; sy = e.clientY; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => { if (!card.classList.contains('steady') || (!act && e.pointerType !== 'mouse')) return; if (act && Math.hypot(e.clientX - sx, e.clientY - sy) > 7 && !mv){ mv = true; if (opened && !tilted){ tilted = true; hideHint(); } } if (mv || !act){ card.classList.toggle('drag', act); ap(e.clientX, e.clientY); } });
  const end = e => { const tap = act && !mv && e.type === 'pointerup'; act = false; card.classList.remove('drag'); if (e.pointerType !== 'mouse' || e.type === 'pointerleave' || tap){ S('--tx','0deg'); S('--ty','0deg'); S('--gx','38%'); S('--gy','30%'); } if (tap) openCard(); };
  ['pointerup','pointercancel','pointerleave'].forEach(k => b.addEventListener(k, end)); $('#cover').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openCard(); }); })();

/* ---------- wishes ---------- */
const PAGE = location.origin + location.pathname; let lastWish = '';
const shareTG = w => { const t = w ? `我拆開了你送的冬夜禮物 🎁\n我對 2027 年的願望是：「${w}」` : '我拆開了你送的冬夜禮物 🎁 多謝你！', u = `https://t.me/share/url?url=${encodeURIComponent(PAGE)}&text=${encodeURIComponent(t)}`; window.open(u, '_blank') || (location.href = u); };
$('#bTour').onclick = () => explore(true); $('#bHome').onclick = () => explore(false); $('#bTg').onclick = $('#bTg2').onclick = () => shareTG(lastWish); $('#bReplay').onclick = () => location.reload();
const away = on => { card.classList.toggle('away', on); $('#acts').classList.toggle('in', !on); };
$('#bWish').onclick = () => { hideHint(); away(true); $('#wish').classList.add('on'); setTimeout(() => $('#wishText').focus(), 450); };
$('#bWishCancel').onclick = $('#bBack').onclick = () => { $('#wish').classList.remove('on'); $('#after').classList.remove('on'); $('#dusk').classList.add('on'); $('#sky').classList.add('far'); away(false); };
function paintLantern(g, w, h){ // a paper sky lantern
  const p = new Path2D(`M${w*.24} ${h*.16}C${w*.1} ${h*.36} ${w*.14} ${h*.6} ${w*.27} ${h*.8}L${w*.73} ${h*.8}C${w*.86} ${h*.6} ${w*.9} ${h*.36} ${w*.76} ${h*.16}Q${w*.5} ${h*.05} ${w*.24} ${h*.16}Z`), k = g.createRadialGradient(w*.5, h*.74, w*.04, w*.5, h*.58, h*.56); k.addColorStop(0, '#fffdf0'); k.addColorStop(.24, '#ffe9ac'); k.addColorStop(.58, '#ffb85e'); k.addColorStop(1, '#d9682c'); g.fillStyle = k; g.fill(p);
  g.save(); g.clip(p); g.strokeStyle = 'rgba(160,70,24,.3)'; g.lineWidth = Math.max(.5, w*.011); for (const q of [-.8,-.34,.34,.8]){ g.beginPath(); g.moveTo(w*(.5 + q*.22), h*.06); g.bezierCurveTo(w*(.5 + q*.44), h*.34, w*(.5 + q*.42), h*.6, w*(.5 + q*.26), h*.82); g.stroke(); } g.restore(); g.fillStyle = '#8a3c17'; g.fillRect(w*.26, h*.79, w*.48, h*.022); g.fillStyle = '#fff7dc'; g.beginPath(); g.ellipse(w*.5, h*.85, w*.045, h*.05, 0, 0, TAU); g.fill(); }
const [lanS, lanG] = off(48, 64, 2); paintLantern(lanG, 48, 64); let crowd = [];
$('#bLaunch').onclick = () => {
  const t = $('#wishText').value.trim(); lastWish = t || lastWish; $('#wishText').blur(); $('#wish').classList.remove('on'); $('#dusk').classList.remove('on'); $('#lanT').textContent = t ? ([...t].length > 12 ? [...t].slice(0, 11).join('') + '…' : t) : '願望'; const l = $('#lan'); l.style.display = ''; const g = fit($('#lanC'), 120, 160); paintLantern(g, 120, 160); chimeUp([261.63, 329.63, 392, 523.25], .24); buzz(20);
  const dx = rnd(-W*.12, W*.12); l.getAnimations && l.getAnimations().forEach(a => a.cancel()); l.animate([{transform:'translate(0,0) scale(1.15)'},{transform:`translate(${dx*.2}px,${-H*.62}px) scale(1.05) rotate(-3deg)`, offset:.36, easing:'ease-in'},{transform:`translate(${dx}px,${-H*.86}px) scale(.52) rotate(3deg)`, offset:.72},{transform:`translate(${dx*1.6}px,${-H*1.08 - 190}px) scale(.2)`, opacity:.9}], {duration:14000, easing:'cubic-bezier(.25,.6,.4,1)', fill:'forwards'}).onfinish = () => { l.style.display = 'none'; };
  const n = Math.round(clamp(W/13, 26, 64)); for (let i = 0; i < n; i++){ const d = Math.pow(Math.random(), 1.6); crowd.push({x: rnd(-10, W + 10), y: H - rnd(70, 150)*U, s: lerp(.2, .72, d), v: lerp(15, 40, d)*rnd(.8,1.2), p: rnd(0,TAU), t: -rnd(2.4, 8.5)}); } crowd.sort((a, b) => a.s - b.s);
  setTimeout(() => $('#after').classList.add('on'), 6800);
};

/* ---------- snow, sparks, comets ---------- */
let FLASH = [], folkLive = false, flakes = [], parts = [], comets = [], puffs = [], snowBoost = 0, xN, xF, fxDirty = false; const FD = Math.min(DPR, 1.5);
const COLS = ['#ffffff','#dcefff','#b4dcff','#c9d9ff'], WARM = ['#fff6df','#ffe2ac','#ffc67c','#ffffff'];
const newFlake = any => { const d = Math.random(), r = d < .62 ? rnd(.6,1.7) : d < .94 ? rnd(1.7,3.2) : rnd(3.2,6.4); return {x: Math.random()*W, y: any ? Math.random()*H : rnd(-50,-10), r, v: 16 + r*9 + rnd(0,10), sw: rnd(.4,1.5), p: rnd(0,TAU), a: r > 3.2 ? .34 : rnd(.5,.92)}; };
function burst(x, y, n = 30, pw = 1, warm = false){ for (let i = 0; i < n; i++){ const a = Math.random()*TAU, v = (70 + Math.random()*250)*pw, c = warm ? WARM : COLS; parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, t: 0, m: .8 + Math.random()*1.1, s: 1.8 + Math.random()*4, r: Math.random()*6.28, w: (Math.random()-.5)*6, c: c[Math.random()*4|0], st: Math.random() < .6}); } }
let last = performance.now(), T = 0;
function frame(now){
  const dt = Math.min(.05, (now - last)/1000); last = now; T += dt; snowBoost *= Math.pow(.35, dt); const wind = Math.sin(T*.25)*11 + snowBoost*20;
  xN.clearRect(0, 0, W, H);
  if (OUT){ if (Math.random() < dt*2.6 && !document.body.classList.contains('fly')){ const s = OUT.smoke[Math.random()*OUT.smoke.length|0]; if (s && s[0] > -20 && s[0] < W + 20) puffs.push({x:s[0], y:s[1], t:0, k:s[2]}); } for (let i = puffs.length - 1; i >= 0; i--){ const p = puffs[i]; p.t += dt/5.5; if (p.t > 1){ puffs.splice(i, 1); continue; } if (p.h){ xN.globalAlpha = .9*Math.min(1, p.t*6)*(1 - p.t); xN.fillStyle = '#ffd9d6'; heart(xN, p.x + p.t*p.k*.2 + Math.sin(p.t*8)*p.k*.06, p.y + camY - p.t*p.k*1.05, p.k*(.05 + p.t*.07)); xN.globalAlpha = 1; continue; } spr(xN, GLOW.mist, p.x + p.t*p.k*.24 + Math.sin(p.t*7 + p.k)*p.k*.05, p.y + camY - p.t*p.k*.95, p.k*(.09 + p.t*.3), .62*Math.sin(Math.PI*Math.min(1, p.t*1.3 + .1))*(1 - p.t*.5)); } }
  for (let i = FLASH.length - 1; i >= 0; i--){ const f = FLASH[i]; f.t += dt/1.5; if (f.t > 1){ FLASH.splice(i, 1); continue; } spr(xN, GLOW.warm, f.x, f.y + camY, f.r*(.8 + f.t*.4), .85*Math.abs(Math.sin(f.t*Math.PI*2))*(1 - f.t*.4)); }
  { const on = T - Math.max(ACT.snow, ACT.pink, ACT.teach) < 2.6; if (on || folkLive) paintFolk(); folkLive = on; }
  for (let i = crowd.length - 1; i >= 0; i--){ const l = crowd[i]; l.t += dt; if (l.t < 0) continue; l.y -= l.v*dt; l.x += Math.sin(l.t*.6 + l.p)*5*dt + wind*.12*dt; if (l.y < -60){ crowd.splice(i, 1); continue; } const a = Math.min(1, l.t*.9), w = 48*l.s, h = 64*l.s; spr(xN, GLOW.warm, l.x, l.y, w*1.5, a*.62); xN.globalAlpha = a; xN.drawImage(lanS, l.x - w/2, l.y - h/2, w, h); xN.globalAlpha = 1; }
  for (const f of flakes){ f.y += f.v*dt*(1 + snowBoost); f.x += (Math.sin(T*f.sw + f.p)*f.r*6 + wind*(f.r/3))*dt; if (f.y > H + 12) Object.assign(f, newFlake(false)); if (f.x > W + 12) f.x = -10; else if (f.x < -12) f.x = W + 10; spr(xN, GLOW.soft, f.x, f.y, f.r*1.5, f.a); }
  if (dG && !document.hidden && document.body.classList.contains('awake')){ dAng += dt*((soundOn ? .62 : .16) + dSpin); dSpin *= Math.pow(.3, dt); if (dSpin < .02) dSpin = 0; paintDancer(dG, dAng); }
  if (lake && lake.g) stepLake(dt);
  if (drips.length) stepDrips(dt);
  for (let i = comets.length - 1; i >= 0; i--){ const c = comets[i]; c.t += dt/c.dur; const t = Math.min(1, c.t), k = t*t*(3-2*t); c.px = (1-k)*(1-k)*c.x0 + 2*(1-k)*k*c.cx + k*k*c.x1; c.py = (1-k)*(1-k)*c.y0 + 2*(1-k)*k*c.cy + k*k*c.y1; for (let j = 0; j < 4; j++) parts.push({x: c.px + rnd(-3,3), y: c.py + rnd(-3,3), vx: rnd(-18,18), vy: rnd(-18,18), t: 0, m: rnd(.4,1), s: rnd(1.4,3.4), r: 0, w: 4, c: (c.warm ? WARM : COLS)[Math.random()*4|0], st: Math.random() < .4}); if (t >= 1){ comets.splice(i, 1); c.end && c.end(); } }
  if (parts.length || comets.length || fxDirty){ xF.clearRect(0, 0, W, H); fxDirty = parts.length > 0; xF.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--){ const p = parts[i]; p.t += dt; if (p.t > p.m){ parts.splice(i, 1); continue; } const q = Math.pow(.25, dt); p.vx *= q; p.vy = p.vy*q + 55*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.r += p.w*dt; const k = 1 - p.t/p.m; xF.globalAlpha = Math.min(1, k*1.6)*(.72 + .28*Math.sin(p.t*26)); xF.fillStyle = p.c; if (p.st){ xF.save(); xF.translate(p.x, p.y); xF.rotate(p.r); spark4(xF, 0, 0, p.s*(.6 + .4*k)); xF.restore(); } else { xF.beginPath(); xF.arc(p.x, p.y, p.s*.4, 0, TAU); xF.fill(); } }
    for (const c of comets) if (c.px !== undefined) spr(xF, c.warm ? GLOW.bulb : GLOW.star, c.px, c.py, 34, 1); xF.globalAlpha = 1; xF.globalCompositeOperation = 'source-over'; }
  requestAnimationFrame(frame);
}

//@@AUDIO@@

/* ---------- start ---------- */
function layout(first){
  W = innerWidth; H = innerHeight; U = clamp(H/844, .74, 1.25); if (W < 350) U *= .92;
  xN = fit($('#snow'), W, H, 1); xF = fit($('#fx'), W, H, FD); const n = Math.round(clamp(W*H/4600, 60, 170)); while (flakes.length < n) flakes.push(newFlake(true)); flakes.length = n;
  paintSky(); paintFar(); paintTown(); paintTreeAll(); layFolk(); layoutWindow();
  if (scene === 'window' && !windowOpened){ setCam(WR.y + WR.h*.62 - (TB.y + TB.h*.06), 44*U); paintRoom(); paintFog(); const I = $('#intro'), y = WR.y, h = WR.h; I.children[0].style.top = y + h*.27 + 'px'; I.children[1].style.top = y + h*.27 + clamp(W*.2, 68, 118) + 18 + 'px'; I.children[2].style.top = y + h + 58 + 'px'; I.children[3].style.top = y + h + 94 + 'px'; if (!first && fogReady) writeHello(true); } else if (lake && lake.phase !== 'end'){ paintLake(); lakeLayout(); setCam(-LC()); } else setCam(0);
  if (scene !== 'window') layoutStars(); layoutCard(); if (exploring) layoutSpots();
}
(function init(){
  const t0 = performance.now();
  const root = document.documentElement.style; root.setProperty('--grain', grain(false)); root.setProperty('--grainD', grain(true)); paper(); paintSeal(); paintGift(); writeMs = fillLetter(); layout(true); if (/[?&]t=1/.test(location.search)) console.log('ready ' + Math.round(performance.now() - t0) + 'ms'); fonts.then(() => { layoutCard(); });
  let lw = W, lh = H, rt; addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2 && Math.abs(innerHeight - lh) < 140) return; clearTimeout(rt); rt = setTimeout(() => { if (document.activeElement === $('#wishText')) return; lw = innerWidth; lh = innerHeight; layout(false); }, 180); });
  requestAnimationFrame(frame);
  if (OG){ $('#intro').style.display = 'none'; document.body.classList.add('awake'); fonts.then(async () => { await writeHello(true); const X = WR.x + WR.w/2, Y = WR.y + WR.h*.78; for (let a = 0; a < TAU; a += .06) for (let k = 0; k <= 1; k += .2) wipeDot(X + Math.cos(a)*WR.w*.31*k, Y + Math.sin(a)*WR.h*.13*k, 28); $('#tree').classList.add('lit'); document.body.classList.add('og'); }); return; }
  const peek = (location.search.match(/[?&]peek=(\w+)/) || [])[1]; // for checking a scene directly
  if (peek){ fonts.then(async () => { $('#intro').style.display = 'none'; document.body.classList.add('awake'); await openWindow(); hideHint(); if (peek === 'lake'){ $('#tree').classList.add('lit'); await sleep(1500); await lakeStep(); return; } if (peek === 'stars'){ STARS.forEach((s, i) => lightStar(i)); return; } $('#skyHit').style.display = 'none'; $('#sky').classList.add('dim'); $('#tree').classList.add('lit'); raiseCard(); if (peek === 'letter'){ await sleep(2000); openCard(); } }); return; }
  $('#intro').addEventListener('click', async () => { startAudio(); buzz(15); noise(.5, 900, 2200, .05); document.body.classList.add('awake'); $('#intro').classList.add('out'); await Promise.all([sleep(2300), fonts]); await writeHello(); fogReady = true; if (windowOpened) return; showHint('用手指抹開窗上的霧', 0, 'wipe'); setTimeout(() => { if (!windowOpened) $('#wink').classList.add('on'); }, 1600); setTimeout(() => { if (!windowOpened && gridDone < 6) touchAt(WR.x + WR.w/2, WR.y + WR.h*.66, 'wipe'); }, 700); }, {once:true});
  document.addEventListener('pointerdown', e => { if (scene === 'card' && !exploring && !e.target.closest('button,#book,.slip')){ if (moonHit(e.clientX, e.clientY)) meteors(); else burst(e.clientX, e.clientY, 12, .42); } });
})();
