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
  birthday: '十月二十九日的天蠍座',
  starWish: '願你在每個寒冷的冬夜，都有星光作伴'
};
/* ===================================================================== */
const OG = /[?&]og=1/.test(location.search);
document.querySelectorAll('.nm').forEach(e => e.textContent = CARD.name);
$('#sig').textContent = CARD.from; $('#date').textContent = CARD.date; $('#csSub').textContent = CARD.birthday; $('#csSub2').textContent = CARD.starWish;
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
const hB = x => H - (128 + 15*Math.sin((x-W/2)/(150*U) + 2.1) + 6*Math.sin((x-W/2)/(61*U)))*U, hF = x => H - (74 + 9*Math.sin((x-W/2)/(128*U) + .4) + 3*Math.sin((x-W/2)/(47*U) + 2))*U;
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
  const lowr = x => H - (30 + 7*Math.sin((x-W/2)/(110*U) + 3.4))*U; g.fillStyle = 'rgba(120,150,205,.5)';
  for (let i = 0; i < 15; i++){ const t = i/14, x = X(lerp(-92, -24, t) + Math.sin(t*4)*5), y = hF(W/2) + lerp(26, 38, t)*U; g.beginPath(); g.ellipse(x + (i%2 ? 1.7 : -1.7)*U, y, 2.1*U, 1.05*U, -.3, 0, TAU); g.fill(); }
  bank(lowr, '#fbfdff', '#c3d4ef', 60);
  g.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 0; i < W/7; i++){ g.globalAlpha = .3 + r()*.6; g.fillRect(r()*W, H - r()*66*U, 1, 1); } g.globalAlpha = 1;
  if (W > 700){ pine(g, 26*U, H + 14*U, 236*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); pine(g, 96*U, H + 20*U, 150*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); pine(g, W - 30*U, H + 14*U, 216*U, r, {dark:'#0a1a3a', mid:'#1a3666'}); }
  const q = fit(gl, W, TOWN.h, 1); q.translate(0, -TOWN.top); q.globalCompositeOperation = 'lighter';
  OUT.pools.forEach(([x,y,a,b]) => { q.save(); q.translate(x, y); q.scale(1, b/a); spr(q, GLOW.warm, 0, 0, a*1.25, .5); q.restore(); }); OUT.lights.forEach(([x,y,a,s]) => spr(q, GLOW.warm, x, y, a*1.5, s*.62));
}
let treeModel = null;
function paintTreeAll(){
  const w = 184*U, h = 240*U; TB = {x: W/2 - w/2, y: H - 46*U - h*.985, w, h}; Object.assign($('#tree').style, {left:TB.x+'px', top:TB.y+'px', width:w+'px', height:h+'px'});
  treeModel = paintTree(fit($('#treeC'), w, h), w, h, seeded(3));
  const a = fit($('#lt1'), w, h), b = fit($('#lt2'), w, h); a.globalCompositeOperation = b.globalCompositeOperation = 'lighter'; paintTreeLights([a, b], w, h, treeModel);
  const t = fit($('#topper'), w, h), ty = h*.066; spr(t, GLOW.bulb, w/2, ty, w*.3, .85); t.globalAlpha = .6; t.fillStyle = '#fff3cf'; spark4(t, w/2, ty, w*.17); t.globalAlpha = 1; star5(t, w/2, ty, w*.078, '#d9a94e', '#fff0bf');
  const hc = $('#halo'), hg = fit(hc, w*2.4, h*1.7, 1); hc.style.left = -w*.7 + 'px'; hc.style.top = -h*.3 + 'px'; hg.save(); hg.scale(1, (h*1.7)/(w*2.4)); spr(hg, GLOW.warm, w*1.2, w*1.2, w*1.2, .55); hg.restore();
}
let farX = 0;
function setCam(y, fx = 0){ camY = y; farX = fx; $('#near').style.transform = `translate3d(0,${y}px,0)`; $('#farC').style.transform = `translate3d(0,${y*.82 + fx}px,0)`; }

