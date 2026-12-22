/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DPR = Math.min(window.devicePixelRatio || 1, 2);
function seeded(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function noise1(seed){ const r = seeded(seed), v = Array.from({length:512}, r); return x => { const i = Math.floor(x), f = x - i, s = f*f*(3-2*f); return lerp(v[i & 511], v[(i+1) & 511], s); }; }
function fit(c, w, h, d = DPR){ c.width = Math.max(1, Math.round(w*d)); c.height = Math.max(1, Math.round(h*d)); c.style.width = w + 'px'; c.style.height = h + 'px'; const g = c.getContext('2d'); g.setTransform(d,0,0,d,0,0); return g; }
function off(w, h, d = DPR){ const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w*d)); c.height = Math.max(1, Math.round(h*d)); const g = c.getContext('2d'); g.setTransform(d,0,0,d,0,0); return [c, g]; }
function glowSprite(stops){ const [c, g] = off(128, 128, 1), r = g.createRadialGradient(64,64,0,64,64,64); stops.forEach(([o, col]) => r.addColorStop(o, col)); g.fillStyle = r; g.fillRect(0,0,128,128); return c; }
const GLOW = {
  warm: glowSprite([[0,'rgba(255,226,170,1)'],[.18,'rgba(255,196,118,.62)'],[.5,'rgba(255,164,84,.17)'],[1,'rgba(255,150,70,0)']]),
  bulb: glowSprite([[0,'rgba(255,250,232,1)'],[.1,'rgba(255,226,160,.95)'],[.28,'rgba(255,190,104,.34)'],[1,'rgba(255,160,80,0)']]),
  ice:  glowSprite([[0,'rgba(255,255,255,1)'],[.1,'rgba(214,236,255,.95)'],[.28,'rgba(150,200,255,.32)'],[1,'rgba(120,170,255,0)']]),
  star: glowSprite([[0,'rgba(255,255,255,1)'],[.08,'rgba(236,245,255,.9)'],[.24,'rgba(170,205,255,.24)'],[1,'rgba(130,170,255,0)']]),
  soft: glowSprite([[0,'rgba(255,255,255,1)'],[.35,'rgba(244,249,255,.8)'],[1,'rgba(225,238,255,0)']]),
  mist: glowSprite([[0,'rgba(200,218,245,.5)'],[.5,'rgba(190,210,242,.18)'],[1,'rgba(180,200,240,0)']])
};
const spr = (g, s, x, y, r, a = 1) => { g.globalAlpha = a; g.drawImage(s, x - r, y - r, r*2, r*2); g.globalAlpha = 1; };

/* ---------- Scorpius: true positions (RA/Dec, J2000), east to the left, in degrees ---------- */
const STARS = [
  ['β', 241.36, -19.81, 2.6, -1], ['δ', 240.08, -22.62, 2.3, 0], ['π', 239.71, -26.11, 2.9, 1],
  ['σ', 245.30, -25.59, 2.9, 1], ['α', 247.35, -26.43, 1.0, 3], ['τ', 248.97, -28.22, 2.8, 4],
  ['ε', 252.54, -34.29, 2.3, 5], ['μ', 252.97, -38.05, 3.0, 6], ['ζ', 253.60, -42.36, 3.6, 7],
  ['η', 258.04, -43.24, 3.3, 8], ['θ', 264.33, -43.00, 1.9, 9], ['ι', 266.90, -40.13, 3.0, 10], ['λ', 263.40, -37.10, 1.6, 11]
].map(([n, ra, dec, mag, p]) => ({n, u:(266.9 - ra) * .84, v:-19.81 - dec, mag, p, heart:n === 'α'}));
const SCO = {u0:-3.2, u1:32.4, v0:-6.2, v1:25.4};   // box that holds the stars and the engraved figure

