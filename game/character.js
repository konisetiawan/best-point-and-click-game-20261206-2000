const TAU = Math.PI * 2;

function oval(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
}

function catHead(ctx, x, y, r, open) {
  ctx.fillStyle = '#d97a28'; ctx.beginPath();
  ctx.moveTo(x-r*0.8,y-r*0.4); ctx.lineTo(x-r*0.5,y-r*1.3); ctx.lineTo(x-r*0.05,y-r*0.7);
  ctx.moveTo(x+r*0.8,y-r*0.4); ctx.lineTo(x+r*0.5,y-r*1.3); ctx.lineTo(x+r*0.05,y-r*0.7);
  ctx.fill(); oval(ctx,x,y,r,r*0.92,'#ef9c3e');
  ctx.strokeStyle='#b85c1b'; ctx.lineWidth=Math.max(1.5,r*0.14); ctx.lineCap='round'; ctx.beginPath();
  ctx.moveTo(x-r*0.6,y-r*0.4); ctx.lineTo(x-r*0.2,y-r*0.12);
  ctx.moveTo(x,y-r*0.65); ctx.lineTo(x,y-r*0.18);
  ctx.moveTo(x+r*0.6,y-r*0.4); ctx.lineTo(x+r*0.2,y-r*0.12); ctx.stroke();
  oval(ctx,x,y+r*0.36,r*0.58,r*0.34,'#ffe1b8');
  if (open) {
    oval(ctx,x-r*0.34,y-r*0.04,r*0.11,r*0.14,'#2f2117'); oval(ctx,x+r*0.34,y-r*0.04,r*0.11,r*0.14,'#2f2117');
  } else {
    ctx.strokeStyle='#2f2117'; ctx.lineWidth=Math.max(1.2,r*0.08); ctx.beginPath();
    ctx.moveTo(x-r*0.48,y-r*0.04); ctx.quadraticCurveTo(x-r*0.34,y+r*0.09,x-r*0.2,y-r*0.04);
    ctx.moveTo(x+r*0.2,y-r*0.04); ctx.quadraticCurveTo(x+r*0.34,y+r*0.09,x+r*0.48,y-r*0.04); ctx.stroke();
  }
  oval(ctx,x,y+r*0.33,1.8,1.4,'#c75c62');
  ctx.strokeStyle='rgba(70,45,30,0.6)'; ctx.lineWidth=1; ctx.beginPath();
  ctx.moveTo(x-r*0.4,y+r*0.45); ctx.lineTo(x-r*0.9,y+r*0.36);
  ctx.moveTo(x+r*0.4,y+r*0.45); ctx.lineTo(x+r*0.9,y+r*0.36); ctx.stroke();
}

function drawFish(ctx, x, y, size, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 8) * 0.1); ctx.scale(size, size);
  oval(ctx, 0, 0, 9, 5, '#8fd0d8');
  ctx.fillStyle = '#55a8b7'; ctx.beginPath(); ctx.moveTo(7, 0); ctx.lineTo(15, -5); ctx.lineTo(15, 5); ctx.closePath(); ctx.fill();
  oval(ctx, -3, -1, 1.4, 1.4, '#17333b');
  ctx.restore();
}