/* ---------- the room ---------- */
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
  windowOpened = true; hideHint(); touchOff(); chimeUp([392, 523.25, 659.25, 783.99], .16); $('#fog').style.opacity = 0; $('#fogHit').style.display = 'none';
  await sleep(1300); whoosh(1.8); document.body.classList.add('fly'); $('#room').classList.add('leave'); setCam(0); snowBoost = 1.6;
  await sleep(2700); $('#room').style.display = 'none'; $('#fog').style.display = 'none'; ['#roomC','#bulbA','#bulbB','#fog'].forEach(s => { $(s).width = $(s).height = 1; }); xG = null; drips = []; document.body.classList.remove('fly');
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
  await sleep(4300); await treeStep();
  // the scorpion's heart sends down its light
  const h = STARS.find(s => s.heart), gift = $('#gift'); $('#stage').classList.add('show'); gift.style.visibility = 'hidden'; const r = gift.getBoundingClientRect(), tx = r.left + r.width/2, ty = r.top + r.height*.6; burst(h.x, h.y, 40, .7, true); whoosh(1.3);
  comets.push({x0:h.x, y0:h.y, cx:h.x + W*.3, cy:h.y + (ty - h.y)*.15, x1:tx, y1:ty, t:0, dur:1.35, warm:true, end:() => landGift(tx, ty)}); $('#skyHit').style.display = 'none';
}
function treeStep(){ return new Promise(res => { const p = 34, t = $('#treeHit'); Object.assign(t.style, {left:(TB.x - p)+'px', top:(TB.y - p)+'px', width:(TB.w + p*2)+'px', height:(TB.h + p*2)+'px', display:'block'}); $('#hint').style.bottom = (H - TB.y + 14) + 'px'; showHint('輕觸聖誕樹，把它點亮', 0, 'tree'); touchAt(W/2, TB.y + TB.h*.6, 'tap');
  t.addEventListener('click', async () => { t.style.display = 'none'; touchOff(); hideHint(); $('#tree').classList.add('lit'); [261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880].forEach((f, i) => setTimeout(() => { chime(f, .12); burst(W/2 + rnd(-1,1)*TB.w*.36*(1 - i/11), TB.y + TB.h*(.88 - i*.078), 5, .24, true); }, i*185)); await sleep(2050); burst(W/2, TB.y + TB.h*.066, 46, .8, true); chimeUp([523.25, 659.25, 783.99, 1046.5], .1); buzz(18); await sleep(1700); $('#hint').style.bottom = ''; res(); }, {once:true}); }); }
const moonHit = (x, y) => Math.hypot(x - MOON.x, y - MOON.y) < MOON.r + 20; let lastSh = -9e9;
function meteors(){ if (performance.now() - lastSh < 2500) return; lastSh = performance.now(); burst(MOON.x, MOON.y, 24, .6); for (let i = 0; i < 7; i++) setTimeout(() => { const x0 = rnd(W*.3, W*1.05), y0 = rnd(-20, H*.14); comets.push({x0, y0, cx:x0 - W*.2, cy:y0 + H*.12, x1:x0 - rnd(W*.4, W*.7), y1:y0 + rnd(H*.24, H*.38), t:0, dur:rnd(.9,1.4)}); chime([523.25,587.33,659.25,783.99,880,987.77,1046.5][i], .1); }, i*250); }