/* An engraved scorpion in the manner of an old star atlas, built around the real stars. Returns SVG path strings in star degrees. */
function scorpionPaths(){
  const C = [[24.6,2.7],[22.0,3.7],[18.1,5.8],[16.2,7.0],[14.7,9.0],[13.2,11.8],[12.06,14.5],[11.7,18.2],[11.2,22.0],[7.44,23.4],[2.6,23.0],[.3,20.3],[2.3,17.6]];
  const pt = u => { const i = clamp(Math.floor(u), 0, C.length - 2), t = u - i, p0 = C[Math.max(0,i-1)], p1 = C[i], p2 = C[i+1], p3 = C[Math.min(C.length-1,i+2)];
    const f = k => .5*((2*p1[k]) + (-p0[k]+p2[k])*t + (2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t + (-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t*t*t); return [f(0), f(1)]; };
  const nr = u => { const a = pt(Math.max(0,u-.02)), b = pt(Math.min(C.length-1,u+.02)), dx = b[0]-a[0], dy = b[1]-a[1], l = Math.hypot(dx,dy) || 1; return [dx/l, dy/l, -dy/l, dx/l]; };
  const W = [[0,.7],[.45,1.35],[1,1.75],[2,2.35],[3,2.55],[4,2.35],[5,1.7],[5.7,1.12]];
  const wd = u => { for (let i = 1; i < W.length; i++) if (u <= W[i][0]){ const t = (u - W[i-1][0])/(W[i][0]-W[i-1][0]), s = t*t*(3-2*t); return lerp(W[i-1][1], W[i][1], s); } return 1.1; };
  const at = (u, s, k = 0) => { const p = pt(u), n = nr(u); return [p[0] + n[2]*s + n[0]*k, p[1] + n[3]*s + n[1]*k]; };
  const P = a => a.map(v => +v.toFixed(3)).join(' ');
  const line = pts => 'M' + pts.map(P).join('L');
  const main = [], fine = [];
  // body outline
  for (const s of [-1, 1]){ const a = []; for (let u = 0; u <= 5.7; u += .08) a.push(at(u, s*wd(u))); main.push(line(a)); }
  const nose = []; for (let k = 0; k <= 12; k++){ const t = -1 + k/6; nose.push(at(0, t*wd(0), -.5*(1 - t*t))); } main.push(line(nose));
  // plates across the body, with engraved hatching on the shaded side
  const plates = [1.18,1.75,2.3,2.85,3.4,3.95,4.5,5.05,5.7];
  plates.forEach((u, i) => { const w = wd(u), a = []; for (let k = 0; k <= 14; k++){ const t = -1 + k/7; a.push(at(u, t*w, .42*(1 - t*t))); } main.push(line(a));
    const u2 = plates[i+1]; if (!u2) return;
    for (let k = 0; k < 8; k++){ const t = .28 + k*.088, L = .3 + .5*(k/8); fine.push(line([at(u + .06, t*w, .42*(1-t*t)), at(lerp(u, u2, L), t*wd(lerp(u,u2,L)) )])); }
    for (let k = 0; k < 3; k++){ const t = -.82 + k*.1; fine.push(line([at(u + .06, t*w, .42*(1-t*t)), at(lerp(u,u2,.42 - k*.1), t*w)])); } });
  // eyes and head shield
  for (const s of [-1,1]) { const e = at(.62, s*.42); main.push(`M${e[0]-.2} ${e[1]}a.2 .2 0 1 0 .4 0a.2 .2 0 1 0 -.4 0`); }
  fine.push(line([at(.3,-.6), at(1.05,-.9)]), line([at(.3,.6), at(1.05,.9)]));
  for (let k = 0; k < 6; k++) fine.push(line([at(.35 + k*.12, .95 + k*.09), at(.62 + k*.1, .5 + k*.12)]));
  // tail: five barrel segments, then the sting
  const T = [5.7, 6.75, 7.75, 8.6, 9.5, 10.45, 11.35];
  for (let i = 0; i < T.length - 1; i++){ const a = T[i], b = T[i+1], w0 = 1.06 - i*.055;
    for (const s of [-1,1]){ const q = []; for (let k = 0; k <= 16; k++){ const t = k/16; q.push(at(lerp(a + .05, b - .05, t), s*w0*(.68 + .36*Math.sin(Math.PI*t)))); } main.push(line(q)); }
    for (const [u, d] of [[a+.05,-.22],[b-.05,.22]]){ const q = []; for (let k = 0; k <= 8; k++){ const t = -1 + k/4; q.push(at(u, t*w0*.68, d*(1-t*t))); } main.push(line(q)); }
    for (let k = 0; k < 6; k++){ const t = .2 + k*.13; fine.push(line([at(lerp(a,b,.2 + k*.02), t*w0), at(lerp(a,b,.5 + k*.055), t*w0*1.04)])); } }
  main.push('M1.05 18.55C.55 17.2 1.5 15.75 2.95 15.75C4.0 15.75 4.7 16.1 5.7 15.55C6.6 15.05 7.2 14.1 7.35 12.9C7.75 14.9 7.1 16.6 5.75 17.45C4.6 18.2 3.7 19.1 2.55 19.25');
  fine.push('M2.2 18.5C3.2 18.4 4.1 17.6 5.0 16.9','M2.0 18.0C3.0 17.9 3.8 17.2 4.6 16.6');
  // legs
  const leg = (u, s, A, Ls) => { let p = at(u, s*wd(u)*.97); const w = [.36,.27,.19,.02], go = (q, a, l) => [q[0] + Math.cos(a)*l, q[1] + Math.sin(a)*l];
    A.forEach((deg, i) => { const q = go(p, deg*Math.PI/180, Ls[i]), an = Math.atan2(q[1]-p[1], q[0]-p[0]) + Math.PI/2, c = Math.cos(an), d = Math.sin(an), mx = (p[0]+q[0])/2, my = (p[1]+q[1])/2, wm = (w[i]+w[i+1])/2 + [.12,.07,.02][i];
      for (const k of [-1,1]) main.push(`M${P([p[0]+k*c*w[i],p[1]+k*d*w[i]])}Q${P([mx+k*c*wm,my+k*d*wm])} ${P([q[0]+k*c*w[i+1],q[1]+k*d*w[i+1]])}`);
      p = q; }); };
  [[1.5,[-112,-158,-100]],[2.25,[-122,-168,-112]],[3.0,[-138,-178,-128]],[3.8,[-158,166,-160]]].forEach(([u,A],i) => leg(u, 1, A, [2.0+i*.12, 2.4+i*.1, 1.9+i*.1]));
  [[1.5,[62,14,58]],[2.25,[66,24,72]],[3.0,[70,36,86]],[3.8,[72,48,102]]].forEach(([u,A],i) => leg(u, -1, A, [2.0+i*.12, 2.4+i*.1, 1.9+i*.1]));
  // arms and claws
  const limb = (p, q, w1, w2, b) => { const an = Math.atan2(q[1]-p[1], q[0]-p[0]) + Math.PI/2, c = Math.cos(an), d = Math.sin(an), mx = (p[0]+q[0])/2, my = (p[1]+q[1])/2, wm = (w1+w2)/2 + b;
    for (const s of [-1,1]) main.push(`M${P([p[0]+s*c*w1,p[1]+s*d*w1])}Q${P([mx+s*c*wm,my+s*d*wm])} ${P([q[0]+s*c*w2,q[1]+s*d*w2])}`);
    for (let k = 0; k < 4; k++){ const t = .3 + k*.14; fine.push(`M${P([lerp(p[0],q[0],.2)+c*w1*t, lerp(p[1],q[1],.2)+d*w1*t])}L${P([lerp(p[0],q[0],.75)+c*w2*t, lerp(p[1],q[1],.75)+d*w2*t])}`); } };
  const chela = (x, y, a, L, fl) => { const c = Math.cos(a), s = Math.sin(a), T2 = (u, v) => P([x + (u*c - v*fl*s)*L, y + (u*s + v*fl*c)*L]);
    main.push(`M${T2(0,.09)}C${T2(.06,.3)} ${T2(.34,.36)} ${T2(.52,.24)}C${T2(.7,.16)} ${T2(.9,.1)} ${T2(1.02,-.06)}C${T2(.86,-.01)} ${T2(.7,.0)} ${T2(.5,.02)}`,
      `M${T2(0,-.09)}C${T2(.08,-.26)} ${T2(.3,-.3)} ${T2(.46,-.2)}C${T2(.5,-.12)} ${T2(.5,-.05)} ${T2(.5,.02)}`,
      `M${T2(.46,-.2)}C${T2(.64,-.34)} ${T2(.88,-.34)} ${T2(1.04,-.14)}C${T2(.88,-.17)} ${T2(.68,-.14)} ${T2(.5,.02)}`, `M${T2(0,.09)}L${T2(0,-.09)}`);
    for (let k = 0; k < 6; k++) fine.push(`M${T2(.1 + k*.05, .23 - k*.012)}Q${T2(.2 + k*.05,.16)} ${T2(.3 + k*.05, .1 - k*.01)}`); };
  limb([23.5,1.45],[23.2,-1.7],.55,.5,.18); limb([23.05,-1.75],[25.75,-3.7],.5,.42,.2); main.push('M22.72 -1.7A.52 .52 0 0 1 23.0 -2.3'); chela(25.9,-3.75,.12,5.6,-1);
  limb([24.0,4.4],[25.45,7.0],.55,.5,.18); limb([25.4,7.25],[27.45,6.55],.5,.42,.2); main.push('M25.0 7.2A.5 .5 0 0 0 25.55 7.78'); chela(27.6,6.5,-.32,5.0,1);
  return {main, fine};
}

/* ---------- winter village ---------- */
function pine(g, x, y, h, r, o = {}){
  const dark = o.dark || '#0f2748', mid = o.mid || '#1f4470', snow = o.snow === undefined ? .85 : o.snow, n = o.n || Math.round(clamp(h/11, 5, 9)), wide = o.wide || .23;
  g.fillStyle = o.trunk || '#16223f'; g.fillRect(x - h*.018, y - h*.07, h*.036, h*.08);
  for (let i = 0; i < n; i++){
    const t = i/n, by = y - h*.05 - t*h*.83, tw = h*wide*Math.pow(1-t, .92) + h*.012, th = h*(.95/n)*1.75, ty = by - th, L = [], R = [];
    const m = 5; for (let k = 0; k <= m; k++){ const q = k/m; L.push([x - tw*(1-q) , by - Math.sin(q*Math.PI*.5)*th*.10 + (k%2 ? -h*.012 : h*.008) + (r()-.5)*h*.012]); }
    for (let k = 1; k <= m; k++){ const q = k/m; R.push([x + tw*q, by - Math.cos(q*Math.PI*.5)*th*.10 + (k%2 ? -h*.012 : h*.008) + (r()-.5)*h*.012]); }
    const gr = g.createLinearGradient(x - tw, 0, x + tw, 0); gr.addColorStop(0, mid); gr.addColorStop(.45, mid); gr.addColorStop(1, dark);
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, ty); g.quadraticCurveTo(x - tw*.42, by - th*.42, L[0][0], L[0][1]); L.concat(R).forEach(p => g.lineTo(p[0], p[1])); g.quadraticCurveTo(x + tw*.42, by - th*.42, x, ty); g.fill();
    if (snow){ // snow resting on the boughs, heavier on the moonlit left
      g.fillStyle = `rgba(238,245,255,${snow})`; g.beginPath(); g.moveTo(x, ty - h*.004); g.quadraticCurveTo(x - tw*.42, by - th*.44, L[0][0], L[0][1] - h*.004);
      g.quadraticCurveTo(x - tw*.62, by - th*.26, x - tw*.5, by - th*.2); g.quadraticCurveTo(x - tw*.42, by - th*.5, x - tw*.2, by - th*.42); g.quadraticCurveTo(x - tw*.12, by - th*.72, x + tw*.05, by - th*.66); g.quadraticCurveTo(x + tw*.04, by - th*.86, x, ty); g.fill();
      g.fillStyle = `rgba(190,210,242,${snow*.62})`; g.beginPath(); g.moveTo(R[m-1][0], R[m-1][1] - h*.004); g.quadraticCurveTo(x + tw*.55, by - th*.36, x + tw*.34, by - th*.52); g.quadraticCurveTo(x + tw*.44, by - th*.24, x + tw*.56, by - th*.2); g.quadraticCurveTo(x + tw*.7, by - th*.14, R[m-1][0], R[m-1][1]); g.fill();
    }
  }
}
function house(g, X, Y, w, o, out){
  // a cottage in three-quarter view; o.flip mirrors it, o.wall/o.side set its colours
  const f = o.flip ? -1 : 1, px = v => X + f*v*w, gw = .46, hh = (o.h || .42), pk = .40, ov = .055, L = -.5, m = L + gw/2, r1 = L + gw, r2 = .5, up = .03;
  const q = (pts, fill) => { g.fillStyle = fill; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(px(p[0]), Y - p[1]*w) : g.moveTo(px(p[0]), Y - p[1]*w)); g.closePath(); g.fill(); };
  const grad = (y0, y1, a, b) => { const c = g.createLinearGradient(0, Y - y1*w, 0, Y - y0*w); c.addColorStop(0, a); c.addColorStop(1, b); return c; };
  // chimney behind the ridge
  if (o.chim !== false){ const cx = .2; q([[cx-.05,hh+.2],[cx+.05,hh+.2],[cx+.05,hh+pk+.14],[cx-.05,hh+pk+.14]], grad(hh, hh+pk+.14, '#4a4a78', '#343a68')); q([[cx-.065,hh+pk+.13],[cx+.065,hh+pk+.13],[cx+.055,hh+pk+.185],[cx-.055,hh+pk+.185]], '#f2f7ff'); out.smoke.push([px(cx), Y - (hh+pk+.2)*w, w]); }
  q([[r1,0],[r2,up],[r2,hh+up],[r1,hh]], grad(0, hh, o.side2, o.side));
  q([[L,0],[r1,0],[r1,hh],[m,hh+pk],[L,hh]], grad(0, hh+pk, o.wall, o.wall2));
  // timber lines
  g.strokeStyle = 'rgba(8,14,40,.28)'; g.lineWidth = Math.max(.5, w*.008); for (let k = 1; k < 5; k++){ g.beginPath(); g.moveTo(px(L), Y - hh*w*k/5); g.lineTo(px(r1), Y - hh*w*k/5); g.lineTo(px(r2), Y - (hh*k/5 + up)*w); g.stroke(); }
  // snowy roof plane, softly rounded
  const rg = g.createLinearGradient(0, Y - (hh+pk+.05)*w, 0, Y - (hh-.05)*w); rg.addColorStop(0, '#f8fbff'); rg.addColorStop(.6, '#cfdef5'); rg.addColorStop(1, '#a3bae0');
  g.fillStyle = rg; g.beginPath(); g.moveTo(px(m), Y - (hh+pk+.075)*w); g.lineTo(px(m+.53), Y - (hh+pk+.085)*w); g.quadraticCurveTo(px(m+.60), Y - (hh+pk+.07)*w, px(m+.62), Y - (hh+pk*.8)*w);
  g.lineTo(px(r2+ov+.02), Y - (hh-.0+up)*w); g.quadraticCurveTo(px(r2+ov), Y - (hh-.055+up)*w, px(r2-.03), Y - (hh-.045+up)*w);
  for (let k = 0; k < 4; k++){ const a = lerp(r2-.03, r1+ov, (k+.5)/4), b = lerp(r2-.03, r1+ov, (k+1)/4); g.quadraticCurveTo(px(a), Y - (hh-.085+up*(1-k/4))*w, px(b), Y - (hh-.045+up*(.75-k/4))*w); }
  g.closePath(); g.fill();
  // eave shadow
  q([[r1+.01,hh-.05],[r2,hh-.02],[r2,hh-.07],[r1+.01,hh-.1]], 'rgba(8,14,44,.35)');
  // gable snow, thick and rounded
  g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#8ea9d8'; g.lineWidth = w*.105; g.beginPath(); g.moveTo(px(L-ov), Y - (hh-.055)*w); g.lineTo(px(m), Y - (hh+pk+.012)*w); g.lineTo(px(r1+ov), Y - (hh-.055)*w); g.stroke();
  g.strokeStyle = '#f7faff'; g.lineWidth = w*.075; g.beginPath(); g.moveTo(px(L-ov), Y - (hh-.035)*w); g.lineTo(px(m), Y - (hh+pk+.035)*w); g.lineTo(px(r1+ov), Y - (hh-.035)*w); g.stroke();
  // windows
  const win = (cx, cy, ww, wh, sk = 0) => { const x0 = px(cx-ww/2), x1 = px(cx+ww/2), y0 = Y - (cy+wh/2)*w, y1 = Y - (cy-wh/2)*w, gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, '#ffd98f'); gr.addColorStop(.55, '#ffb95c'); gr.addColorStop(1, '#f29a45');
    g.fillStyle = '#172452'; g.fillRect(Math.min(x0,x1) - w*.014, y0 - w*.014, Math.abs(x1-x0) + w*.028, y1-y0 + w*.028); g.fillStyle = gr; g.fillRect(Math.min(x0,x1), y0, Math.abs(x1-x0), y1-y0);
    g.strokeStyle = '#6b4430'; g.lineWidth = Math.max(.6, w*.013); g.beginPath(); g.moveTo((x0+x1)/2, y0); g.lineTo((x0+x1)/2, y1); g.moveTo(x0, (y0+y1)/2); g.lineTo(x1, (y0+y1)/2); g.stroke();
    g.fillStyle = '#f7faff'; g.beginPath(); g.ellipse((x0+x1)/2, y1 + w*.012, Math.abs(x1-x0)*.62, w*.018, 0, 0, TAU); g.fill();
    out.lights.push([(x0+x1)/2, (y0+y1)/2, w*.3, .8]); };
  const door = (cx, dw, dh) => { const x0 = px(cx-dw/2), x1 = px(cx+dw/2), a = Math.min(x0,x1), W2 = Math.abs(x1-x0); g.fillStyle = '#1a2450'; g.beginPath(); g.roundRect ? g.roundRect(a - w*.016, Y - dh*w - w*.016, W2 + w*.032, dh*w + w*.016, [W2*.5,W2*.5,0,0]) : g.rect(a, Y - dh*w, W2, dh*w); g.fill();
    g.fillStyle = o.door || '#7c2f3d'; g.beginPath(); g.roundRect ? g.roundRect(a, Y - dh*w, W2, dh*w, [W2*.5,W2*.5,0,0]) : g.rect(a, Y - dh*w, W2, dh*w); g.fill();
    g.strokeStyle = '#2c6b57'; g.lineWidth = Math.max(1, w*.022); g.beginPath(); g.arc(a + W2/2, Y - dh*w*.62, W2*.23, 0, TAU); g.stroke(); g.fillStyle = '#ffd98f'; g.beginPath(); g.arc(a + W2*.8, Y - dh*w*.36, Math.max(.6, w*.01), 0, TAU); g.fill();
    out.lights.push([a + W2/2, Y - dh*w*1.18, w*.2, .7]); };
  g.fillStyle = '#ffc872'; g.strokeStyle = '#172452'; g.lineWidth = w*.02; g.beginPath(); g.arc(px(m), Y - (hh+pk*.36)*w, w*.045, 0, TAU); g.fill(); g.stroke(); out.lights.push([px(m), Y - (hh+pk*.36)*w, w*.18, .7]);
  if (o.plan === 2){ win(L+.12, .2, .11, .15); win(L+.34, .2, .11, .15); door(.27, .13, .27); win(.1, .23, .11, .14); win(.42, .235, .09, .14); }
  else { door(L+.16, .14, .28); win(L+.35, .21, .12, .16); win(.12, .22, .12, .15); win(.36, .23, .12, .15); }
  // snow drifted against the walls
  g.fillStyle = '#e6eefb'; g.beginPath(); g.moveTo(px(L-.1), Y + w*.04); g.quadraticCurveTo(px(L-.02), Y - w*.05, px(L+.1), Y - w*.012); g.quadraticCurveTo(px(-.1), Y + w*.03, px(.12), Y - w*.02); g.quadraticCurveTo(px(.4), Y - w*.09, px(.62), Y + w*.04); g.closePath(); g.fill();
  out.pools.push([X + f*.02*w, Y + w*.07, w*.62, w*.13]);
}
function church(g, X, Y, w, out){
  const R = (a, b, c, d, f) => { g.fillStyle = f; g.fillRect(X + a*w, Y - (b+d)*w, c*w, d*w); };
  const wall = g.createLinearGradient(X, 0, X + w, 0); wall.addColorStop(0, '#4a5c96'); wall.addColorStop(1, '#2b396f');
  R(-.05, 0, .62, .42, wall); g.fillStyle = '#dbe7fa'; g.beginPath(); g.moveTo(X - .1*w, Y - .4*w); g.lineTo(X + .02*w, Y - .72*w); g.lineTo(X + .56*w, Y - .72*w); g.lineTo(X + .64*w, Y - .4*w); g.closePath(); g.fill();
  R(-.32, 0, .28, .82, wall); g.fillStyle = '#e9f1ff'; g.beginPath(); g.moveTo(X - .37*w, Y - .8*w); g.lineTo(X - .18*w, Y - 1.5*w); g.lineTo(X + .01*w, Y - .8*w); g.closePath(); g.fill();
  g.fillStyle = 'rgba(120,150,205,.75)'; g.beginPath(); g.moveTo(X - .18*w, Y - 1.5*w); g.lineTo(X + .01*w, Y - .8*w); g.lineTo(X - .13*w, Y - .8*w); g.closePath(); g.fill();
  const arch = (cx, y, ww, h) => { g.fillStyle = '#ffc470'; g.beginPath(); g.moveTo(X + (cx-ww/2)*w, Y - y*w); g.lineTo(X + (cx-ww/2)*w, Y - (y+h*.6)*w); g.quadraticCurveTo(X + cx*w, Y - (y+h*1.15)*w, X + (cx+ww/2)*w, Y - (y+h*.6)*w); g.lineTo(X + (cx+ww/2)*w, Y - y*w); g.fill(); out.lights.push([X + cx*w, Y - (y+h*.5)*w, w*.2, .7]); };
  arch(-.18, .56, .09, .16); arch(-.18, .1, .11, .24); [.1,.27,.44].forEach(c => arch(c, .12, .08, .2));
}