function sittingCat(ctx, t, eating) {
  ctx.strokeStyle='#d97a28'; ctx.lineWidth=10; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(-16,-10,25,0.15*Math.PI,1.55*Math.PI); ctx.stroke();
  oval(ctx,-15,-6,12,6,'#ef9c3e'); oval(ctx,13,-6,12,6,'#ef9c3e');
  oval(ctx,0,-30,24,29,'#ef9c3e'); oval(ctx,2,-25,12,19,'#ffe0b4');
  ctx.strokeStyle='#b85c1b'; ctx.lineWidth=3; ctx.beginPath();
  ctx.moveTo(-22,-38); ctx.lineTo(-9,-34); ctx.moveTo(-24,-28); ctx.lineTo(-11,-25);
  ctx.moveTo(22,-38); ctx.lineTo(9,-34); ctx.moveTo(24,-28); ctx.lineTo(11,-25); ctx.stroke();
  catHead(ctx, 0, -63, 17, true);
  ctx.strokeStyle='#ef9c3e'; ctx.lineWidth=7; ctx.beginPath();
  if (eating) {
    ctx.moveTo(-13,-36); ctx.lineTo(-10,-52); ctx.moveTo(13,-36); ctx.lineTo(12,-52); ctx.stroke();
    oval(ctx,-10,-53,5,5,'#ffe0b4'); oval(ctx,12,-53,5,5,'#ffe0b4'); drawFish(ctx,2,-54,0.85,t);
  } else {
    ctx.moveTo(-13,-30); ctx.lineTo(-12,-10); ctx.moveTo(13,-30); ctx.lineTo(12,-10); ctx.stroke();
    oval(ctx,-12,-8,6,4,'#ffe0b4'); oval(ctx,12,-8,6,4,'#ffe0b4');
  }
}

function sleepingCat(ctx, t) {
  const breathe = Math.sin(t * 1.7);
  ctx.save(); ctx.translate(0, -18); ctx.scale(1 + breathe * 0.05, 1 + breathe * 0.07);
  oval(ctx, 0, 0, 44, 18, '#ef9c3e'); oval(ctx, 2, 7, 30, 8, '#ffe0b4');
  ctx.strokeStyle='#b85c1b'; ctx.lineWidth=4; ctx.lineCap='round'; ctx.beginPath();
  ctx.moveTo(-30,-9); ctx.lineTo(-15,-3); ctx.moveTo(-33,0); ctx.lineTo(-17,5); ctx.moveTo(8,-12); ctx.lineTo(18,-5); ctx.stroke();
  ctx.strokeStyle='#d97a28'; ctx.lineWidth=9; ctx.beginPath(); ctx.arc(2,2,32,0.2*Math.PI,1.25*Math.PI); ctx.stroke();
  catHead(ctx, 24, -7, 15, false);
  ctx.fillStyle='#6f7c75'; ctx.font='bold 11px sans-serif'; ctx.fillText('z',26,-35); ctx.fillText('z',32,-43);
  ctx.restore();
}

function leapingCat(ctx) {
  ctx.save(); ctx.rotate(-0.08);
  ctx.strokeStyle='#d97a28'; ctx.lineWidth=9; ctx.lineCap='round'; ctx.beginPath();
  ctx.moveTo(-28,-30); ctx.quadraticCurveTo(-46,-43,-52,-18); ctx.stroke();
  oval(ctx,0,-27,38,15,'#ef9c3e'); oval(ctx,4,-21,27,7,'#ffe0b4');
  ctx.strokeStyle='#b85c1b'; ctx.lineWidth=3; ctx.beginPath();
  ctx.moveTo(-18,-37); ctx.lineTo(-6,-32); ctx.moveTo(-8,-39); ctx.lineTo(4,-34); ctx.stroke();
  ctx.strokeStyle='#ef9c3e'; ctx.lineWidth=8; ctx.beginPath();
  ctx.moveTo(-25,-22); ctx.lineTo(-45,-12); ctx.moveTo(-22,-18); ctx.lineTo(-42,-4);
  ctx.moveTo(24,-26); ctx.lineTo(45,-18); ctx.moveTo(22,-22); ctx.lineTo(43,-10); ctx.stroke();
  oval(ctx,-47,-12,6,4,'#ffe0b4'); oval(ctx,-44,-3,6,4,'#ffe0b4'); oval(ctx,48,-18,6,4,'#ffe0b4'); oval(ctx,46,-9,6,4,'#ffe0b4');
  catHead(ctx, 35, -38, 14, true); ctx.restore();
}

export function updateMira(state, dt) {
  const m = state.mira; if (!m) return;
  const dx = m.tx - m.x, dy = m.ty - m.y, dist = Math.hypot(dx, dy);
  if (dist <= 4) { m.x = m.tx; m.y = m.ty; m.walking = false; return; }
  if (Math.abs(dx) > 0.5) m.facing = dx < 0 ? -1 : 1;
  const travel = Math.min(170 * dt, dist);
  m.x += dx / dist * travel; m.y += dy / dist * travel;
  m.walking = true; m.step = (m.step || 0) + dt * 9;
}

