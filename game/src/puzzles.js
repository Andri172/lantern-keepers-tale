// puzzles.js — the story state and the one real puzzle of The Lantern Keeper's Tale.
//
// The puzzle is a short chain, solved from the story, not by trying everything
// on everything: the great lamp is dark. Maren tells you it needs oil first
// and then a spark. Oil sits on her workbench; a flint hides in the old
// rowboat. Pour the oil into the lamp, strike the flint on it, and the light
// comes back. Doing the steps out of order is answered in the fiction.

export const ITEMS = {
  letter: { id: 'letter', name: 'Letter', hint: 'Maren\'s letter, asking for a keeper' },
  lantern: { id: 'lantern', name: 'Hand Lantern', hint: 'Your own small lantern, still burning' },
  oil: { id: 'oil', name: 'Oil Can', hint: 'Lamp oil, heavy and full' },
  flint: { id: 'flint', name: 'Flint Stone', hint: 'A sharp grey flint — it throws sparks' },
};

// A fresh game: you arrive on the cliff carrying Maren's letter and your lantern.
export function freshState() {
  return {
    metMaren: false,
    hasOil: false,
    hasFlint: false,
    lampOiled: false,
    lampLit: false,
    won: false,
    inventory: [ITEMS.letter, ITEMS.lantern],
    selected: null, // id of the inventory item armed for use, or null
    dialogue: null, // { speaker, text } shown in the dialogue box, or null
    toast: '', // one-line narration shown under the scene
    beamAngle: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

function takeItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

function dropItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selected === id) state.selected = null;
}

function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

// What Maren says depends on what you have already done — she remembers.
export function marenLine(state) {
  if (state.won) return 'The light is back! You did it, keeper — the ships will find their way home tonight.';
  if (state.lampOiled) return 'The wick drinks the oil! Now strike the flint on the lamp — one good spark is all it needs.';
  if (state.hasOil && state.hasFlint) return 'Oil and flint, both. Pour the oil into the lamp first, then strike the flint on it.';
  if (state.hasOil) return 'You have the oil. Now the flint — look in the old rowboat down by the shore.';
  if (state.hasFlint) return 'A flint! Now fetch the oil can from my workbench, and the lamp can drink again.';
  if (state.metMaren) return 'The lamp needs oil first, then a spark. Oil can on my bench; flint in the old rowboat.';
  return 'You are the new keeper? Good. The great lamp is dark, and a storm is coming — the ships need our light.';
}

export function talkToMaren(state) {
  state.metMaren = true;
  say(state, 'Maren, the keeper', marenLine(state));
  return 'talk';
}

export function pickUpOil(state) {
  if (state.hasOil) {
    say(state, '', 'The bench is bare now — the oil can is in your pack.');
    return 'examine';
  }
  state.hasOil = true;
  takeItem(state, ITEMS.oil);
  say(state, '', 'You take the oil can. It is heavy, and full.');
  return 'pickup';
}

export function pickUpFlint(state) {
  if (state.hasFlint) {
    say(state, '', 'Only wet rope and an old oar left in the rowboat.');
    return 'examine';
  }
  state.hasFlint = true;
  takeItem(state, ITEMS.flint);
  say(state, '', 'Under the thwart: a flint stone, dry as bone. It will throw a spark.');
  return 'pickup';
}

export function examineLamp(state) {
  if (state.won) {
    say(state, '', 'The great lamp turns, and its beam sweeps the sea. The light is back.');
    return 'examine';
  }
  if (state.lampOiled) {
    say(state, '', 'The lamp is oiled and waiting. One spark, and it will burn.');
    return 'examine';
  }
  say(state, '', 'The great lamp is dark. Its reservoir is dry as dust.');
  return 'examine';
}

export function examineDoor(state) {
  say(state, '', 'Locked. Maren keeps the cottage key — and she is standing right there.');
  return 'examine';
}

// Using an inventory item on a hotspot. Returns a sound key: 'use' | 'fail' | 'win' | 'pickup' | 'talk' | 'examine'.
export function useItemOn(state, itemId, hotspotId) {
  if (hotspotId === 'lamp' && itemId === 'oil') {
    if (state.lampOiled) {
      say(state, '', 'The lamp is already oiled. It only needs a spark now.');
      return 'fail';
    }
    state.lampOiled = true;
    dropItem(state, 'oil');
    say(state, '', 'You pour the oil into the lamp\'s reservoir. The wick drinks it in.');
    return 'use';
  }
  if (hotspotId === 'lamp' && itemId === 'flint') {
    if (state.won) {
      say(state, '', 'The lamp already burns bright. No more sparks needed.');
      return 'fail';
    }
    if (!state.lampOiled) {
      say(state, '', 'You strike the flint — sparks fly, but the wick is dry. It needs oil first.');
      return 'fail';
    }
    state.lampLit = true;
    state.won = true;
    dropItem(state, 'flint');
    say(state, 'Maren, the keeper', 'The light is back! You did it, keeper — the ships will find their way home tonight.');
    return 'win';
  }
  if (hotspotId === 'maren' && itemId === 'letter') {
    state.metMaren = true;
    say(state, 'Maren, the keeper', 'Ah — my own letter, come back to me! You read it, then. Welcome to the cliff, keeper.');
    return 'talk';
  }
  if (hotspotId === 'maren' && itemId === 'oil') {
    say(state, 'Maren, the keeper', 'Save it for the lamp, dear — I have oil enough in my own kitchen.');
    return 'fail';
  }
  if (hotspotId === 'maren' && itemId === 'flint') {
    say(state, 'Maren, the keeper', 'A fine flint. Keep it — the lamp is the one that needs the spark.');
    return 'fail';
  }
  if (hotspotId === 'maren' && itemId === 'lantern') {
    say(state, 'Maren, the keeper', 'Your little lantern burns steady. The great lamp will burn steadier, once you wake it.');
    return 'fail';
  }
  if (hotspotId === 'lamp' && itemId === 'lantern') {
    say(state, '', 'Your hand lantern is far too small to wake the great lamp.');
    return 'fail';
  }
  if (hotspotId === 'lamp' && itemId === 'letter') {
    say(state, '', 'The letter will not light the lamp. Oil, then a spark — that is the way.');
    return 'fail';
  }
  say(state, '', 'That does nothing here.');
  return 'fail';
}

// Clicking a hotspot with no item armed.
export function clickHotspot(state, hotspotId) {
  switch (hotspotId) {
    case 'maren': return talkToMaren(state);
    case 'oilcan': return pickUpOil(state);
    case 'flint': return pickUpFlint(state);
    case 'lamp': return examineLamp(state);
    case 'door': return examineDoor(state);
    default: return 'examine';
  }
}