/* ---------- the tree ---------- */
function paintTree(g, w, h, r){
  const cx = w/2, R = t => (w*.46) * Math.pow(1 - t, .9) * (1 + .13*Math.sin(t*7*TAU - 1.2)) + 1.5, base = h*.93, topY = h*.075, Y = t => lerp(base, topY, t);
  const tk = g.createLinearGradient(cx - w*.03, 0, cx + w*.03, 0); tk.addColorStop(0, '#5a4550'); tk.addColorStop(1, '#2a2238'); g.fillStyle = tk; g.fillRect(cx - w*.035, base - 4, w*.07, h*.06);
  const S = []; for (let i = 0; i < 6200; i++){ const t = 1 - Math.sqrt(r()), f = (r()*2 - 1); S.push([t + (r()-.5)*.03, f, r(), r()]); }
  S.sort((a, b) => a[0] - b[0]); g.lineCap = 'round';
  for (const [t, f, a, b] of S){ const rr = R(clamp(t,0,1)), x = cx + f*rr*.95, d = Math.sqrt(1 - f*f), y = Y(t) + d*h*.022, len = h*(.013 + a*.02), lit = clamp(.5 - f*.42 + d*.25 + (b-.5)*.5, 0, 1);
    g.strokeStyle = `rgb(${Math.round(lerp(8,52,lit))},${Math.round(lerp(34,112,lit))},${Math.round(lerp(52,104,lit))})`; g.lineWidth = .7 + a*1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + f*len*.7, y + len*.35, x + f*len*1.15, y + len*(.9 + d*.3)); g.stroke(); }
  // snow caught on the outer boughs
  const gp = noise1(77); for (let i = 0; i < 760; i++){ const k = Math.floor(r()*7), f = r()*2 - 1; if (gp(k*13 + f*3.2 + 20) < .4) continue; const t = clamp((k + .42 + (r()-.5)*.3 + (gp(k*7 + f*2 + 60) - .5)*.34)/7, .02, .97), rr = R(t), d = Math.sqrt(1 - f*f), x = cx + f*rr*(.9 + r()*.1), y = Y(t) + d*h*.024 + Math.abs(f)*h*.006, q = 1.4 + r()*3.4;
    g.strokeStyle = `rgba(236,244,255,${.3 + r()*.5 - Math.max(0,f)*.24})`; g.lineWidth = .9 + r()*1.9; g.beginPath(); g.moveTo(x - q, y + f*-1.2); g.quadraticCurveTo(x, y - 1.2 - r()*1.3, x + q, y + f*1.2); g.stroke(); }
  const ball = (x, y, q, c) => { const gr = g.createRadialGradient(x - q*.35, y - q*.4, q*.1, x, y, q); gr.addColorStop(0, '#fff'); gr.addColorStop(.25, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); };
  for (let j = 0; j < 7; j++) for (let k = 0; k < 6 - j*.55; k++){ const t = (j + .72)/8, n = Math.max(1, 6 - j*.55), f = ((k + .5 + (j%2)*.35)/n)*2 - 1; if (Math.abs(f) > .92) continue; const x = cx + f*R(t)*.9, y = Y(t) + Math.sqrt(1-f*f)*h*.02; ball(x, y, w*(.02 - j*.0012), [['#e9c887','#8a6430'],['#dfe8f6','#6f86ad'],['#d06a5c','#6d2130']][(j*2 + k) % 3]); }
  return {R, Y, cx};
}
function paintTreeLights(gs, w, h, m){
  const all = [];
  for (let j = 0; j < 9; j++){ const n = Math.round(lerp(13, 3, j/8)); for (let k = 0; k <= n; k++){ const f = (k/n)*2 - 1, t = clamp((j + .35)/9.3 + f*.035, .015, .95), x = m.cx + f*m.R(t)*.93, y = m.Y(t) + (1 - f*f)*h*.034; all.push([x, y, (j*3 + k) % 4 === 0 ? GLOW.ice : GLOW.bulb]); } }
  all.forEach(([x, y, s], i) => { const g = gs[i % 2]; spr(g, s, x, y, w*.052, .95); });
  return all;
}
function star5(g, x, y, R, fillA, fillB){ // faceted star
  for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + i*Math.PI/5, b = a + Math.PI/5, ra = i%2 ? R*.42 : R, rb = i%2 ? R : R*.42; g.fillStyle = i%2 ? fillA : fillB; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a)*ra, y + Math.sin(a)*ra); g.lineTo(x + Math.cos(b)*rb, y + Math.sin(b)*rb); g.closePath(); g.fill(); }
}
function needles(g, pts, r, len, dens, cols){ // evergreen garland along a list of [x,y,angle]
  g.lineCap = 'round'; pts.forEach(([x, y, a]) => { for (let i = 0; i < dens; i++){ const s = r() < .5 ? -1 : 1, b = a + s*(.5 + r()*.85) + (r() < .3 ? Math.PI : 0), l = len*(.55 + r()*.6), ox = (r()-.5)*len*.7, oy = (r()-.5)*len*.7; g.strokeStyle = cols[Math.floor(r()*cols.length)]; g.lineWidth = .8 + r()*1.0; g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(b)*l*.6, y + oy + Math.sin(b)*l*.6, x + ox + Math.cos(b)*l, y + oy + Math.sin(b)*l + l*.12); g.stroke(); } });
}
const snowflake = (g, x, y, R, w, rot = 0) => { g.lineCap = 'round'; g.lineWidth = w; for (let k = 0; k < 6; k++){ const a = rot + k*TAU/6, c = Math.cos(a), s = Math.sin(a), L = (u, v) => [x + (u*c - v*s)*R, y + (u*s + v*c)*R]; g.beginPath(); g.moveTo(x, y); g.lineTo(...L(1,0)); for (const [u, q] of [[.42,.24],[.66,.2],[.84,.11]]) { g.moveTo(...L(u,0)); g.lineTo(...L(u+q*.8,q)); g.moveTo(...L(u,0)); g.lineTo(...L(u+q*.8,-q)); } g.stroke(); } };
const spark4 = (g, x, y, R) => { g.beginPath(); for (let i = 0; i < 8; i++){ const q = i%2 ? R*.2 : R, a = i*Math.PI/4 - Math.PI/2; g.lineTo(x + Math.cos(a)*q, y + Math.sin(a)*q); } g.closePath(); g.fill(); };

