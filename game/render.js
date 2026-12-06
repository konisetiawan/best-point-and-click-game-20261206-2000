import { drawScene, LAYOUT } from './scene.js';
import { drawMira, drawTofu } from './character.js';
import { HOTSPOTS } from './puzzle.js';

const W = (LAYOUT && (LAYOUT.width || LAYOUT.w)) || 1280;
const H = (LAYOUT && (LAYOUT.height || LAYOUT.h)) || 720;

function roundedPath(ctx, x, y, w, h, radius) {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function panel(ctx, x, y, w, h, radius, fill, stroke) {
  ctx.save();
  roundedPath(ctx, x, y, w, h, radius);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
}

function ellipsize(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let cut = text;
  while (cut.length && ctx.measureText(cut + '…').width > maxWidth) cut = cut.slice(0, -1);
  return cut.replace(/\s+$/, '') + '…';
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const next = line ? line + ' ' + words[i] : words[i];
    if (!line || ctx.measureText(next).width <= maxWidth) {
      line = next;
    } else {
      lines.push(line);
      if (lines.length === maxLines - 1) {
        line = ellipsize(ctx, words.slice(i).join(' '), maxWidth);
        break;
      }
      line = words[i];
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, maxLines);
}

function hotspotList() {
  if (Array.isArray(HOTSPOTS)) return HOTSPOTS;
  return Object.entries(HOTSPOTS || {}).map(([id, spot]) => ({ id, ...spot }));
}

function rectOf(spot) {
  const source = spot.rect || spot.bounds || spot;
  return {
    x: source.x ?? source.left ?? 0,
    y: source.y ?? source.top ?? 0,
    w: source.w ?? source.width ?? 0,
    h: source.h ?? source.height ?? 0,
  };
}

function drawSparkle(ctx, cx, cy, size, alpha) {
  if (size <= 0.4) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = `rgba(255, 238, 172, ${alpha})`;
  ctx.shadowColor = 'rgba(255, 214, 120, 0.9)';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
  ctx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
  ctx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
  ctx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawGlint(ctx, rect, pulse, strength, time) {
  const t = time || 0;
  const alpha = 0.55 + 0.45 * pulse;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 210, 92, ${alpha})`;
  ctx.lineWidth = 3;
  ctx.shadowColor = `rgba(255, 190, 60, ${alpha})`;
  ctx.shadowBlur = 8 + pulse * 10;
  roundedPath(ctx, rect.x - 3, rect.y - 3, rect.w + 6, rect.h + 6, 10);
  ctx.stroke();
  if (strength > 0.6) {
    ctx.fillStyle = `rgba(255, 226, 150, ${0.06 + pulse * 0.07})`;
    ctx.fill();
  }
  const corners = [
    [rect.x - 3, rect.y - 3],
    [rect.x + rect.w + 3, rect.y - 3],
    [rect.x - 3, rect.y + rect.h + 3],
    [rect.x + rect.w + 3, rect.y + rect.h + 3],
  ];
  corners.forEach(([cx, cy], index) => {
    const size = 3.5 + 2.5 * (0.5 + 0.5 * Math.sin(t * 0.009 + index * 1.7));
    const twinkle = 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.012 + index * 2.1));
    drawSparkle(ctx, cx, cy, size, twinkle);
  });
  ctx.restore();
}

function drawLabelPill(ctx, hover) {
  const text = hover.label || hover.id;
  if (!text) return;
  ctx.save();
  ctx.font = '600 13px system-ui, -apple-system, "Segoe UI", sans-serif';
  const w = Math.ceil(ctx.measureText(text).width) + 18;
  const h = 24;
  const hx = Number.isFinite(hover.x) ? hover.x : W / 2;
  const hy = Number.isFinite(hover.y) ? hover.y : H / 2;
  const x = Math.max(8, Math.min(W - w - 8, hx + 14));
  const y = Math.max(8, Math.min(H - h - 8, hy + 14));
  panel(ctx, x, y, w, h, 7, 'rgba(12, 15, 22, 0.94)', 'rgba(255, 210, 110, 0.55)');
  ctx.fillStyle = '#ffe6a6';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 9, y + h / 2 + 1);
  ctx.restore();
}

function drawHotspotGlints(ctx, state, hover) {
  const pulse = 0.5 + 0.5 * Math.sin((state.time || 0) * 0.006);
  const spots = hotspotList();
  const hoveredId = hover && hover.id !== 'floor' ? hover.id : null;
  for (const spot of spots) {
    const rect = rectOf(spot);
    if (rect.w && rect.h) drawGlint(ctx, rect, pulse, 0.26, state.time);
  }
  if (hoveredId) {
    const match = spots.find((spot) => spot.id === hoveredId);
    if (match) drawGlint(ctx, rectOf(match), pulse, 1, state.time);
    if (hover.label) drawLabelPill(ctx, hover);
  }
}

function drawFish(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 12, size / 12);
  ctx.fillStyle = '#c7d4df';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-13, -5); ctx.lineTo(-13, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26313b';
  ctx.beginPath(); ctx.arc(4, -1.2, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawKey(ctx, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 12, size / 12);
  ctx.strokeStyle = '#d8a63c'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-6, 0, 4.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1.5, 0); ctx.lineTo(11, 0);
  ctx.moveTo(6, 0); ctx.lineTo(6, 4.5); ctx.moveTo(10, 0); ctx.lineTo(10, 3); ctx.stroke();
  ctx.restore();
}

function drawItemIcon(ctx, id, x, y, size) {
  if (id === 'fish') drawFish(ctx, x, y, size);
  else if (id === 'key') drawKey(ctx, x, y, size);
  else {
    ctx.save(); ctx.fillStyle = '#d9d2c0';
    ctx.beginPath(); ctx.arc(x, y, size * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function drawDialogue(ctx, state) {
  const dialogue = state.dialogue || {};
  panel(ctx, 40, 600, 1200, 56, 10, 'rgba(9, 12, 18, 0.9)', 'rgba(255, 210, 110, 0.35)');
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.font = '700 14px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = '#f0c25a';
  ctx.fillText(String(dialogue.speaker || '').toUpperCase(), 58, 628);
  ctx.font = '22px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#f8f6ef';
  wrapText(ctx, dialogue.text || '', 990, 2).forEach((line, i) => ctx.fillText(line, 208, i ? 642 : 620));
  ctx.restore();
}

function drawInventory(ctx, state) {
  panel(ctx, 40, 664, 1200, 48, 10, 'rgba(9, 12, 18, 0.9)', 'rgba(255, 210, 110, 0.28)');
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.font = '700 12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = '#e7c266';
  ctx.fillText('INVENTORY', 58, 688);
  const items = Array.isArray(state.inventory) ? state.inventory : [];
  if (!items.length) { ctx.restore(); return; }
  const left = 170, right = 1224, gap = 8;
  const slotW = Math.max(84, Math.min(188, (right - left - gap * (items.length - 1)) / items.length));
  items.forEach((item, index) => {
    const x = left + index * (slotW + gap);
    if (x + slotW > right + 2) return;
    const selected = state.selected === item.id;
    panel(ctx, x, 672, slotW, 32, 8, selected ? 'rgba(76, 56, 18, 0.95)' : 'rgba(255,255,255,0.06)', selected ? '#ffd166' : 'rgba(255,255,255,0.12)');
    if (selected) {
      ctx.save(); ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = 2;
      ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 10;
      roundedPath(ctx, x, 672, slotW, 32, 8); ctx.stroke(); ctx.restore();
    }
    drawItemIcon(ctx, item.id, x + 17, 688, 12);
    ctx.font = '13px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = '#f5f2e8';
    ctx.fillText(item.name || item.id || '', x + 31, 689, slotW - 38);
  });
  ctx.restore();
}

function drawTitle(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 11, 18, 0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f4c95d'; ctx.font = '54px Georgia, "Times New Roman", serif';
  ctx.fillText('Mira and the Brass Cuckoo', W / 2, 250);
  ctx.fillStyle = '#f6f1e8'; ctx.font = '22px Georgia, "Times New Roman", serif';
  ctx.fillText("A tiny clockmaker's tale — click to walk, click things to use them", W / 2, 320);
  ctx.fillStyle = '#f0c04f'; ctx.font = '20px Georgia, "Times New Roman", serif';
  ctx.fillText('Enter / click to begin', W / 2, 380);
  ctx.restore();
}

function drawVictory(ctx) {
  ctx.save();
  const shade = ctx.createLinearGradient(0, 0, 0, H);
  shade.addColorStop(0, 'rgba(74, 42, 12, 0.55)');
  shade.addColorStop(1, 'rgba(24, 12, 4, 0.78)');
  ctx.fillStyle = shade; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffd36a'; ctx.font = '44px Georgia, "Times New Roman", serif';
  ctx.fillText('The clock sings again.', W / 2, 200);
  ctx.fillStyle = '#fff9ee'; ctx.font = '20px Georgia, "Times New Roman", serif';
  const letter = 'My dear Mira — the clock only sings for someone who listens. Keep the attic warm. — Grandfather';
  wrapText(ctx, letter, 760, 4).forEach((line, i) => ctx.fillText(line, W / 2, 280 + i * 26));
  ctx.fillStyle = '#ffd36a'; ctx.font = '18px Georgia, "Times New Roman", serif';
  ctx.fillText('R to play again', W / 2, 440);
  ctx.restore();
}

export function render(ctx, state, hover) {
  ctx.save();
  drawScene(ctx, state, state.time);
  drawMira(ctx, state, state.time);
  if (state.tofu && state.tofu.mode !== 'sleep') drawTofu(ctx, state, state.time);
  if (state.screen === 'title') drawTitle(ctx);
  else if (state.screen === 'victory') drawVictory(ctx);
  else if (state.screen === 'play') drawHotspotGlints(ctx, state, hover);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  ctx.restore();
}
