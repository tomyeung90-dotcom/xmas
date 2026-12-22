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