/* ---------- people in the snow ---------- */
function figure(g, x, y, h, o){ // o: coat, hat, hair, skirt, arms [[dx,dy],[dx,dy]] hands in units of h, tip (on tiptoe), scarf, bun, face
  const u = h/10, L = (pts, w, k) => { g.strokeStyle = k; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(x + p[0]*u, y - p[1]*u) : g.moveTo(x + p[0]*u, y - p[1]*u)); g.stroke(); };
  g.fillStyle = 'rgba(84,116,178,.32)'; g.beginPath(); g.ellipse(x + 1.2*u, y + .1*u, 2.9*u, .65*u, 0, 0, TAU); g.fill(); if (o.lift) y -= o.lift; const turn = o.sx !== undefined; if (turn){ g.save(); g.translate(x, 0); g.scale(Math.abs(o.sx) < .16 ? .16*(o.sx < 0 ? -1 : 1) : o.sx, 1); g.translate(-x, 0); }
  const lg = o.legs || [[[-.7,3],[-.8,.2]],[[.7,3],[.8,.2]]]; lg.forEach(q => L(q, 1.05*u, o.boot || '#2a2c50'));
  const sh = 6.1, hands = o.arms || [[-2.3,3.8],[2.3,3.8]]; hands.forEach((q, i) => { const s = i ? 1 : -1, e = o.elbow ? o.elbow[i] : [(s*1.1 + q[0])/2 + s*.35, (sh + q[1])/2]; L([[s*1.05,sh],e,q], 1.05*u, o.coat); g.fillStyle = o.mit || '#f3e3d2'; g.beginPath(); g.arc(x + q[0]*u, y - q[1]*u, .62*u, 0, TAU); g.fill(); });
  const w = o.skirt || 2.0; g.fillStyle = o.coat; g.beginPath(); g.moveTo(x - 1.1*u, y - 6.7*u); g.quadraticCurveTo(x - 1.35*u, y - 4.5*u, x - w*u, y - 2.2*u); g.quadraticCurveTo(x, y - 1.7*u, x + w*u, y - 2.2*u); g.quadraticCurveTo(x + 1.35*u, y - 4.5*u, x + 1.1*u, y - 6.7*u); g.quadraticCurveTo(x, y - 7.1*u, x - 1.1*u, y - 6.7*u); g.fill();
  const hr = o.head || 1.55, hy = 7 + hr*.82; if (o.bun){ g.fillStyle = o.hair; g.beginPath(); g.arc(x + (o.bunx || 0)*u, y - (hy + hr*1.12)*u, .72*u, 0, TAU); g.fill(); }
  g.fillStyle = o.hair || '#4a3140'; g.beginPath(); g.arc(x, y - hy*u, hr*1.08*u, 0, TAU); g.fill(); g.fillStyle = o.face || '#f6d9c4'; g.beginPath(); g.ellipse(x + (o.look || 0)*u, y - (hy - .22)*u, hr*.8*u, hr*.84*u, 0, 0, TAU); g.fill();
  if (h > 26 && !o.noface){ const fx = x + (o.look || 0)*u*1.5; g.fillStyle = 'rgba(232,130,120,.5)'; for (const s of [-1,1]){ g.beginPath(); g.ellipse(fx + s*.82*u, y - (hy - .72)*u, .34*u, .24*u, 0, 0, TAU); g.fill(); } g.fillStyle = '#3a2a36'; for (const s of [-1,1]){ g.beginPath(); g.ellipse(fx + s*.5*u, y - (hy - .22)*u, .15*u, .2*u, 0, 0, TAU); g.fill(); } g.strokeStyle = '#a8524e'; g.lineWidth = .15*u; g.beginPath(); g.arc(fx, y - (hy - .62)*u, .3*u, .25, Math.PI - .25); g.stroke(); }
  if (o.hat){ g.fillStyle = o.hat; g.beginPath(); g.arc(x, y - (hy + .2)*u, hr*1.12*u, Math.PI*1.02, -Math.PI*.02); g.quadraticCurveTo(x, y - (hy + .55)*u, x - hr*1.1*u, y - (hy + .2)*u); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y - (hy + hr*1.25)*u, .55*u, 0, TAU); g.fill(); }
  g.strokeStyle = o.scarf || '#f4f7fd'; g.lineWidth = .95*u; g.beginPath(); g.moveTo(x - 1.05*u, y - 6.75*u); g.quadraticCurveTo(x, y - 6.2*u, x + 1.05*u, y - 6.75*u); g.stroke(); if (o.tail) L([[.7,6.5],[1.3,4.8]], .8*u, o.scarf || '#f4f7fd'); if (turn) g.restore();
}
function snowman(g, x, y, h){ const B = (cy, r) => { const k = g.createRadialGradient(x - r*.4, y - cy - r*.4, r*.1, x, y - cy, r); k.addColorStop(0, '#fff'); k.addColorStop(.6, '#eaf1fc'); k.addColorStop(1, '#a9bfe4'); g.fillStyle = k; g.beginPath(); g.arc(x, y - cy, r, 0, TAU); g.fill(); }; g.fillStyle = 'rgba(84,116,178,.32)'; g.beginPath(); g.ellipse(x + h*.1, y, h*.36, h*.07, 0, 0, TAU); g.fill(); B(h*.27, h*.29); B(h*.62, h*.2); B(h*.87, h*.145); g.fillStyle = '#26305c'; for (const [a, b2, r] of [[-.05,.9,.018],[.05,.9,.018],[0,.66,.018],[0,.57,.018]]){ g.beginPath(); g.arc(x + a*h, y - b2*h, r*h + .25, 0, TAU); g.fill(); } g.fillStyle = '#e88a3c'; g.beginPath(); g.moveTo(x, y - h*.885); g.lineTo(x + h*.13, y - h*.855); g.lineTo(x, y - h*.84); g.fill(); g.strokeStyle = '#c1454f'; g.lineWidth = h*.065; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - h*.13, y - h*.755); g.quadraticCurveTo(x, y - h*.7, x + h*.13, y - h*.755); g.moveTo(x + h*.07, y - h*.74); g.lineTo(x + h*.1, y - h*.58); g.stroke(); g.strokeStyle = '#5a4550'; g.lineWidth = h*.026; g.beginPath(); g.moveTo(x - h*.18, y - h*.64); g.lineTo(x - h*.37, y - h*.78); g.moveTo(x + h*.18, y - h*.64); g.lineTo(x + h*.36, y - h*.74); g.stroke(); }