/* ---------- the gift ---------- */
let gState = 0, gBusy = false; const gift = $('#gift'), setV = (k, v) => gift.style.setProperty(k, v);
function paintGift(){
  const [c, g] = off(256, 256, 2), r = seeded(6), b = g.createLinearGradient(0, 0, 256, 256); b.addColorStop(0, '#3f6cc0'); b.addColorStop(.5, '#2a4f9e'); b.addColorStop(1, '#1b3576'); g.fillStyle = b; g.fillRect(0, 0, 256, 256);
  // wrapping paper printed with silver snowflakes and small Scorpius charts
  const S = (x, y, k, a) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = 'rgba(232,240,255,.62)'; g.lineWidth = .8; g.beginPath(); STARS.forEach(s => { if (s.p >= 0){ const p = STARS[s.p]; g.moveTo((p.u-12)*k, (p.v-12)*k); g.lineTo((s.u-12)*k, (s.v-12)*k); } }); g.stroke(); STARS.forEach(s => { g.fillStyle = s.heart ? '#f3cf8c' : '#fff'; spark4(g, (s.u-12)*k, (s.v-12)*k, s.heart ? 5 : 2.8); }); g.restore(); };
  g.strokeStyle = 'rgba(238,244,255,.85)'; [[40,44,17],[214,30,12],[150,96,10],[28,150,11],[226,150,18],[96,222,15],[186,226,10]].forEach(([x,y,q], i) => snowflake(g, x, y, q, 1.15, i*.4)); S(112, 48, 2.5, .1); S(150, 172, 2.6, -.35);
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
function engrave(g, x, y, k, main, fine){ g.save(); g.translate(x - SCO.u0*k, y - SCO.v0*k); g.scale(k, k); g.lineCap = 'round'; g.lineWidth = main/k; SCP.main.forEach(d => g.stroke(new Path2D(d))); g.globalAlpha = .62; g.lineWidth = fine/k; SCP.fine.forEach(d => g.stroke(new Path2D(d))); g.restore(); }
function layoutCard(){
  const land = W > 860 && W > H, av = H - (land ? 146 : 128) - (W < 700 ? 62 : 24); CW = Math.min(W*.865, W > 700 ? 440 : 410); CH = Math.min(av, CW*(land ? 1.42 : 1.55)); CW = Math.min(CW, CH/1.28); if (W >= 720) CW = Math.min(CW, (W - 56)/2); CH = Math.min(CH, CW*1.55); wide = W >= CW*2 + 50; card.classList.toggle('two', wide); document.body.classList.toggle('land', land); bookTop = (W < 700 ? 60 : 24) + Math.max(0, (av - CH)*.45); const b = $('#book'); b.style.top = bookTop + 'px'; card.style.setProperty('--cw', CW + 'px'); card.style.setProperty('--ch', CH + 'px'); if (opened) card.style.setProperty('--shift', wide ? CW/2 + 'px' : '0px'); paintCard(); }
