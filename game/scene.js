const W = 1280, H = 720;

export const LAYOUT = {
  window: { x: 820, y: 60, w: 360, h: 220 },
  clock: { x: 120, y: 90, w: 160, h: 190 },
  workbench: { x: 60, y: 380, w: 270, h: 140 },
  drawer: { x: 90, y: 430, w: 170, h: 70 },
  trunk: { x: 980, y: 470, w: 200, h: 110 },
  cat: { x: 620, y: 500, w: 100, h: 60 },
  rug: { x: 480, y: 480, w: 340, h: 120 },
  floorY: 430,
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function plankWall(ctx) {
  ctx.fillStyle = '#4a2e1d'; ctx.fillRect(0, 0, W, LAYOUT.floorY);
  for (let i = 0; i < 10; i++) {
    const y = i * 46;
    ctx.fillStyle = i % 2 ? '#553521' : '#4d2f1d'; ctx.fillRect(0, y, W, 44);
    ctx.fillStyle = 'rgba(25,12,5,.35)'; ctx.fillRect(0, y + 43, W, 3); ctx.fillRect((i * 173) % W, y, 3, 43);
  }
}
function woodenFloor(ctx) {
  const y0 = LAYOUT.floorY;
  ctx.fillStyle = '#3a2113'; ctx.fillRect(0, y0, W, H - y0);
  for (let i = 0; i < 7; i++) {
    const y = y0 + i * 42;
    ctx.fillStyle = i % 2 ? '#4a2a18' : '#422516'; ctx.fillRect(0, y, W, 40);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, y + 39, W, 3);
  }
  ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const x = i * 170 + ((i * 37) % 80);
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + 40, H); ctx.stroke();
  }
}
function duskWindow(ctx, win) {
  const { x, y, w, h } = win;
  ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, x - 18, y - 14, w + 36, h + 42, 8); ctx.fill();
  ctx.fillStyle = '#2b1a10'; rr(ctx, x - 12, y - 12, w + 24, h + 34, 6); ctx.fill();
  ctx.fillStyle = '#6a4428'; rr(ctx, x - 6, y - 6, w + 12, h + 22, 4); ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 3); ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#241a46'); sky.addColorStop(.42, '#66355f'); sky.addColorStop(.72, '#c15c58'); sky.addColorStop(1, '#f2a15a');
  ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,246,210,.9)';
  [[.12,.16],[.24,.08],[.36,.22],[.52,.12],[.67,.2],[.82,.1],[.9,.24]].forEach(([px, py]) => {
    ctx.beginPath(); ctx.arc(x + w * px, y + h * py, 1.5, 0, Math.PI * 2); ctx.fill();
  });
  const mx = x + w * .82, my = y + h * .2;
  ctx.fillStyle = '#f8ecc8'; ctx.beginPath(); ctx.arc(mx, my, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5c315f'; ctx.beginPath(); ctx.arc(mx + 6, my - 3, 12, 0, Math.PI * 2); ctx.fill();
  const sx = x + w * .58, sy = y + h * .7;
  const glow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 95);
  glow.addColorStop(0, 'rgba(255,226,150,.9)'); glow.addColorStop(.45, 'rgba(255,170,95,.35)'); glow.addColorStop(1, 'rgba(255,140,80,0)');
  ctx.fillStyle = glow; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#ffd27d'; ctx.beginPath(); ctx.arc(sx, sy, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#263041'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + h * .82);
  ctx.quadraticCurveTo(x + w * .18, y + h * .68, x + w * .34, y + h * .8);
  ctx.quadraticCurveTo(x + w * .52, y + h * .66, x + w * .7, y + h * .8);
  ctx.quadraticCurveTo(x + w * .86, y + h * .72, x + w, y + h * .8); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1b2330'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + h * .92);
  ctx.quadraticCurveTo(x + w * .3, y + h * .76, x + w * .52, y + h * .9);
  ctx.quadraticCurveTo(x + w * .78, y + h * .78, x + w, y + h * .9); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2416'; ctx.fillRect(x + w / 2 - 3, y, 6, h); ctx.fillRect(x, y + h * .52 - 3, w, 6);
  ctx.restore();
  ctx.fillStyle = '#7d5330'; rr(ctx, x - 16, y + h + 10, w + 32, 16, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,160,.15)'; ctx.fillRect(x, y, w, 3);
}
function hangingLamp(ctx) {
  const lx = W / 2, ly = 78;
  const glow = ctx.createRadialGradient(lx, ly, 8, lx, ly, 190);
  glow.addColorStop(0, 'rgba(255,205,120,.45)'); glow.addColorStop(.35, 'rgba(255,180,90,.18)'); glow.addColorStop(1, 'rgba(255,160,70,0)');
  ctx.fillStyle = glow; ctx.fillRect(lx - 200, 0, 400, 300);
  ctx.strokeStyle = '#20130b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly - 30); ctx.stroke();
  ctx.fillStyle = '#2d1a0e'; ctx.beginPath(); ctx.moveTo(lx - 46, ly + 18); ctx.lineTo(lx - 22, ly - 30); ctx.lineTo(lx + 22, ly - 30); ctx.lineTo(lx + 46, ly + 18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd88a'; rr(ctx, lx - 14, ly + 12, 28, 14, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,232,170,.7)'; ctx.beginPath(); ctx.arc(lx, ly + 20, 7, 0, Math.PI * 2); ctx.fill();
}
function shelfClocks(ctx) {
  const sx = 302, sy = 322, sw = 194;
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(sx + 5, sy + 8, sw, 12);
  ctx.fillStyle = '#6d4527'; ctx.fillRect(sx, sy, sw, 10);
  ctx.fillStyle = '#3b2313'; ctx.fillRect(sx + 12, sy + 10, 8, 18); ctx.fillRect(sx + sw - 20, sy + 10, 8, 18);
  const clocks = [{ x: sx + 20, y: sy - 42, w: 42, h: 42, c: '#c8963e', round: true }, { x: sx + 78, y: sy - 54, w: 38, h: 54, c: '#9a5b35', round: false }, { x: sx + 134, y: sy - 46, w: 46, h: 46, c: '#b47a3c', round: true }];
  clocks.forEach((c, i) => {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, c.x + 3, c.y + 4, c.w, c.h, 4); ctx.fill();
    ctx.fillStyle = c.c; rr(ctx, c.x, c.y, c.w, c.h, c.round ? c.w / 2 : 4); ctx.fill();
    ctx.fillStyle = '#f3e3bd';
    if (c.round) { ctx.beginPath(); ctx.arc(c.x + c.w / 2, c.y + c.h / 2, c.w * .34, 0, Math.PI * 2); ctx.fill(); }
    else ctx.fillRect(c.x + 6, c.y + 8, c.w - 12, c.h - 16);
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(c.x + c.w / 2, c.y + c.h / 2); ctx.lineTo(c.x + c.w / 2 + (i - 1) * 6, c.y + c.h / 2 - 10); ctx.stroke();
  });
}
function ovalRug(ctx, r) {
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1, r.h / r.w);
  const rad = r.w / 2;
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.arc(6, 10, rad, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7b2f35'; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b25a45'; ctx.beginPath(); ctx.arc(0, 0, rad * .84, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d59a63'; ctx.beginPath(); ctx.arc(0, 0, rad * .62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6c2a33'; ctx.beginPath(); ctx.arc(0, 0, rad * .48, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8c08a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, rad * .72, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate(i * Math.PI / 4);
    ctx.fillStyle = i % 2 ? '#f0d199' : '#8d3a3f';
    ctx.beginPath(); ctx.moveTo(0, -rad * .56); ctx.lineTo(12, 0); ctx.lineTo(0, rad * .56); ctx.lineTo(-12, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function workbench(ctx, b, d, state) {
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(b.x + 12, b.y + b.h - 6, b.w - 10, 16);
  ctx.fillStyle = '#4b2a17'; ctx.fillRect(b.x + 8, b.y + 30, 22, b.h - 30); ctx.fillRect(b.x + b.w - 30, b.y + 30, 22, b.h - 30);
  ctx.fillStyle = '#6a3d21'; ctx.fillRect(b.x, b.y, b.w, 34);
  ctx.fillStyle = '#85532e'; ctx.fillRect(b.x, b.y, b.w, 10);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(b.x, b.y + 30, b.w, 5);
  ctx.strokeStyle = '#2a170c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(b.x + 36, b.y - 6); ctx.lineTo(b.x + 58, b.y - 34); ctx.stroke();
  ctx.fillStyle = '#9aa0a5'; rr(ctx, b.x + 50, b.y - 46, 28, 14, 3); ctx.fill();
  ctx.fillStyle = '#c9a44a'; ctx.fillRect(b.x + 124, b.y - 28, 8, 28);
  ctx.fillStyle = '#8f969c'; ctx.fillRect(b.x + 120, b.y - 38, 16, 10);
  ctx.strokeStyle = '#8f969c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(b.x + 180, b.y - 4); ctx.lineTo(b.x + 214, b.y - 28); ctx.stroke();
  ctx.fillStyle = '#c9a44a'; ctx.beginPath(); ctx.arc(b.x + 182, b.y - 6, 7, 0, Math.PI * 2); ctx.fill();
  if (state.hasKey) {
    ctx.fillStyle = '#1a0f08'; ctx.fillRect(d.x, d.y, d.w, 38);
    ctx.fillStyle = '#5d351c'; rr(ctx, d.x + 64, d.y + 12, d.w, d.h - 18, 4); ctx.fill();
    ctx.fillStyle = '#7d4a27'; ctx.fillRect(d.x + 72, d.y + 20, d.w - 16, 10);
    ctx.fillStyle = '#c9a44a'; ctx.beginPath(); ctx.arc(d.x + d.w + 40, d.y + 38, 6, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#5d351c'; rr(ctx, d.x, d.y, d.w, d.h, 4); ctx.fill();
    ctx.fillStyle = '#784626'; rr(ctx, d.x + 8, d.y + 8, d.w - 16, d.h - 16, 3); ctx.fill();
    ctx.fillStyle = '#c9a44a'; ctx.beginPath(); ctx.arc(d.x + d.w / 2, d.y + d.h / 2, 7, 0, Math.PI * 2); ctx.fill();
  }
}
function cuckooClock(ctx, c, state, t) {
  const cx = c.x + c.w / 2;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, c.x + 8, c.y + 10, c.w - 4, c.h, 12); ctx.fill();
  const brass = ctx.createLinearGradient(c.x, c.y, c.x + c.w, c.y + c.h);
  brass.addColorStop(0, '#8a5a1f'); brass.addColorStop(.4, '#e0b85a'); brass.addColorStop(.65, '#b88432'); brass.addColorStop(1, '#6f4618');
  ctx.fillStyle = '#3a2414'; rr(ctx, c.x + 14, c.y + 34, c.w - 28, c.h - 34, 10); ctx.fill();
  ctx.fillStyle = brass; rr(ctx, c.x + 8, c.y + 28, c.w - 16, c.h - 28, 12); ctx.fill();
  ctx.fillStyle = '#5a3518'; ctx.beginPath(); ctx.moveTo(c.x + 2, c.y + 38); ctx.lineTo(cx, c.y - 6); ctx.lineTo(c.x + c.w - 2, c.y + 38); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c89a42'; ctx.beginPath(); ctx.moveTo(c.x + 14, c.y + 32); ctx.lineTo(cx, c.y + 2); ctx.lineTo(c.x + c.w - 14, c.y + 32); ctx.closePath(); ctx.fill();
  const dx = cx - 24, dy = c.y + 44, dw = 48, dh = 36;
  if (state.cuckooOut) {
    ctx.fillStyle = '#1a0f08'; rr(ctx, dx, dy, dw, dh, 4); ctx.fill();
    ctx.fillStyle = '#7a4a1d'; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx - 16, dy + 8); ctx.lineTo(dx - 16, dy + dh); ctx.lineTo(dx, dy + dh); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(dx + dw, dy); ctx.lineTo(dx + dw + 16, dy + 8); ctx.lineTo(dx + dw + 16, dy + dh); ctx.lineTo(dx + dw, dy + dh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9b24a'; ctx.beginPath(); ctx.ellipse(cx + 2, dy + 20, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 13, dy + 14, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a4a12'; ctx.beginPath(); ctx.moveTo(cx + 19, dy + 14); ctx.lineTo(cx + 31, dy + 17); ctx.lineTo(cx + 19, dy + 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.arc(cx + 15, dy + 12, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ad852d'; ctx.beginPath(); ctx.ellipse(cx - 2, dy + 21, 8, 5, -.4, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#8f6324'; rr(ctx, dx, dy, dw, dh, 4); ctx.fill();
    ctx.strokeStyle = '#5d3b12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, dy); ctx.lineTo(cx, dy + dh); ctx.stroke();
    ctx.fillStyle = '#d4aa4a'; ctx.beginPath(); ctx.arc(cx, dy + dh / 2, 3, 0, Math.PI * 2); ctx.fill();
  }
  const fx = cx, fy = c.y + 136, fr = 48;
  ctx.fillStyle = '#5c3a16'; ctx.beginPath(); ctx.arc(fx, fy + 3, fr + 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f3e0af'; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a5a1f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(fx, fy, fr - 2, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 16, fy - 12); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 8, fy - 27); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6; ctx.fillStyle = '#5b3a18';
    ctx.beginPath(); ctx.arc(fx + Math.cos(a) * (fr - 12), fy + Math.sin(a) * (fr - 12), 1.6, 0, Math.PI * 2); ctx.fill();
  }
  const swing = state.clockWound ? Math.sin(t * 2) * 8 : 0;
  ctx.strokeStyle = '#a97b2c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, c.y + 190); ctx.lineTo(cx + swing, c.y + 230); ctx.stroke();
  ctx.fillStyle = '#d9b24a'; ctx.beginPath(); ctx.arc(cx + swing, c.y + 234, 12, 0, Math.PI * 2); ctx.fill();
  if (state.clockWound && !state.mothGone) {
    const mx = state.cuckooOut ? cx + 31 : cx, my = state.cuckooOut ? dy + 17 : dy + 18;
    ctx.fillStyle = 'rgba(220,220,220,.9)';
    ctx.beginPath(); ctx.ellipse(mx, my, 5, 2.5, -.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(mx, my, 5, 2.5, .5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#777'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx - 2, my - 5); ctx.stroke();
  }
}
function sleepingCat(ctx, c) {
  const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(cx, cy + 18, 48, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d18a4a'; ctx.beginPath(); ctx.ellipse(cx, cy + 4, 42, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e6a75e'; ctx.beginPath(); ctx.arc(cx - 26, cy - 8, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c47a3e'; ctx.beginPath(); ctx.moveTo(cx - 40, cy - 18); ctx.lineTo(cx - 34, cy - 38); ctx.lineTo(cx - 22, cy - 24); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - 18, cy - 24); ctx.lineTo(cx - 10, cy - 40); ctx.lineTo(cx - 4, cy - 18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a4f28'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 32, cy + 8); ctx.quadraticCurveTo(cx + 58, cy + 18, cx + 46, cy - 2); ctx.stroke();
  ctx.strokeStyle = '#6b3b1d'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 32, cy - 2); ctx.lineTo(cx - 22, cy - 2); ctx.moveTo(cx - 32, cy + 4); ctx.lineTo(cx - 22, cy + 4); ctx.stroke();
  ctx.fillStyle = '#8a4f28'; ctx.beginPath(); ctx.arc(cx - 27, cy + 9, 2, 0, Math.PI * 2); ctx.fill();
}
function brassTrunk(ctx, b, state) {
  const { x, y, w, h } = b;
  ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(x + w / 2 + 8, y + h - 2, w * .52, 14, 0, 0, Math.PI * 2); ctx.fill();
  if (state.trunkOpen) {
    ctx.fillStyle = '#2a170c'; ctx.beginPath(); ctx.moveTo(x + 16, y - 54); ctx.lineTo(x + w - 16, y - 54); ctx.lineTo(x + w - 4, y + 12); ctx.lineTo(x + 4, y + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a4a22'; ctx.beginPath(); ctx.moveTo(x + 26, y - 46); ctx.lineTo(x + w - 26, y - 46); ctx.lineTo(x + w - 14, y + 6); ctx.lineTo(x + 14, y + 6); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#6b3d1d'; rr(ctx, x, y + 18, w, h - 18, 8); ctx.fill();
  ctx.fillStyle = '#8d5528'; rr(ctx, x + 4, y + 22, w - 8, h - 26, 6); ctx.fill();
  if (state.trunkOpen) {
    ctx.fillStyle = '#1d1108'; rr(ctx, x + 14, y + 22, w - 28, 48, 6); ctx.fill();
    const glow = ctx.createRadialGradient(x + w / 2, y + 46, 4, x + w / 2, y + 46, 92);
    glow.addColorStop(0, 'rgba(255,238,160,.95)'); glow.addColorStop(.45, 'rgba(255,200,90,.5)'); glow.addColorStop(1, 'rgba(255,180,70,0)');
    ctx.fillStyle = glow; ctx.fillRect(x + 8, y + 6, w - 16, 110);
    ctx.save(); ctx.translate(x + w / 2, y + 46); ctx.rotate(-.08);
    ctx.fillStyle = '#fff9ea'; ctx.fillRect(-32, -22, 64, 44);
    ctx.strokeStyle = '#d8c9a8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-32, -22); ctx.lineTo(0, 2); ctx.lineTo(32, -22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-32, 22); ctx.lineTo(-4, 2); ctx.moveTo(32, 22); ctx.lineTo(4, 2); ctx.stroke();
    ctx.fillStyle = '#c9a44a'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#b88734'; rr(ctx, x + 8, y + 64, w - 16, 10, 4); ctx.fill();
  } else {
    ctx.fillStyle = '#7a4822'; rr(ctx, x - 4, y, w + 8, 38, 9); ctx.fill();
    ctx.fillStyle = '#a06a32'; rr(ctx, x + 2, y + 4, w - 4, 10, 5); ctx.fill();
  }
  const bandTop = y + (state.trunkOpen ? 70 : 18);
  ctx.fillStyle = '#c39a3e';
  ctx.fillRect(x + 34, bandTop, 12, y + h - bandTop); ctx.fillRect(x + w - 46, bandTop, 12, y + h - bandTop); ctx.fillRect(x, y + h - 28, w, 10);
  if (!state.trunkOpen) ctx.fillRect(x - 4, y + 8, w + 8, 9);
  ctx.fillStyle = '#e0bd63'; rr(ctx, x + w / 2 - 16, y + 74, 32, 26, 4); ctx.fill();
  ctx.fillStyle = '#6b4a12'; ctx.fillRect(x + w / 2 - 5, y + 82, 10, 12);
}
function dustMotes(ctx, t) {
  const time = Number.isFinite(t) ? t : 0;
  for (let i = 0; i < 12; i++) {
    const x = 80 + ((i * 211 + time * (5 + i % 4) + Math.sin(time * .3 + i) * 24) % 1120 + 1120) % 1120;
    const y = 60 + ((i * 137 - time * (2 + i % 3) + Math.sin(time * .2 + i * 2) * 18) % 560 + 560) % 560;
    const a = .18 + .3 * (.5 + .5 * Math.sin(time * .7 + i * 1.7));
    ctx.fillStyle = `rgba(255,235,190,${a.toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 1 + (i % 3) * .55, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawScene(ctx, state = {}, t = 0) {
  const s = state || {};
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  plankWall(ctx);
  woodenFloor(ctx);
  duskWindow(ctx, LAYOUT.window);
  hangingLamp(ctx);
  shelfClocks(ctx);
  ovalRug(ctx, LAYOUT.rug);
  sleepingCat(ctx, LAYOUT.cat);
  workbench(ctx, LAYOUT.workbench, LAYOUT.drawer, s);
  cuckooClock(ctx, LAYOUT.clock, s, t);
  brassTrunk(ctx, LAYOUT.trunk, s);
  dustMotes(ctx, t);
  ctx.restore();
}