/* ---------- the music-box dancer: a small figure in 3D, drawn afresh for each angle ---------- */
function paintMusicBox(g){ // 84 x 112, the dancer stands at (42, 78)
  const E = (y, rx, ry, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(42, y, rx, ry, 0, 0, TAU); g.fill(); }, H2 = (a, b2, c2) => { const k = g.createLinearGradient(16, 0, 68, 0); k.addColorStop(0, b2); k.addColorStop(.3, a); k.addColorStop(.42, c2); k.addColorStop(.6, a); k.addColorStop(1, b2); return k; };
  E(106, 32, 5, 'rgba(0,4,24,.45)'); const gold = H2('#d8b06a','#7b592a','#fff2cb'), en = H2('#3658a6','#14265a','#7d9be0');
  for (const [x] of [[18],[66],[42]]){ g.fillStyle = '#b98f4c'; g.beginPath(); g.arc(x, x === 42 ? 107 : 104, 2.6, 0, TAU); g.fill(); }
  g.fillStyle = gold; g.fillRect(13, 100, 58, 3); E(103, 29, 4.6, gold); g.fillStyle = en; g.fillRect(15, 84, 54, 17); E(101, 27, 4.2, en); g.fillStyle = gold; g.fillRect(13.5, 82, 57, 3); E(85, 28.5, 4.4, gold); E(82, 28.5, 4.4, gold); E(81.6, 25.5, 3.7, H2('#e9eff9','#9db0d4','#ffffff'));
  g.strokeStyle = 'rgba(243,218,160,.95)'; [[27,94],[42,96],[57,94]].forEach(([x,y], i) => snowflake(g, x, y, i === 1 ? 5 : 3.8, .8, .3)); }
function paintDancer(g, th, free){
  if (!free) g.clearRect(0, 0, 84, 112); const cx = 42, fy = 81, S = Math.sin(th), C = Math.cos(th), P = (r, y, d = 0) => [cx + r*C - d*S, fy - y + (r*S + d*C)*.13, r*S + d*C]; // r: along her profile, d: sideways, y: up
  const pale = '#fbeee9', shade = '#e2c3bd', limb = (pts, w) => { g.lineCap = g.lineJoin = 'round'; const q = pts.map(p => P(...p)), go = () => { g.beginPath(); g.moveTo(q[0][0], q[0][1]); q.length === 3 ? g.quadraticCurveTo(q[1][0], q[1][1], q[2][0], q[2][1]) : g.lineTo(q[1][0], q[1][1]); g.stroke(); }; g.strokeStyle = shade; g.lineWidth = w + .9; go(); g.strokeStyle = pale; g.lineWidth = w; go(); return q[q.length-1][2]; };
  const back = () => { limb([[-1,25],[-11,27.5],[-21,35]], 2.7); const t = P(-21,35); g.fillStyle = '#e9a9a6'; g.beginPath(); g.ellipse(t[0], t[1], 2 + Math.abs(C)*.9, 1.6, -.6*C, 0, TAU); g.fill(); }, arm = d => limb([[0,42,d*3],[5.5,51,d*9.5],[1.5,61,d*2.2]], 1.9);
  const tutu = () => { for (const [y, r, k] of [[24.5,15.5,'#e7bfc0'],[25.8,16.6,'#f3d6d5'],[27,15.4,'#fdeeec']]){ g.fillStyle = k; g.beginPath(); for (let i = 0; i <= 64; i++){ const a = i/64*TAU, q = r*(1 + .045*Math.sin(a*14 + th*14)); g.lineTo(cx + Math.cos(a)*q, fy - y + Math.sin(a)*q*.27); } g.fill(); } g.strokeStyle = 'rgba(210,150,155,.5)'; g.lineWidth = .5; for (let i = 0; i < 18; i++){ const a = i/18*TAU + th; if (Math.sin(a) < -.1) continue; g.beginPath(); g.moveTo(cx + Math.cos(a)*4, fy - 27.4 + Math.sin(a)*1); g.lineTo(cx + Math.cos(a)*14.6, fy - 27 + Math.sin(a)*3.9); g.stroke(); } };
  const front = S < 0; // her raised leg is towards us when it points out of the page
  if (!free){ g.strokeStyle = '#d8b06a'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, fy + 1); g.lineTo(cx, fy - 2); g.stroke(); }
  limb([[0,2.5],[0,25]], 3); g.fillStyle = '#e9a9a6'; g.beginPath(); g.moveTo(cx - 1.5, fy - 5.5); g.lineTo(cx + 1.5, fy - 5.5); g.lineTo(cx + .6, fy); g.lineTo(cx - .6, fy); g.fill();
  if (!front) back(); const far = C > 0 ? -1 : 1; arm(far); tutu();
  g.fillStyle = '#f0c9ca'; g.beginPath(); g.moveTo(cx - 3.3, fy - 27); g.quadraticCurveTo(cx - 2.3, fy - 33, cx - 3.7, fy - 40.5); g.quadraticCurveTo(cx, fy - 38.6, cx + 3.7, fy - 40.5); g.quadraticCurveTo(cx + 2.3, fy - 33, cx + 3.3, fy - 27); g.fill();
  g.fillStyle = pale; g.beginPath(); g.moveTo(cx - 3.7, fy - 40.3); g.quadraticCurveTo(cx - 3.4, fy - 43, cx - 1.1, fy - 43.6); g.lineTo(cx - 1, fy - 46.5); g.lineTo(cx + 1, fy - 46.5); g.lineTo(cx + 1.1, fy - 43.6); g.quadraticCurveTo(cx + 3.4, fy - 43, cx + 3.7, fy - 40.3); g.quadraticCurveTo(cx, fy - 38.4, cx - 3.7, fy - 40.3); g.fill();
  if (front) back();
  const b1 = P(-3.4, 52.6), fz = P(1, 49.2); const bun = () => { g.fillStyle = '#5a3c3e'; g.beginPath(); g.arc(b1[0], b1[1], 2.1, 0, TAU); g.fill(); g.strokeStyle = '#f0c9ca'; g.lineWidth = .8; g.beginPath(); g.arc(b1[0], b1[1], 2.2, 0, TAU); g.stroke(); };
  if (S > 0) bun(); g.fillStyle = '#6b4a4a'; g.beginPath(); g.ellipse(cx, fy - 49.8, 3.5, 4, 0, 0, TAU); g.fill(); if (S > -.75){ g.fillStyle = pale; g.beginPath(); g.ellipse(fz[0], fy - 49.1, 2.9*Math.min(1, .55 + .5*(S + .75)), 3.3, 0, 0, TAU); g.fill(); } if (S <= 0) bun();
  arm(-far); g.fillStyle = 'rgba(255,255,255,.95)'; spark4(g, cx, fy - 53.8, 1.7);
}