export function drawMira(ctx, state, t) {
  const m = state.mira; if (!m) return;
  const time = t || 0;
  const swing = m.walking ? (Math.sin(m.step || 0) >= 0 ? 4 : -4) : 0;
  const bob = m.walking ? 0 : Math.sin(time * 2.2) * 1.2;
  ctx.save(); ctx.translate(m.x, m.y);
  oval(ctx, 0, 2, 17, 4, 'rgba(20,35,30,0.16)');
  ctx.translate(0, bob); ctx.scale(m.facing || 1, 1);
  ctx.fillStyle = '#e03131'; ctx.beginPath();
  ctx.moveTo(-3,-69); ctx.bezierCurveTo(-20,-72,-31,-64,-35,-50+Math.sin(time*4)*3);
  ctx.bezierCurveTo(-27,-55,-20,-58,-8,-61); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e6ad84'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(-5,-28); ctx.lineTo(-5+swing,-4); ctx.moveTo(5,-28); ctx.lineTo(5-swing,-4); ctx.stroke();
  oval(ctx,-5+swing,-3,5,3,'#5b3a2a'); oval(ctx,5-swing,-3,5,3,'#5b3a2a');
  ctx.fillStyle = '#0d5f63'; ctx.beginPath();
  ctx.moveTo(-9,-64); ctx.lineTo(9,-64); ctx.lineTo(16,-27); ctx.quadraticCurveTo(0,-22,-16,-27); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#083f44'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(-16,-27); ctx.quadraticCurveTo(0,-22,16,-27); ctx.stroke();
  ctx.strokeStyle = '#e6ad84'; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(-8,-58); ctx.lineTo(-14-swing*0.4,-38); ctx.moveTo(8,-58); ctx.lineTo(14+swing*0.4,-38); ctx.stroke();
  oval(ctx,-14-swing*0.4,-37,3,3,'#e6ad84'); oval(ctx,14+swing*0.4,-37,3,3,'#e6ad84');
  oval(ctx,0,-70,4,5,'#e6ad84'); oval(ctx,0,-78,11,11,'#5a3521'); oval(ctx,0.5,-76,8.2,8.7,'#f2c49b');
  ctx.fillStyle = '#5a3521'; ctx.beginPath(); ctx.arc(0,-77,9.8,Math.PI,TAU); ctx.fill();
  oval(ctx,-1,-87,4.5,4,'#5a3521');
  oval(ctx,-3,-77,1.3,1.6,'#3a2419'); oval(ctx,3,-77,1.3,1.6,'#3a2419');
  ctx.strokeStyle = '#9c5b3f'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0,-73,2.4,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
  oval(ctx,0,-67,7.5,4.5,'#e03131'); oval(ctx,6,-65,3,3,'#e03131');
  ctx.restore();
}

export function updateTofu(state, dt) {
  const c = state.tofu; if (!c) return;
  const now = typeof state.time === 'number' ? state.time : (c._clock = (c._clock || 0) + dt);
  if (c._mode !== c.mode) { c._mode = c.mode; c._modeAt = now; }
  const age = now - c._modeAt;
  if ((c.mode === 'eat' && age >= 2.5) || (c.mode === 'leap' && age >= 0.8)) {
    c.mode = 'awake'; c._mode = 'awake'; c._modeAt = now;
  }
}

export function drawTofu(ctx, state, t) {
  const cat = state.tofu; if (!cat) return;
  const time = t || 0;
  ctx.save(); ctx.translate(cat.x, cat.y);
  oval(ctx, 0, 0, 46, 8, 'rgba(30,45,38,0.18)');
  if (cat.mode === 'sleep') sleepingCat(ctx, time);
  else if (cat.mode === 'leap') leapingCat(ctx);
  else sittingCat(ctx, time, cat.mode === 'eat');
  ctx.restore();
}
