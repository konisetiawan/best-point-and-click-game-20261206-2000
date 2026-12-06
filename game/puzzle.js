import { LAYOUT } from './scene.js';

const MIRA = 'Mira';
const NARRATOR = 'Narrator';
const CLOCK = 'Clock';
const TOFU = 'Tofu';

function reply(state, speaker, text, sound) {
  state.dialogue = { speaker, text };
  return { speaker, text, sound };
}

export const HOTSPOTS = [
  { id: 'clock', label: 'Brass Cuckoo Clock', rect: LAYOUT.clock, cursor: 'hand' },
  { id: 'trunk', label: 'Locked Brass Trunk', rect: LAYOUT.trunk, cursor: 'hand' },
  { id: 'drawer', label: 'Workbench Drawer', rect: LAYOUT.drawer, cursor: 'hand' },
  { id: 'cat', label: 'Tofu the Cat', rect: LAYOUT.cat, cursor: 'paw' },
];

export function examine(id, state) {
  if (id === 'drawer') {
    if (!state.hasKey) {
      state.hasKey = true;
      state.inventory.push({ id: 'key', name: 'Brass Key' });
      return reply(state, MIRA, 'A brass key! Grandfather always hid one in the drawer.', 'creak');
    }
    return reply(state, MIRA, 'The drawer is empty now — just sawdust and old screws.', 'click');
  }

  if (id === 'clock') {
    if (!state.clockWound) {
      return reply(state, NARRATOR, 'The brass cuckoo clock. Its hands stopped at the hour Grandfather left.', 'click');
    }
    if (!state.mothGone) {
      return reply(state, CLOCK, 'Cuckoo... (nothing. A grey moth sits in its beak.)', 'click');
    }
    if (!state.sung) {
      return reply(state, CLOCK, 'The little bird waits, beak open, ready to sing.', 'click');
    }
    return reply(state, CLOCK, 'Cuckoo! Cuckoo! The song fills the whole attic.', 'cuckoo');
  }

  if (id === 'trunk') {
    if (!state.sung) {
      return reply(state, MIRA, 'No keyhole — only a small brass ear that listens.', 'click');
    }
    if (!state.trunkOpen) {
      state.trunkOpen = true;
      return reply(state, NARRATOR, "The trunk swings open to the song. Inside: a letter in Grandfather's hand.", 'chime');
    }
    return reply(state, MIRA, "Grandfather's letter. I will read it every winter.", 'click');
  }

  if (id === 'cat') {
    if (!state.tofu.fed) {
      return reply(state, TOFU, 'Mrrp... (Tofu sleeps on, one ear twitching at the smell of fish.)', 'click');
    }
    return reply(state, TOFU, 'Mrrp! (Tofu remembers the fish — and he remembers you.)', 'purr');
  }

  return reply(state, MIRA, 'Nothing there but dust and old memories.', 'click');
}

export function useItemOn(itemId, id, state) {
  if (itemId === 'key' && id === 'clock') {
    if (state.clockWound) {
      return reply(state, MIRA, 'Already wound. The gears hum, waiting.', 'ratchet');
    }
    state.clockWound = true;
    state.cuckooOut = true;
    return reply(state, MIRA, 'Click-click-click... the little doors open — but the cuckoo stays silent.', 'ratchet');
  }

  if (itemId === 'fish' && id === 'cat') {
    if (state.tofu.fed) {
      return reply(state, TOFU, 'Mrrp. (Full. But he purrs anyway.)', 'purr');
    }

    state.tofu.fed = true;
    state.tofu.mode = 'eat';
    state.tofu.fedAt = state.time;

    if (state.clockWound && !state.mothGone) {
      state.mothGone = true;
      state.sung = true;
      state.tofu.mode = 'leap';
      state.tofu.leapAt = state.time;
      return reply(state, TOFU, 'Mrrp! (Tofu leaps — bats the moth away — and the cuckoo SINGS!)', 'cuckoo');
    }

    return reply(state, TOFU, 'Nom nom... purrrr. Tofu will remember this.', 'purr');
  }

  if (itemId === 'key' && id === 'trunk') {
    return reply(state, MIRA, 'No keyhole — only a small brass ear that listens.', 'click');
  }

  if (itemId === 'fish' && id === 'clock') {
    return reply(state, MIRA, 'The cuckoo eyes the fish. It is a clock. It does not eat.', 'click');
  }

  if (itemId === 'key' && id === 'cat') {
    return reply(state, MIRA, 'Tofu blinks. Keys are not food.', 'click');
  }

  if (itemId === 'fish' && id === 'drawer') {
    return reply(state, MIRA, 'The drawer does not want fish.', 'click');
  }

  return reply(state, MIRA, 'That does not work here.', 'click');
}