const heart = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s*.9); g.bezierCurveTo(x - s*1.5, y - s*.1, x - s*.8, y - s*1.1, x, y - s*.35); g.bezierCurveTo(x + s*.8, y - s*1.1, x + s*1.5, y - s*.1, x, y + s*.9); g.fill(); };

/* ---------- foil art for the cover: a winter wreath with a pair of pointe shoes ---------- */
function wreath(g, cx, cy, R, r){
  const cut = f => { g.save(); g.globalCompositeOperation = 'destination-out'; f(); g.restore(); }, s = R/100; g.lineCap = g.lineJoin = 'round';
  const at = (x, y, a, f) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); f(); g.restore(); };
  const pineS = L => { g.lineWidth = 1.1; g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(L*.5, -L*.06, L, 0); g.stroke(); g.lineWidth = .75; g.beginPath(); for (let i = 1; i < 15; i++){ const t = i/15, x = L*t, y = -L*.06*4*t*(1-t)*.5, l = L*.3*(1 - t*.55); g.moveTo(x, y); g.lineTo(x + l*.72, y - l*.72); g.moveTo(x, y); g.lineTo(x + l*.72, y + l*.72); } g.stroke(); };
  const leaf = (x, y, a, L, w, fill) => { g.save(); g.translate(x, y); g.rotate(a); const p = () => { g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(L*.45, -w, L, 0); g.quadraticCurveTo(L*.45, w, 0, 0); }; cut(() => { p(); g.fill(); }); p(); if (fill){ g.save(); g.globalAlpha *= .5; g.fill(); g.restore(); } g.lineWidth = .95; g.stroke(); g.lineWidth = .6; g.beginPath(); g.moveTo(L*.06, 0); g.lineTo(L*.88, 0); for (let i = 1; i < 5; i++){ const t = i/5.4; g.moveTo(L*t, 0); g.lineTo(L*(t + .12), -w*.42*Math.sin(Math.PI*t)); g.moveTo(L*t, 0); g.lineTo(L*(t + .12), w*.42*Math.sin(Math.PI*t)); } g.stroke(); g.restore(); };
  const euca = L => { g.lineWidth = 1.05; g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(L*.5, L*.07, L, 0); g.stroke(); for (let i = 1; i <= 5; i++){ const t = i/5.6; for (const k of [-1,1]) leaf(L*t, L*.02, k*.85, 13 - i*.9, 5.2, k > 0); } leaf(L*.96, 0, 0, 12, 4, false); };
  const holly = L => { const p = () => { g.beginPath(); g.moveTo(0,0); const n = 4; for (let i = 0; i < n; i++){ const a = i/n, b = (i+1)/n, w = q => L*.27*Math.sin(Math.PI*Math.pow(q, .85)); g.quadraticCurveTo(L*(a+b)/2, -w((a+b)/2)*.42, L*b, i === n-1 ? 0 : -w(b)*1.12); } for (let i = n; i > 0; i--){ const a = i/n, b = (i-1)/n, w = q => L*.27*Math.sin(Math.PI*Math.pow(q, .85)); g.quadraticCurveTo(L*(a+b)/2, w((a+b)/2)*.42, L*b, i === 1 ? 0 : w(b)*1.12); } }; cut(() => { p(); g.fill(); }); p(); g.lineWidth = 1; g.stroke(); g.lineWidth = .6; g.beginPath(); g.moveTo(L*.05,0); g.lineTo(L*.9,0); for (let i = 1; i < 5; i++){ const t = i/5; g.moveTo(L*(t-.1),0); g.lineTo(L*t, -L*.1); g.moveTo(L*(t-.1),0); g.lineTo(L*t, L*.1); } g.stroke(); };
  const berries = (n, q) => { for (let i = 0; i < n; i++){ const a = i*2.1 + .4, d = i ? q*1.25 : 0, x = Math.cos(a)*d, y = Math.sin(a)*d; cut(() => { g.beginPath(); g.arc(x, y, q + .7, 0, TAU); g.fill(); }); g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); cut(() => { g.beginPath(); g.arc(x - q*.32, y - q*.32, q*.26, 0, TAU); g.fill(); }); } };
  // both halves grow from the foot of the wreath up towards the bow
  g.globalAlpha = .95; g.lineWidth = 1.1*s; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  for (const f of [1, -1]){ g.save(); g.translate(cx, 0); g.scale(f, 1); g.translate(-cx, 0); const q = seeded(77), P = (t, d = 0) => { const an = Math.PI/2 - t*Math.PI*.985; return [cx + Math.cos(an)*(R + d*s), cy + Math.sin(an)*(R + d*s), an - Math.PI/2]; };
    const put = (t, d, tilt, fn) => { const [x, y, an] = P(t, d); at(x, y, an + tilt, fn); };
    for (let i = 0; i < 19; i++) put(i/20 + .012, 0, (i % 2 ? .4 : -.46) + (q() - .5)*.12, () => pineS(35 + q()*6));
    for (let i = 0; i < 9; i++) put(i/9.6 + .035, i % 2 ? 3 : -3, i % 2 ? .27 : -.3, () => euca(36 + q()*5));
    for (const t of [.13, .4, .66, .9]){ put(t, 0, -.95, () => holly(21)); put(t, 0, .95, () => holly(21)); put(t, 0, 0, () => holly(23)); put(t, 0, .4, () => berries(4, 3.4)); }
    for (const [t, d] of [[.27,19],[.53,-17],[.79,18]]){ const [x, y] = P(t, d); g.save(); g.translate(x, y); g.scale(s, s); cut(() => { g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill(); }); snowflake(g, 0, 0, 7.8, .95, .2); g.restore(); }
    for (let i = 0; i < 12; i++){ const [x, y] = P(i/12 + .03, i % 2 ? 40 + (i*7) % 9 : -(33 + (i*5) % 8)); g.beginPath(); g.arc(x, y, (.8 + (i*3 % 5)*.22)*s, 0, TAU); g.fill(); } g.restore(); }
  at(cx, cy + R, Math.PI, () => { for (const k of [-.8, 0, .8]) at(0, 0, k - Math.PI/2, () => {}); }); g.save(); g.translate(cx, cy + R); g.scale(s, s); for (const k of [-2.5, -.64, -Math.PI/2, Math.PI/2]){ g.save(); g.rotate(k); holly(20); g.restore(); } berries(5, 3.8); g.restore(); g.globalAlpha = 1;
}
function pointe(g, x, y, L, rot, flip){ // one shoe hanging toe-down, satin shaded by foil density
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(L*(flip ? -1 : 1), L); g.lineCap = g.lineJoin = 'round'; const lw = v => { g.lineWidth = v/L; }, wipe = p => { g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.fill(p); g.restore(); };
  const out = new Path2D('M-.092 .03C-.128 .16 -.142 .34 -.128 .52C-.118 .66 -.098 .78 -.088 .88C-.084 .94 -.078 .985 -.06 .992C-.02 1.002 .03 1.002 .062 .992C.08 .985 .084 .94 .09 .88C.102 .78 .124 .66 .132 .52C.142 .34 .126 .16 .092 .03C.06 -.028 -.06 -.028 -.092 .03Z'), inn = new Path2D('M-.074 .042C-.094 .17 -.1 .3 -.078 .42C-.062 .505 -.03 .545 .004 .545C.036 .545 .066 .505 .08 .42C.1 .3 .094 .17 .074 .042C.048 .008 -.048 .008 -.074 .042Z');
  wipe(out); const k = g.createLinearGradient(-.14, 0, .14, .1); [[0,.5],[.16,.78],[.34,.2],[.58,.12],[.8,.46],[1,.7]].forEach(([o, v]) => k.addColorStop(o, `rgba(255,255,255,${v})`)); g.save(); g.fillStyle = k; g.fill(out); g.restore(); wipe(inn); g.save(); const k2 = g.createLinearGradient(0, 0, 0, .55); k2.addColorStop(0, 'rgba(255,255,255,.3)'); k2.addColorStop(.7, 'rgba(255,255,255,.04)'); g.fillStyle = k2; g.fill(inn); g.restore();
  lw(1.3); g.stroke(out); lw(1.05); g.stroke(inn); lw(.6); g.stroke(new Path2D('M-.083 .04C-.106 .17 -.112 .31 -.088 .43C-.07 .525 -.034 .566 .004 .566C.04 .566 .074 .525 .09 .43C.112 .31 .106 .17 .083 .04'));
  g.save(); g.clip(out); lw(.6); g.beginPath(); for (let i = 0; i < 11; i++){ const t = i/11; g.moveTo(-.135 + t*.035, .5 + t*.34); g.quadraticCurveTo(-.09 + t*.02, .56 + t*.32, -.055 + t*.015, .63 + t*.27); } g.stroke(); lw(.95); g.beginPath(); g.moveTo(-.1, .885); g.quadraticCurveTo(0, .93, .1, .885); g.stroke(); lw(.55); g.beginPath(); for (let i = -5; i <= 5; i++){ g.moveTo(i*.0125, .985); g.lineTo(i*.0165, .918 - Math.abs(i)*.0025); } g.stroke(); g.restore();
  lw(.85); g.stroke(new Path2D('M.004 .552C-.05 .52 -.066 .585 .004 .56C.074 .585 .058 .52 .004 .552M.004 .56L-.022 .615M.004 .56L.03 .615')); g.restore();
}
function coverArt(g, cx, cy, R, r){ // everything hanging together
  const s = R/100; wreath(g, cx, cy, R, r); const T = cy - R*.93, a = [cx - 17*s, cy - R*.2], b = [cx + 17*s, cy - R*.09], S = R*.86;
  const rb = (x0, c1, c2, x1, y1) => ribbon(g, [[cx + x0*s, T], [cx + c1*s, T + 26*s], [cx + c2*s, y1 - 24*s], [x1, y1]], 5.6*s);
  rb(2, 26, -2, a[0] + 5*s, a[1] + 6*s); rb(-2, -28, 8, b[0] - 5*s, b[1] + 6*s); rb(-4, -34, -36, a[0] - 7*s, a[1] + 5*s); rb(4, 36, 38, b[0] + 7*s, b[1] + 5*s);
  pointe(g, b[0], b[1], S, -.13, false); pointe(g, a[0], a[1], S, .12, true); foilBow(g, cx, cy - R*1.0, s*1.12);
}
function ribbon(g, pts, w){ // a two-edged satin ribbon along a cubic path
  const [a, b, c, d] = pts, P = t => { const u = 1-t; return [0,1].map(k => u*u*u*a[k] + 3*u*u*t*b[k] + 3*u*t*t*c[k] + t*t*t*d[k]); }, L = [], R = []; for (let i = 0; i <= 28; i++){ const t = i/28, p = P(t), q = P(Math.min(1, t + .01)), o = P(Math.max(0, t - .01)), dx = q[0]-o[0], dy = q[1]-o[1], l = Math.hypot(dx, dy) || 1, ww = w*(.62 + .38*Math.cos(t*7 + a[0])); L.push([p[0] - dy/l*ww/2, p[1] + dx/l*ww/2]); R.push([p[0] + dy/l*ww/2, p[1] - dx/l*ww/2]); }
  const path = () => { g.beginPath(); L.concat(R.reverse()).forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); }; path(); g.save(); g.globalCompositeOperation = 'destination-out'; g.fill(); g.restore(); g.save(); g.globalAlpha *= .34; g.fill(); g.restore(); g.lineWidth = .95; g.stroke();
}
function foilBow(g, x, y, s){
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = g.lineCap = 'round'; const part = (d, a, inner) => { const p = new Path2D(d); g.save(); g.globalCompositeOperation = 'destination-out'; g.fill(p); g.restore(); g.save(); g.globalAlpha *= a; g.fill(p); g.restore(); g.lineWidth = 1.2/s; g.stroke(p); if (inner){ g.lineWidth = .7/s; g.stroke(new Path2D(inner)); } };
  for (const f of [-1, 1]){ g.save(); g.scale(f, 1); part('M2 3C10 14 16 26 27 40L19 38.500L14.500 45C10 30 5 18 -1 6Z', .3, 'M5 8C11 19 14 28 19 38.500'); part('M0 0C12 -20 40 -24 42 -6C42 10 16 10 0 2Z', .34, 'M4 0C14 -9 30 -13 34 -5C33 3 16 5 4 1M30 -14C36 -12 39 -8 39 -4M10 -6L20 -9M10 3L22 4'); g.restore(); }
  part('M-5.500 -5C-3 -8 3 -8 5.500 -5C7.500 -1 7 4 4.500 6.500C2 8 -2 8 -4.500 6.500C-7 4 -7.500 -1 -5.500 -5Z', .5, 'M-2 -5C-3 -1 -3 3 -1.500 6M2 -5C3 -1 3 3 1.500 6'); g.restore();
}

