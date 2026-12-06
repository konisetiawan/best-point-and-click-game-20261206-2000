import { updateMira, updateTofu } from './character.js';
import { HOTSPOTS, examine, useItemOn } from './puzzle.js';
import { render } from './render.js';
import { playSound } from './sound.js';

const WIDTH = 1280, HEIGHT = 720;
const FLOOR_TOP = 440, FLOOR_BOTTOM = 590;
const SLOT_X = 250, SLOT_Y = 664, SLOT_W = 180, SLOT_H = 48;
const FISH = { id: 'fish', name: 'Dried Fish' };
const KEY = { id: 'key', name: 'Brass Key' };

const canvas = document.getElementById('game');
canvas.width = WIDTH;
canvas.height = HEIGHT;
const ctx = canvas.getContext('2d');

let state = createState();
let hover = null;
let tickClock = 0;
let lastFrame = performance.now();

const hotspotList = Array.isArray(HOTSPOTS)
  ? HOTSPOTS
  : Object.entries(HOTSPOTS).map(([id, data]) => ({ id, ...data }));

function createState() {
  return {
    screen: 'title', time: 0,
    mira: { x: 640, y: 520, tx: 640, ty: 520, walking: false, facing: 1, step: 0 },
    tofu: { mode: 'sleep', fed: false, x: 670, y: 530, fedAt: 0, leapAt: 0 },
    hasKey: false, clockWound: false, cuckooOut: false, mothGone: false,
    sung: false, trunkOpen: false,
    inventory: [{ id: 'fish', name: 'Dried Fish' }],
    selected: null,
    dialogue: { speaker: 'NARRATOR', text: 'The attic smells of brass polish and rain. The cuckoo clock has not sung in years.' },
    pending: null
  };
}

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

function rectOf(hotspot) {
  const rect = hotspot.rect || hotspot;
  if (Array.isArray(rect)) return { x: rect[0], y: rect[1], w: rect[2], h: rect[3] };
  const x = rect.x ?? rect.left ?? 0;
  const y = rect.y ?? rect.top ?? 0;
  return {
    x, y,
    w: rect.w ?? rect.width ?? ((rect.right ?? x) - x),
    h: rect.h ?? rect.height ?? ((rect.bottom ?? y) - y)
  };
}

function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function hotspotAt(x, y) {
  return hotspotList.find((hotspot) => pointInRect(x, y, rectOf(hotspot))) || null;
}

function slotAt(x, y) {
  if (x < SLOT_X || y < SLOT_Y || y > SLOT_Y + SLOT_H) return null;
  const index = Math.floor((x - SLOT_X) / SLOT_W);
  if (index < 0 || index >= state.inventory.length) return null;
  return { index, item: state.inventory[index] };
}

function hoverAt(x, y) {
  const hotspot = hotspotAt(x, y);
  if (hotspot) {
    return { type: 'hotspot', kind: 'hotspot', id: hotspot.id, hotspot, item: null,
      index: -1, rect: rectOf(hotspot), cursor: hotspot.cursor || 'pointer', x, y };
  }
  const slot = slotAt(x, y);
  if (slot) {
    return { type: 'inventory', kind: 'inventory', id: slot.item.id, hotspot: null, item: slot.item,
      index: slot.index, rect: { x: SLOT_X + slot.index * SLOT_W, y: SLOT_Y, w: SLOT_W, h: SLOT_H },
      cursor: 'pointer', x, y };
  }
  return { type: 'floor', kind: 'floor', id: null, hotspot: null, item: null,
    index: -1, rect: null, cursor: 'pointer', x, y };
}

function pointFromEvent(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (canvas.width / box.width),
    y: (event.clientY - box.top) * (canvas.height / box.height)
  };
}

function startPlay() {
  state.screen = 'play';
  tickClock = 0;
}

function selectSlot(index) {
  const item = state.inventory[index];
  if (item) state.selected = item;
}

function toggleSelection(item) {
  state.selected = state.selected && state.selected.id === item.id ? null : item;
}

function placeMira(x, y, facing) {
  state.mira = { x, y, tx: x, ty: y, walking: false, facing, step: 0 };
}

canvas.addEventListener('mousemove', (event) => {
  const point = pointFromEvent(event);
  hover = hoverAt(point.x, point.y);
  canvas.style.cursor = hover.cursor;
});