function grain(dark){ const [c, g] = off(120, 120, 1), im = g.createImageData(120, 120), r = seeded(dark ? 2 : 1); for (let i = 0; i < im.data.length; i += 4){ const v = r(); im.data[i] = im.data[i+1] = im.data[i+2] = v < .5 ? 0 : 255; im.data[i+3] = Math.pow(Math.abs(v - .5)*2, 2)*(dark ? 13 : 8); } g.putImageData(im, 0, 0); return `url(${c.toDataURL()})`; }
function paintCard(){
  // foil stamping on the cover: her constellation
  const [c, g] = off(CW, CH), r = seeded(12); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 1.5; g.strokeRect(13, 13, CW - 26, CH - 26); g.lineWidth = .6; g.strokeRect(18, 18, CW - 36, CH - 36);
  for (const [X, Y] of [[18,18],[CW-18,18],[18,CH-18],[CW-18,CH-18]]){ g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(X, Y, 15, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; snowflake(g, X, Y, 11, 1.1, .26); }
  const bw = SCO.u1 - SCO.u0, bh = SCO.v1 - SCO.v0, k = Math.min(CW*.86/bw, CH*.5/bh), X = CW/2 - bw*k/2, Y = CH*.255; g.globalAlpha = .9; engrave(g, X, Y, k, 1.15, .65); g.globalAlpha = 1;
  STARS.forEach(s => { const x = X + (s.u - SCO.u0)*k, y = Y + (s.v - SCO.v0)*k, q = (s.heart ? 12 : 9.5 - s.mag*1.25)*CW/340; g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x, y, q*.62, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; spark4(g, x, y, q); });
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${CW*.128}px "Pinyon Script","Snell Roundhand",cursive`; g.lineWidth = .5; g.fillText('Merry Christmas', CW/2, CH*.165); g.strokeText('Merry Christmas', CW/2, CH*.165); g.font = `${CW*.185}px "Pinyon Script","Snell Roundhand",cursive`; g.fillText(CARD.name, CW/2, CH*.845); g.strokeText(CARD.name, CW/2, CH*.845);
  for (let i = 0; i < 64; i++){ const x = 30 + r()*(CW - 60), y = 30 + r()*(CH - 60); if (Math.abs(y - CH*.165) < CW*.09 || Math.abs(y - CH*.845) < CW*.12) continue; g.globalAlpha = .35 + r()*.5; g.beginPath(); g.arc(x, y, .5 + r()*.9, 0, TAU); g.fill(); } g.globalAlpha = 1;
  const u = `url(${c.toDataURL()})`, f = $('#foil'); f.style.webkitMaskImage = u; f.style.maskImage = u;
  // facing page
  const lw = CW*.78, lk = lw/bw, l = fit($('#leafC'), lw, bh*lk); l.strokeStyle = '#5470ad'; engrave(l, 0, 0, lk, 1, .55); l.strokeStyle = '#35508f'; l.lineWidth = 1; l.beginPath(); STARS.forEach(s => { if (s.p >= 0){ const p = STARS[s.p]; l.moveTo((p.u-SCO.u0)*lk, (p.v-SCO.v0)*lk); l.lineTo((s.u-SCO.u0)*lk, (s.v-SCO.v0)*lk); } }); l.stroke(); STARS.forEach(s => { l.fillStyle = s.heart ? '#b8433c' : '#24407f'; spark4(l, (s.u-SCO.u0)*lk, (s.v-SCO.v0)*lk, s.heart ? 10 : 7); });
  $('#leafT').innerHTML = `${CARD.birthday}<br>${CARD.starWish.replace('，', '，<br>')}`;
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
  $('.p3').innerHTML = `<path d="M0 190V170Q60 158 120 170T230 168T320 162V190Z" fill="#fbfcff"/><path d="M155 166h10v12h-10z" fill="#fbfcff"/>${t}${dots}<path d="${s}Z" fill="#dcb166"/>${pn(22, 178, 58, '#fbfcff')}${pn(46, 182, 38, '#eef3fc')}${pn(298, 176, 62, '#fbfcff')}${pn(272, 181, 36, '#eef3fc')}`;
}
function paintSeal(){
  const g = fit($('#sealC'), 120, 120, 2), n = noise1(4), R = a => 50 + 5*n((a/TAU)*9 + 20) + 2.5*Math.sin(a*3 + 1), blob = (k, dx = 0, dy = 0) => { g.beginPath(); for (let i = 0; i <= 90; i++){ const a = i/90*TAU, q = (i === 90 ? R(0) : R(a)*lerp(1, R(0)/R(TAU), i/90))*k; g.lineTo(60 + dx + Math.cos(a)*q, 60 + dy + Math.sin(a)*q); } g.closePath(); };
  g.save(); g.shadowColor = 'rgba(20,16,50,.45)'; g.shadowBlur = 12; g.shadowOffsetY = 5; g.fillStyle = '#7c1f2b'; blob(1); g.fill(); g.restore(); let k = g.createRadialGradient(42, 36, 4, 60, 60, 60); k.addColorStop(0, '#d8606a'); k.addColorStop(.4, '#a93240'); k.addColorStop(1, '#701a27'); g.fillStyle = k; blob(.98); g.fill();
  k = g.createLinearGradient(30, 24, 92, 98); k.addColorStop(0, '#641521'); k.addColorStop(.5, '#a12d3b'); k.addColorStop(1, '#d6646c'); g.strokeStyle = k; g.lineWidth = 3.4; g.beginPath(); g.arc(60, 60, 39, 0, TAU); g.stroke(); g.fillStyle = 'rgba(112,24,36,.4)'; g.beginPath(); g.arc(60, 60, 37, 0, TAU); g.fill();
  const m = new Path2D('M36 46Q42 40 43 49V76M43 50Q50 39 54 50V76M54 50Q61 39 65 50V72Q66 82 76 78L85 71M85 71L77.500 70.500M85 71L84 78.500'); g.lineCap = g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = 'rgba(80,12,24,.75)'; g.save(); g.translate(1.300, 1.700); g.stroke(m); g.restore(); g.strokeStyle = '#e58a8c'; g.save(); g.translate(-.8, -1); g.stroke(m); g.restore(); g.strokeStyle = '#c04a56'; g.stroke(m);
}
function fillLetter(){ const m = $('#msg'); m.innerHTML = ''; let n = 0; CARD.message.forEach(t => { const p = document.createElement('p'); p.className = 'ms'; const a = [...t], keep = a.length - 4; let host = p; a.forEach((c, i) => { if (i === keep && a.length > 8){ host = document.createElement('span'); host.style.whiteSpace = 'nowrap'; p.appendChild(host); } const s = document.createElement('span'); s.className = 'c'; s.textContent = c; s.style.animationDelay = (n*.058).toFixed(2) + 's'; n += /[，。、！？]/.test(c) ? 4.5 : 1; host.appendChild(s); }); n += 5; m.appendChild(p); }); return n*58 + 700; }
function fitLetter(){ const l = $('#letter'); for (let f = Math.min(22, CW*.058); f > 11; f -= .25){ card.style.setProperty('--fs', f + 'px'); if (l.children[0].offsetHeight + $('#msg').offsetHeight + l.children[2].offsetHeight + f*.5 <= l.clientHeight) break; } }
function raiseCard(){ scene = 'card'; card.classList.add('show'); card.setAttribute('aria-hidden', 'false'); $('#sky').classList.add('far'); $('#dusk').classList.add('on'); whoosh(1); setTimeout(() => { $('#stage').classList.add('gone'); card.classList.add('steady'); showHint('輕觸賀卡，把它打開', 0, 'card'); }, 1750); }
async function openCard(){
  if (opened || !card.classList.contains('steady')) return; opened = true; hideHint(); touchOff(); card.classList.add('open','turning'); card.style.setProperty('--shift', wide ? CW/2 + 'px' : '0px'); noise(.7, 500, 1500, .07); $('#cover').tabIndex = -1;
  await sleep(1150); chimeUp([293.66, 392, 523.25], .13); await sleep(900); card.classList.remove('turning'); card.classList.add('write'); await sleep(writeMs - 300); card.classList.add('signed'); setTimeout(() => { thump(); buzz(30); }, 1350);
  await sleep(2200); if (H - bookTop - CH - 64 < 124 && !document.body.classList.contains('land') && !tilted){ showHint('拖動賀卡，看看立體的小鎮', 0, 'hand'); for (let i = 0; i < 24 && !tilted; i++) await sleep(200); hideHint(); await sleep(450); tilted = true; } $('#acts').classList.add('in'); for (let i = 0; i < 4; i++) setTimeout(() => burst(rnd(0,W), rnd(H*.06, H*.24), 16, .6), i*240); if (!tilted) showTilt();
}
let writeMs = 0, tilted = false; const showTilt = () => { $('#hint').style.bottom = (document.body.classList.contains('land') ? 82 : Math.max(H - bookTop - CH - 64, 124)) + 'px'; showHint('拖動賀卡，看看立體的小鎮', 500, 'hand'); setTimeout(() => { if (scene === 'card') hideHint(); }, 6500); };
(() => { const b = $('#book'); let act = false, sx = 0, sy = 0, mv = false; const S = (k, v) => card.style.setProperty(k, v), ap = (x, y) => { const c = W/2, nx = clamp((x - c)/(CW*.62), -1, 1), ny = clamp((y - bookTop - CH/2)/(CH/2), -1, 1); S('--ty', nx*17 + 'deg'); S('--tx', -ny*11 + 'deg'); S('--gx', 50 + nx*46 + '%'); S('--gy', 50 + ny*42 + '%'); };
  b.addEventListener('pointerdown', e => { if (!card.classList.contains('steady')) return; act = true; mv = false; sx = e.clientX; sy = e.clientY; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => { if (!card.classList.contains('steady') || (!act && e.pointerType !== 'mouse')) return; if (act && Math.hypot(e.clientX - sx, e.clientY - sy) > 7 && !mv){ mv = true; if (opened && !tilted){ tilted = true; hideHint(); } } if (mv || !act){ card.classList.toggle('drag', act); ap(e.clientX, e.clientY); } });
  const end = e => { const tap = act && !mv && e.type === 'pointerup'; act = false; card.classList.remove('drag'); if (e.pointerType !== 'mouse' || e.type === 'pointerleave' || tap){ S('--tx','0deg'); S('--ty','0deg'); S('--gx','38%'); S('--gy','30%'); } if (tap) openCard(); };
  ['pointerup','pointercancel','pointerleave'].forEach(k => b.addEventListener(k, end)); $('#cover').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openCard(); }); })();

/* ---------- wishes ---------- */
const PAGE = location.origin + location.pathname; let lastWish = '';
const shareTG = w => { const t = w ? `我拆開了你送的冬夜禮物 🎁\n我對 2027 年的願望是：「${w}」` : '我拆開了你送的冬夜禮物 🎁 多謝你！', u = `https://t.me/share/url?url=${encodeURIComponent(PAGE)}&text=${encodeURIComponent(t)}`; window.open(u, '_blank') || (location.href = u); };
$('#bTg').onclick = $('#bTg2').onclick = () => shareTG(lastWish); $('#bReplay').onclick = () => location.reload();
const away = on => { card.classList.toggle('away', on); $('#acts').classList.toggle('in', !on); };
$('#bWish').onclick = () => { hideHint(); away(true); $('#wish').classList.add('on'); setTimeout(() => $('#wishText').focus(), 450); };
$('#bWishCancel').onclick = $('#bBack').onclick = () => { $('#wish').classList.remove('on'); $('#after').classList.remove('on'); $('#dusk').classList.add('on'); $('#sky').classList.add('far'); away(false); };
function paintLantern(g, w, h){ // a paper sky lantern
  const p = new Path2D(`M${w*.24} ${h*.16}C${w*.1} ${h*.36} ${w*.14} ${h*.6} ${w*.27} ${h*.8}L${w*.73} ${h*.8}C${w*.86} ${h*.6} ${w*.9} ${h*.36} ${w*.76} ${h*.16}Q${w*.5} ${h*.05} ${w*.24} ${h*.16}Z`), k = g.createRadialGradient(w*.5, h*.74, w*.04, w*.5, h*.58, h*.56); k.addColorStop(0, '#fffdf0'); k.addColorStop(.24, '#ffe9ac'); k.addColorStop(.58, '#ffb85e'); k.addColorStop(1, '#d9682c'); g.fillStyle = k; g.fill(p);
  g.save(); g.clip(p); g.strokeStyle = 'rgba(160,70,24,.3)'; g.lineWidth = Math.max(.5, w*.011); for (const q of [-.8,-.34,.34,.8]){ g.beginPath(); g.moveTo(w*(.5 + q*.22), h*.06); g.bezierCurveTo(w*(.5 + q*.44), h*.34, w*(.5 + q*.42), h*.6, w*(.5 + q*.26), h*.82); g.stroke(); } g.restore(); g.fillStyle = '#8a3c17'; g.fillRect(w*.26, h*.79, w*.48, h*.022); g.fillStyle = '#fff7dc'; g.beginPath(); g.ellipse(w*.5, h*.85, w*.045, h*.05, 0, 0, TAU); g.fill(); }
const [lanS, lanG] = off(48, 64, 2); paintLantern(lanG, 48, 64); let crowd = [];
$('#bLaunch').onclick = () => {
  const t = $('#wishText').value.trim(); lastWish = t || lastWish; $('#wishText').blur(); $('#wish').classList.remove('on'); $('#dusk').classList.remove('on'); $('#lanT').textContent = t ? ([...t].length > 12 ? [...t].slice(0, 11).join('') + '…' : t) : '願望'; const l = $('#lan'); l.style.display = ''; const g = fit($('#lanC'), 120, 160); paintLantern(g, 120, 160); chimeUp([261.63, 329.63, 392, 523.25], .24); buzz(20);
  const dx = rnd(-W*.12, W*.12); l.getAnimations && l.getAnimations().forEach(a => a.cancel()); l.animate([{transform:'translate(0,0) scale(1.15)'},{transform:`translate(${dx*.2}px,${-H*.62}px) scale(1.05) rotate(-3deg)`, offset:.36, easing:'ease-in'},{transform:`translate(${dx}px,${-H*.86}px) scale(.52) rotate(3deg)`, offset:.72},{transform:`translate(${dx*1.6}px,${-H*1.08}px) scale(.2)`, opacity:.9}], {duration:13000, easing:'cubic-bezier(.25,.6,.4,1)', fill:'forwards'});
  const n = Math.round(clamp(W/13, 26, 64)); for (let i = 0; i < n; i++){ const d = Math.pow(Math.random(), 1.6); crowd.push({x: rnd(-10, W + 10), y: H - rnd(70, 150)*U, s: lerp(.2, .72, d), v: lerp(15, 40, d)*rnd(.8,1.2), p: rnd(0,TAU), t: -rnd(2.4, 8.5)}); } crowd.sort((a, b) => a.s - b.s);
  setTimeout(() => $('#after').classList.add('on'), 6800);
};

/* ---------- snow, sparks, comets ---------- */
let flakes = [], parts = [], comets = [], puffs = [], snowBoost = 0, xN, xF, fxDirty = false; const FD = Math.min(DPR, 1.5);
const COLS = ['#ffffff','#dcefff','#b4dcff','#c9d9ff'], WARM = ['#fff6df','#ffe2ac','#ffc67c','#ffffff'];
const newFlake = any => { const d = Math.random(), r = d < .62 ? rnd(.6,1.7) : d < .94 ? rnd(1.7,3.2) : rnd(3.2,6.4); return {x: Math.random()*W, y: any ? Math.random()*H : rnd(-50,-10), r, v: 16 + r*9 + rnd(0,10), sw: rnd(.4,1.5), p: rnd(0,TAU), a: r > 3.2 ? .34 : rnd(.5,.92)}; };
function burst(x, y, n = 30, pw = 1, warm = false){ for (let i = 0; i < n; i++){ const a = Math.random()*TAU, v = (70 + Math.random()*250)*pw, c = warm ? WARM : COLS; parts.push({x, y, vx: Math.cos(a)*v, vy: Math.sin(a)*v, t: 0, m: .8 + Math.random()*1.1, s: 1.8 + Math.random()*4, r: Math.random()*6.28, w: (Math.random()-.5)*6, c: c[Math.random()*4|0], st: Math.random() < .6}); } }
let last = performance.now(), T = 0;
function frame(now){
  const dt = Math.min(.05, (now - last)/1000); last = now; T += dt; snowBoost *= Math.pow(.35, dt); const wind = Math.sin(T*.25)*11 + snowBoost*20;
  xN.clearRect(0, 0, W, H);
  if (OUT){ if (Math.random() < dt*2.6){ const s = OUT.smoke[Math.random()*OUT.smoke.length|0]; if (s && s[0] > -20 && s[0] < W + 20) puffs.push({x:s[0], y:s[1], t:0, k:s[2]}); } for (let i = puffs.length - 1; i >= 0; i--){ const p = puffs[i]; p.t += dt/5.5; if (p.t > 1){ puffs.splice(i, 1); continue; } spr(xN, GLOW.mist, p.x + p.t*p.k*.24 + Math.sin(p.t*7 + p.k)*p.k*.05, p.y + camY - p.t*p.k*.95, p.k*(.09 + p.t*.3), .62*Math.sin(Math.PI*Math.min(1, p.t*1.3 + .1))*(1 - p.t*.5)); } }
  for (let i = crowd.length - 1; i >= 0; i--){ const l = crowd[i]; l.t += dt; if (l.t < 0) continue; l.y -= l.v*dt; l.x += Math.sin(l.t*.6 + l.p)*5*dt + wind*.12*dt; if (l.y < -60){ crowd.splice(i, 1); continue; } const a = Math.min(1, l.t*.9), w = 48*l.s, h = 64*l.s; spr(xN, GLOW.warm, l.x, l.y, w*1.5, a*.62); xN.globalAlpha = a; xN.drawImage(lanS, l.x - w/2, l.y - h/2, w, h); xN.globalAlpha = 1; }
  for (const f of flakes){ f.y += f.v*dt*(1 + snowBoost); f.x += (Math.sin(T*f.sw + f.p)*f.r*6 + wind*(f.r/3))*dt; if (f.y > H + 12) Object.assign(f, newFlake(false)); if (f.x > W + 12) f.x = -10; else if (f.x < -12) f.x = W + 10; spr(xN, GLOW.soft, f.x, f.y, f.r*1.5, f.a); }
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
  paintSky(); paintFar(); paintTown(); paintTreeAll(); layoutWindow();
  if (scene === 'window' && !windowOpened){ setCam(WR.y + WR.h*.62 - (TB.y + TB.h*.06), 44*U); paintRoom(); paintFog(); const I = $('#intro'), y = WR.y, h = WR.h; I.children[0].style.top = y + h*.27 + 'px'; I.children[1].style.top = y + h*.27 + clamp(W*.2, 68, 118) + 18 + 'px'; I.children[2].style.top = y + h + 58 + 'px'; I.children[3].style.top = y + h + 94 + 'px'; if (!first && fogReady) writeHello(true); } else setCam(0);
  if (scene !== 'window') layoutStars(); layoutCard();
}
(function init(){
  const t0 = performance.now();
  const root = document.documentElement.style; root.setProperty('--grain', grain(false)); root.setProperty('--grainD', grain(true)); paper(); paintSeal(); paintGift(); writeMs = fillLetter(); layout(true); if (/[?&]t=1/.test(location.search)) console.log('ready ' + Math.round(performance.now() - t0) + 'ms'); fonts.then(() => { layoutCard(); });
  let lw = W, lh = H, rt; addEventListener('resize', () => { if (Math.abs(innerWidth - lw) < 2 && Math.abs(innerHeight - lh) < 140) return; clearTimeout(rt); rt = setTimeout(() => { if (document.activeElement === $('#wishText')) return; lw = innerWidth; lh = innerHeight; layout(false); }, 180); });
  requestAnimationFrame(frame);
  if (OG){ $('#intro').style.display = 'none'; document.body.classList.add('awake'); fonts.then(async () => { await writeHello(true); const X = WR.x + WR.w/2, Y = WR.y + WR.h*.78; for (let a = 0; a < TAU; a += .06) for (let k = 0; k <= 1; k += .2) wipeDot(X + Math.cos(a)*WR.w*.31*k, Y + Math.sin(a)*WR.h*.13*k, 28); $('#tree').classList.add('lit'); document.body.classList.add('og'); }); return; }
  const peek = (location.search.match(/[?&]peek=(\w+)/) || [])[1]; // for checking a scene directly
  if (peek){ fonts.then(async () => { $('#intro').style.display = 'none'; document.body.classList.add('awake'); await openWindow(); hideHint(); if (peek === 'stars'){ STARS.forEach((s, i) => lightStar(i)); return; } $('#skyHit').style.display = 'none'; $('#sky').classList.add('dim'); $('#tree').classList.add('lit'); raiseCard(); if (peek === 'letter'){ await sleep(2000); openCard(); } }); return; }
  $('#intro').addEventListener('click', async () => { startAudio(); buzz(15); noise(.5, 900, 2200, .05); document.body.classList.add('awake'); $('#intro').classList.add('out'); await Promise.all([sleep(2300), fonts]); await writeHello(); fogReady = true; if (windowOpened) return; showHint('用手指抹開窗上的霧', 0, 'wipe'); setTimeout(() => { if (!windowOpened && gridDone < 6) touchAt(WR.x + WR.w/2, WR.y + WR.h*.66, 'wipe'); }, 700); }, {once:true});
  document.addEventListener('pointerdown', e => { if (scene === 'card' && !e.target.closest('button,#book,.slip')){ if (moonHit(e.clientX, e.clientY)) meteors(); else burst(e.clientX, e.clientY, 12, .42); } });
})();