const SHADE = glowSprite([[0,'rgba(40,62,122,.85)'],[.45,'rgba(40,62,122,.42)'],[1,'rgba(40,62,122,0)']]);
/* ---------- the picture inside the card: a teacher and her children, seen from behind, before a lit tree ---------- */
function backFigure(g, x, y, h, o){
  const u = h/100, X = v => x + v*u, Y = v => y - v*u, path = (d, k) => { g.fillStyle = k; g.beginPath(); d(); g.fill(); }, shade = (a, b2, w) => { const k = g.createLinearGradient(X(-w), 0, X(w), 0); k.addColorStop(0, a); k.addColorStop(.5, a); k.addColorStop(1, b2); return k; };
  const line = (pts, w, k) => { g.strokeStyle = k; g.lineWidth = w*u; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(X(pts[0][0]), Y(pts[0][1])); pts.length === 3 ? g.quadraticCurveTo(X(pts[1][0]), Y(pts[1][1]), X(pts[2][0]), Y(pts[2][1])) : g.lineTo(X(pts[1][0]), Y(pts[1][1])); g.stroke(); };
  g.save(); g.translate(x, y + 3*u); g.scale(1, .3); spr(g, SHADE, 0, 0, (o.adult ? 34 : 30)*u, .9); g.restore(); g.save(); g.translate(x, y + 12*u); g.scale(1, .8); spr(g, SHADE, 0, 0, 26*u, .3); g.restore();
  const sk = o.skirt || 22, sb = o.short ? 27 : 20;
  if (o.tip){ line([[-1,30],[-1,3]], 6.4, '#f7e4de'); line([[2,30],[15,24],[3,14]], 6, '#f2d9d2'); path(() => { g.moveTo(X(-5), Y(9)); g.lineTo(X(3), Y(9)); g.lineTo(X(.5), Y(-1)); g.lineTo(X(-2.5), Y(-1)); }, '#e9a9a6'); line([[-4,9],[3,14]], 1, '#e9a9a6'); }
  else { for (const s of [-1,1]){ line([[s*7,28],[s*7.5,7]], o.adult ? 6 : 8.5, o.sock || '#3a3f6e'); path(() => { g.moveTo(X(s*7.5 - 6), Y(13)); g.lineTo(X(s*7.5 + 6), Y(13)); g.quadraticCurveTo(X(s*7.5 + 7.5), Y(-1), X(s*7.5), Y(-1)); g.quadraticCurveTo(X(s*7.5 - 7.5), Y(-1), X(s*7.5 - 6), Y(13)); }, o.boot || '#6b4636'); } }
  (o.arms || []).forEach(q => { line(q, o.adult ? 7.5 : 10, o.dark); line(q.map(p => [p[0] - .8, p[1] + .8]), o.adult ? 5.4 : 7.6, o.coat); const e = q[q.length-1]; g.fillStyle = o.mit || '#f4e6d6'; g.beginPath(); g.arc(X(e[0]), Y(e[1]), (o.adult ? 4 : 5.4)*u, 0, TAU); g.fill(); });
  const hs = o.adult ? 74 : 63; // shoulders
  if (o.tutu){ for (const [yy, w, k] of [[33,29,'#e3afb8'],[36,31,'#efc7cd'],[39,28,'#fbe6e6']]) path(() => { for (let i = 0; i <= 40; i++){ const t = i/40*TAU, q = 1 + .05*Math.sin(t*11); g.lineTo(X(Math.cos(t)*w*q), Y(yy + Math.sin(t)*8.5*q)); } }, k); path(() => { g.moveTo(X(-10), Y(39)); g.quadraticCurveTo(X(-7.5), Y(50), X(-11), Y(hs)); g.quadraticCurveTo(X(0), Y(hs + 3), X(11), Y(hs)); g.quadraticCurveTo(X(7.5), Y(50), X(10), Y(39)); }, shade('#e5a0ac', '#c47c8e', 11)); }
  else { path(() => { g.moveTo(X(-11.5), Y(hs)); g.bezierCurveTo(X(-15), Y(hs - 16), X(-sk*.72), Y(sb + 14), X(-sk), Y(sb)); g.quadraticCurveTo(X(0), Y(sb - 6), X(sk), Y(sb)); g.bezierCurveTo(X(sk*.72), Y(sb + 14), X(15), Y(hs - 16), X(11.5), Y(hs)); g.quadraticCurveTo(X(0), Y(hs + 6), X(-11.5), Y(hs)); }, shade(o.coat, o.dark, sk));
    g.strokeStyle = 'rgba(20,28,70,.22)'; g.lineWidth = 1.1*u; g.beginPath(); g.moveTo(X(0), Y(hs - 20)); g.lineTo(X(0), Y(sb - 3)); if (o.adult){ g.moveTo(X(-9), Y(hs - 28)); g.quadraticCurveTo(X(-10), Y(45), X(-13), Y(sb)); g.moveTo(X(9), Y(hs - 28)); g.quadraticCurveTo(X(10), Y(45), X(13), Y(sb)); } g.stroke(); line([[-12.500,hs-25],[0,hs-28],[12.500,hs-25]], 3.2, o.dark); if (o.trim) line([[-sk + 1.5, sb + .6],[0, sb - 5],[sk - 1.5, sb + .6]], 4, o.trim); }
  if (o.bag){ path(() => { g.roundRect ? g.roundRect(X(-11), Y(hs - 3), 22*u, 25*u, 6*u) : g.rect(X(-11), Y(hs - 3), 22*u, 25*u); }, o.bag); g.fillStyle = 'rgba(20,28,70,.2)'; g.fillRect(X(-11), Y(hs - 15), 22*u, 1.6*u); g.fillStyle = '#fff3d6'; spark4(g, X(0), Y(hs - 20), 4.4*u); }
  const hr = o.adult ? 8.4 : 13.6, hy = hs + (o.adult ? 14 : 14.5); if (o.adult || o.tutu) path(() => { g.rect(X(-3.2), Y(hs + 7), 6.4*u, 7*u); }, '#f0d2c2');
  if (o.scarf){ line([[-9,hs + 2.5],[0,hs - .5],[9,hs + 2.5]], 7.4, o.scarf); line([[4,hs + 1],[8,hs - 9],[6,hs - 21]], 6, o.scarf); line([[4.500,hs - 19],[7.600,hs - 19.500]], 1, 'rgba(120,100,80,.5)'); }
  for (const s of [-1,1]){ g.fillStyle = '#f0c9b8'; g.beginPath(); g.arc(X(s*hr*.97), Y(hy - 1.5), hr*.2*u, 0, TAU); g.fill(); }
  const hk = g.createRadialGradient(X(-hr*.4), Y(hy + hr*.5), 0, X(0), Y(hy), hr*1.2*u); hk.addColorStop(0, o.hairL || '#8a6152'); hk.addColorStop(1, o.hair || '#4b323c'); g.fillStyle = hk; g.beginPath(); g.arc(X(0), Y(hy), hr*u, 0, TAU); g.fill();
  if (o.bun){ g.beginPath(); g.arc(X(0), Y(hy + hr*1.02), hr*.52*u, 0, TAU); g.fill(); g.strokeStyle = o.tie || '#f3e2c8'; g.lineWidth = 1.5*u; g.beginPath(); g.moveTo(X(-hr*.42), Y(hy + hr*.72)); g.quadraticCurveTo(X(0), Y(hy + hr*.55), X(hr*.42), Y(hy + hr*.72)); g.stroke(); }
  if (o.braids) for (const s of [-1,1]){ line([[s*hr*.72, hy - 5],[s*hr*1.05, hy - 14],[s*hr*.95, hy - 23]], 4.6, o.hair || '#4b323c'); g.fillStyle = o.tie || '#e8c06e'; g.beginPath(); g.arc(X(s*hr*.95), Y(hy - 22), 2.2*u, 0, TAU); g.fill(); }
  if (o.hat){ path(() => { g.arc(X(0), Y(hy + 1), hr*1.07*u, Math.PI, 0); g.quadraticCurveTo(X(0), Y(hy - 3), X(-hr*1.07), Y(hy + 1)); }, o.hat); line([[-hr*1.02, hy + .5],[0, hy - 3.2],[hr*1.02, hy + .5]], 4.4, o.brim || '#fbf6ec'); g.fillStyle = o.brim || '#fbf6ec'; g.beginPath(); g.arc(X(0), Y(hy + hr*1.12), 4.6*u, 0, TAU); g.fill(); }
  // the tree's light along the edges
  g.save(); g.globalAlpha = .55; g.strokeStyle = '#ffe3a8'; g.lineWidth = 1.2*u; g.lineCap = 'round'; g.beginPath(); g.arc(X(0), Y(hy + (o.hat ? 1 : 0)), hr*(o.hat ? 1.07 : 1)*u, Math.PI*1.22, Math.PI*1.72); g.stroke(); g.restore();
}
function paintPicture(g, w, h){
  const r = seeded(41), sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0d1b46'); sky.addColorStop(.42, '#24458c'); sky.addColorStop(.7, '#6f8cc6'); sky.addColorStop(1, '#a9bfe6'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) spr(g, r() < .2 ? GLOW.bulb : GLOW.star, r()*w, Math.pow(r(), 1.2)*h*.55, 1 + Math.pow(r(), 4)*7, .45 + r()*.5);
  spr(g, GLOW.mist, w*.2, h*.15, w*.26, 1); g.fillStyle = '#fbf7e8'; g.beginPath(); g.arc(w*.2, h*.15, w*.052, 0, TAU); g.fill(); g.fillStyle = 'rgba(170,184,214,.42)'; [[-.018,-.01,.014],[.02,.008,.011],[-.002,.024,.009]].forEach(([a,b2,z]) => { g.beginPath(); g.arc(w*(.2 + a), h*.15 + b2*w, z*w, 0, TAU); g.fill(); });
  const hill = (y, amp, f, p, a, b2) => { const k = g.createLinearGradient(0, h*(y - amp), 0, h); k.addColorStop(0, a); k.addColorStop(1, b2); g.fillStyle = k; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 3) g.lineTo(x, h*(y + amp*Math.sin(x/w*f + p))); g.lineTo(w, h); g.fill(); };
  hill(.6, .035, 5, .4, '#5877b8', '#7f9bd0'); for (let i = 0; i < 26; i++){ const x = (i + r()*.8)/26*w; if (Math.abs(x/w - .5) < .12) continue; pine(g, x, h*(.655 + r()*.02), h*(.06 + r()*.07), r, {dark:'#2a4580', mid:'#3f60a2', snow:.5, n:5, trunk:'#2a4580'}); }
  hill(.67, .014, 6, 2, '#c3d3ef', '#dbe6f8'); const out = {lights:[], smoke:[], pools:[]};
  house(g, w*.13, h*.735, w*.2, {wall:'#84506a',wall2:'#603e62',side:'#503a62',side2:'#3a2e55',door:'#1f5560'}, out); house(g, w*.875, h*.735, w*.21, {wall:'#5a5597',wall2:'#403f7a',side:'#39407c',side2:'#2b3265',flip:1,plan:2}, out);
  pine(g, w*.27, h*.735, h*.15, r); pine(g, w*.745, h*.73, h*.13, r); g.save(); g.globalCompositeOperation = 'lighter'; out.lights.forEach(([x,y,a,s]) => spr(g, GLOW.warm, x, y, a*1.2, s*.5)); g.restore();
  // the tree, already lit
  const tw = w*.47, th = tw*1.3, tx = w*.5 - tw/2, ty = h*.765 - th*.97; spr(g, GLOW.warm, w*.5, h*.5, w*.5, .7); const [a, ag] = off(tw, th), m = paintTree(ag, tw, th, seeded(9)); ag.globalCompositeOperation = 'lighter'; paintTreeLights([ag, ag], tw, th, m); g.drawImage(a, tx, ty, tw, th); spr(g, GLOW.bulb, w*.5, ty + th*.066, tw*.34, .9); star5(g, w*.5, ty + th*.066, tw*.085, '#d9a94e', '#fff0bf');
  hill(.775, .008, 4, 1, 'rgba(246,250,255,1)', '#c9d9f2'); g.save(); g.translate(w*.5, h*.8); g.scale(1, .24); spr(g, GLOW.warm, 0, 0, w*.52, .75); g.restore();
  // the class
  const B = h*.925, H1 = h*.29; 
  backFigure(g, w*.17, B - h*.012, H1*.56, {coat:'#e0b25a', dark:'#b98636', hat:'#4f7fb4', arms:[[[-10,58],[-19,46],[-17,36]],[[10,58],[21,52],[30,48]]], bag:'#c9535a', short:1});
  backFigure(g, w*.315, B + h*.006, H1*.6, {coat:'#7fae95', dark:'#578a72', hat:'#d8646a', arms:[[[-10,58],[-22,52],[-33,45]],[[10,58],[21,56],[29,60]]], sock:'#f0e6da', short:1});
  backFigure(g, w*.47, B - h*.006, H1, {adult:1, coat:'#5f80c0', dark:'#3f5c9c', skirt:20.5, hair:'#4b323c', bun:1, scarf:'#f6ecd8', trim:'#8fabdc', arms:[[[-10,72],[-19,56],[-23,38]],[[10,72],[19,56],[23,39]]]});
  backFigure(g, w*.625, B + h*.008, H1*.57, {coat:'#c9535a', dark:'#983744', braids:1, hair:'#5a3a34', hairL:'#94685a', arms:[[[-10,58],[-20,57],[-28,64]],[[10,58],[19,46],[17,36]]], bag:'#f2d08c', short:1});
  backFigure(g, w*.815, B - h*.004, H1*.62, {tutu:1, tip:1, coat:'#f4ddd6', dark:'#dbb8b2', mit:'#f7e4de', hair:'#4b323c', bun:1, tie:'#e5a0ac', arms:[[[-10,61],[-27,84],[-6,107]],[[10,61],[27,84],[6,107]]]});
  for (let i = 0; i < 60; i++) spr(g, GLOW.soft, r()*w, r()*h, .8 + Math.pow(r(), 3)*4, .4 + r()*.5);
}