canvas.addEventListener('click', (event) => {
  const point = pointFromEvent(event);
  if (state.screen === 'title') {
    playSound('click');
    startPlay();
    return;
  }
  if (state.screen !== 'play') return;
  const slot = slotAt(point.x, point.y);
  if (slot) {
    toggleSelection(slot.item);
    playSound('click');
    return;
  }
  const hotspot = hotspotAt(point.x, point.y);
  if (hotspot) {
    const rect = rectOf(hotspot);
    state.mira.tx = rect.x + rect.w / 2;
    state.mira.ty = clamp(rect.y + rect.h + 40, FLOOR_TOP, FLOOR_BOTTOM);
    state.mira.walking = true;
    state.pending = { hotspotId: hotspot.id };
    return;
  }
  state.mira.tx = clamp(point.x, 40, 1240);
  state.mira.ty = clamp(point.y, FLOOR_TOP, FLOOR_BOTTOM);
  state.mira.walking = true;
  state.pending = null;
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && state.screen === 'title') {
    startPlay();
    event.preventDefault();
    return;
  }
  if (event.key === '1' || event.key === '2') {
    selectSlot(Number(event.key) - 1);
    return;
  }
  if (event.key === 'Escape') {
    state.selected = null;
    return;
  }
  if ((event.key === 'r' || event.key === 'R') && state.screen === 'victory') {
    state = createState();
    state.screen = 'play';
    tickClock = 0;
    hover = null;
    debugApi.state = state;
    event.preventDefault();
  }
});

function resolvePending() {
  const pending = state.pending;
  if (!pending) return;
  state.pending = null;
  const result = state.selected
    ? useItemOn(state.selected, pending.hotspotId, state)
    : examine(pending.hotspotId, state);
  if (result && result.sound) playSound(result.sound);
  if ((result?.trunkOpen || state.trunkOpen) && state.sung && state.screen === 'play') {
    state.winAt = state.time;
  }
}

function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  state.time += dt;
  if (state.screen === 'play') {
    updateMira(state, dt);
    updateTofu(state, dt);
    tickClock += dt;
    while (tickClock >= 1) {
      playSound('tick');
      tickClock -= 1;
    }
    if (state.pending && !state.mira.walking) resolvePending();
  }
  if (state.winAt && state.time - state.winAt > 1.2) {
    state.screen = 'victory';
    state.winAt = 0;
  }
  render(ctx, state, hover);
  requestAnimationFrame(frame);
}

function setCover() {
  state.screen = 'play';
  state.hasKey = true;
  state.inventory = [{ ...FISH }, { ...KEY }];
  placeMira(640, 520, -1);
  state.dialogue = { speaker: 'MIRA', text: 'A brass key! Grandfather always hid one in the drawer.' };
}

function setClock() {
  setCover();
  state.clockWound = true;
  state.cuckooOut = true;
  placeMira(300, 320, 1);
  state.dialogue = { speaker: 'MIRA', text: 'Click-click-click... the little doors open — but the cuckoo stays silent.' };
}

function setCat() {
  setCover();
  state.tofu = { ...state.tofu, mode: 'eat', fed: true, x: 670, y: 530, fedAt: state.time, leapAt: 0 };
  placeMira(700, 560, -1);
  state.dialogue = { speaker: 'TOFU', text: 'Nom nom... purrrr. Tofu will remember this.' };
}

function setVictory() {
  state.screen = 'victory';
  state.hasKey = true;
  state.inventory = [{ ...FISH }, { ...KEY }];
  state.clockWound = true;
  state.cuckooOut = true;
  state.mothGone = true;
  state.sung = true;
  state.trunkOpen = true;
  state.tofu = { ...state.tofu, mode: 'awake', fed: true, x: 670, y: 530, fedAt: state.time, leapAt: 0 };
  placeMira(900, 540, -1);
  state.dialogue = { speaker: 'NARRATOR', text: "The trunk swings open to the song. Inside: a letter in Grandfather's hand." };
}

const debugApi = {
  state,
  shot(name) {
    state = createState();
    if (name === 'cover') setCover();
    else if (name === 'clock') setClock();
    else if (name === 'cat') setCat();
    else if (name === 'victory') setVictory();
    state.pending = null;
    state.selected = null;
    state.winAt = 0;
    tickClock = 0;
    hover = null;
    debugApi.state = state;
    return true;
  }
};
window.__mira = debugApi;
requestAnimationFrame(frame);
