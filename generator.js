const words = [
    'apple', 'banana', 'cherry', 'grape', 'lemon', 'orange', 'strawberry', 'melon', 'kiwi', 'mango',
    'cloud', 'river', 'forest', 'mountain', 'ocean', 'sunshine', 'thunder', 'lightning', 'breeze', 'shadow',
    'happy', 'silly', 'clever', 'brave', 'calm', 'quiet', 'bright', 'gentle', 'vibrant', 'curious',
    'bicycle', 'keyboard', 'computer', 'guitar', 'rocket', 'sandwich', 'telephone', 'diamond', 'treasure', 'whisper',
    'papaya', 'plum', 'apricot', 'peach', 'fig', 'guava', 'pear', 'blueberry', 'raspberry', 'coconut', 'pineapple', 'pomegranate', 'avocado', 'nectarine', 'tangerine', 'passionfruit', 'blackberry', 'lime', 'cranberry', 'mulberry',
    'meadow', 'canyon', 'desert', 'horizon', 'starlight', 'wildfire', 'frost', 'blossom', 'rainstorm', 'snowfall', 'twilight', 'dawn', 'dusk', 'lagoon', 'glacier', 'volcano', 'aurora', 'galaxy', 'comet', 'eclipse',
    'joyful', 'playful', 'fearless', 'patient', 'bold', 'kind', 'witty', 'lucky', 'honest', 'noble', 'peaceful', 'hopeful', 'friendly', 'dreamy', 'graceful', 'radiant', 'spirited', 'mindful', 'humble', 'loyal',
    'lantern', 'candle', 'pencil', 'notebook', 'camera', 'puzzle', 'violin', 'trumpet', 'ladder', 'hammer', 'shovel', 'anchor', 'compass', 'suitcase', 'wallet', 'helmet', 'mirror', 'statue', 'bracelet', 'crown',
    'olive', 'chestnut', 'hazelnut', 'walnut', 'almond', 'cashew', 'pistachio', 'cucumber', 'carrot', 'onion', 'garlic', 'lettuce', 'tomato', 'potato', 'pumpkin', 'spinach', 'pepper', 'corn', 'beet', 'radish',
    'thunderstorm', 'raindrop', 'cyclone', 'breezeleaf', 'treetop', 'pinecone', 'waterfall', 'cliff', 'hilltop', 'valley', 'prairie', 'field', 'shore', 'wave', 'reef', 'tide', 'storm', 'mist', 'cloudburst', 'rainbow',
    'wise', 'daring', 'proud', 'cheerful', 'lively', 'noblehearted', 'charming', 'serene', 'energetic', 'radianthearted', 'determined', 'strong', 'joyfulhearted', 'inspired', 'compassionate', 'boldhearted', 'magical', 'dreamyeyed', 'kindhearted', 'cheerfulhearted',
    'tablet', 'laptop', 'joystick', 'headset', 'speaker', 'monitor', 'printer', 'telescope', 'microscope', 'globe', 'ruler', 'eraser', 'paintbrush', 'easel', 'chalk', 'marker', 'stapler', 'clip', 'folder', 'binder',
    'honey', 'maple', 'sugarcane', 'cocoa', 'vanilla', 'cinnamon', 'ginger', 'basil', 'thyme', 'sage', 'rosemary', 'mint', 'oregano', 'parsley', 'blueberryleaf', 'applewood', 'cherryblossom', 'lemonbalm', 'peachpit', 'pearflower',
    'starlake', 'dreamstone', 'moonbeam', 'sunray', 'starfall', 'firefly', 'dragonscale', 'crystal', 'ember', 'spark', 'flame', 'iceberg', 'snowflake', 'raindropstone', 'skyglow', 'earthsong', 'windspire', 'stonepath', 'mossfield', 'leafshade', 'rootwood', 'riverbend', 'sanddune', 'seashell', 'driftwood',
    'melonseed', 'plains', 'grove', 'bramble', 'hedge', 'orchard', 'savanna', 'tundra', 'geyser', 'clay', 'pebble', 'boulder', 'ridge', 'summit', 'peak', 'lowland', 'cave', 'stalactite', 'stalagmite', 'crater',
    'zephyr', 'whirlwind', 'gust', 'monsoon', 'hailstone', 'tempest', 'avalanche', 'glow', 'flare', 'shimmer', 'sparkle', 'glisten', 'shine', 'beam', 'radiance', 'lumina', 'solstice', 'equinox', 'tidal', 'cosmos',
    'faithful', 'gentlehearted', 'mercy', 'truthful', 'devoted', 'thoughtful', 'humorous', 'caring', 'forgiving', 'modest', 'resourceful', 'adventurous', 'persistent', 'artistic', 'generous', 'warm', 'playfulhearted', 'eager', 'resilient', 'supportive',
    'drum', 'flute', 'harp', 'banjo', 'cello', 'saxophone', 'clarinet', 'trombone', 'accordion', 'tambourine', 'maraca', 'triangle', 'xylophone', 'gong', 'harmonica', 'ukulele', 'organ', 'synthesizer', 'lyre', 'zither',
    'lanternlight', 'candlestick', 'quill', 'parchment', 'scroll', 'inkwell', 'feather', 'chisel', 'trowel', 'pickaxe', 'spanner', 'screwdriver', 'pliers', 'wrench', 'saw', 'drill', 'helmetlight', 'goggles', 'backpack', 'canteen',
    'flask', 'mug', 'cup', 'plate', 'bowl', 'fork', 'spoon', 'knife', 'ladle', 'skillet', 'pan', 'pot', 'oven', 'stove', 'grater', 'whisk', 'strainer', 'colander', 'rollingpin', 'apron',
    'rasp', 'file', 'anvil', 'vise', 'forge', 'bellows', 'kiln', 'loom', 'needle', 'thread', 'thimble', 'yarn', 'fabric', 'button', 'zipper', 'lace', 'ribbon', 'string', 'rope', 'chain',
    'beacon', 'signal', 'tower', 'bridge', 'arch', 'pillar', 'gate', 'door', 'window', 'roof', 'floor', 'wall', 'ceiling', 'stairs', 'ladderstep', 'railing', 'balcony', 'terrace', 'porch', 'deck',
    'clover', 'ivy', 'fern', 'reed', 'moss', 'lichen', 'algae', 'bamboo', 'willow', 'oak', 'pine', 'spruce', 'cedar', 'birch', 'mapletree', 'elm', 'ash', 'figtree', 'olivebranch', 'rose',
    'lilac', 'daisy', 'tulip', 'orchid', 'violet', 'marigold', 'sunflower', 'poppy', 'lotus', 'daffodil', 'iris', 'jasmine', 'camellia', 'magnolia', 'hibiscus', 'azalea', 'primrose', 'geranium', 'lavender', 'buttercup',
    'cabbage', 'broccoli', 'zucchini', 'eggplant', 'squash', 'peas', 'beans', 'lentil', 'chickpea', 'soybean', 'edamame', 'barley', 'wheat', 'oat', 'rice', 'quinoa', 'millet', 'rye', 'buckwheat', 'spelt',
    'plumcot', 'date', 'persimmon', 'longan', 'lychee', 'durian', 'jackfruit', 'sapote', 'soursop', 'custardapple', 'starfruit', 'rambutan', 'breadfruit', 'tamarind', 'jujube', 'medlar', 'miraclefruit', 'salak', 'camu', 'mangosteen',
    'hopefulhearted', 'steadfast', 'brilliant', 'trusting', 'valiant', 'grateful', 'honorable', 'forgivingheart', 'openminded', 'softspoken', 'brighthearted', 'truthseeker', 'dreamchaser', 'freehearted', 'heartfelt', 'uplifted', 'gentlespirit', 'calmhearted', 'kindspirit', 'lighthearted',
    'microchip', 'circuit', 'antenna', 'server', 'router', 'switch', 'firewall', 'database', 'cursor', 'algorithm', 'program', 'script', 'syntax', 'variable', 'function', 'pointer', 'compiler', 'byte', 'pixel', 'matrix',
    'nebula', 'supernova', 'asteroid', 'meteor', 'planetoid', 'satellite', 'spaceship', 'astronaut', 'orbit', 'galaxycore', 'starmap', 'moonrise', 'solarsystem', 'planetary', 'celestial', 'cosmic', 'universe', 'wormhole', 'dimension', 'timeline',
    'legend', 'myth', 'fable', 'tale', 'story', 'saga', 'epic', 'chronicle', 'scrollwork', 'codex', 'glyph', 'rune', 'sigil', 'totem', 'idol', 'charm', 'relic', 'artifact', 'talisman', 'amulet',
    'phantom', 'specter', 'spirit', 'ghost', 'shade', 'wraith', 'ghoul', 'zombie', 'skeleton', 'vampire', 'werewolf', 'giant', 'troll', 'goblin', 'elf', 'dwarf', 'faerie', 'nymph', 'dryad', 'mermaid',
    'griffin', 'phoenix', 'unicorn', 'pegasus', 'dragon', 'hydra', 'kraken', 'leviathan', 'basilisk', 'chimera', 'manticore', 'wyvern', 'minotaur', 'centaur', 'satyr', 'sphinx', 'golem', 'djinn', 'orc', 'harpy'
];

const classes = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()+-=[]{}|;:,.<>?'
};

// Only accept a whole number of equal-sized buckets from the 32-bit range.
function randomBelow(size, source = globalThis.crypto) {
  const limit = 2 ** 32 - (2 ** 32 % size);
  const value = new Uint32Array(1);
  do {
    source.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % size;
}

function pick(items) {
  return items[randomBelow(items.length)];
}

function phrase({ count, separator, digits, symbols, capitalize }) {
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new RangeError('Enter a whole number from 1 to 10.');
  }
  if (!/^[^\p{C}\p{M}\p{Zl}\p{Zp}]$/u.test(separator)) {
    throw new RangeError('Use one visible separator or a space.');
  }
  return Array.from({ length: count }, () => {
    let word = pick(words);
    if (capitalize) word = word[0].toUpperCase() + word.slice(1);
    if (digits) word += randomBelow(90) + 10;
    if (symbols) word += pick(classes.symbols);
    return word;
  }).join(separator);
}

function characters(length, selected) {
  if (!Number.isInteger(length) || length < 8 || length > 128) {
    throw new RangeError('Enter a whole number from 8 to 128.');
  }
  if (!selected.length || selected.length !== new Set(selected).size ||
      selected.some(name => !Object.hasOwn(classes, name))) {
    throw new RangeError('Choose at least one character type.');
  }

  const groups = selected.map(name => classes[name]);
  const alphabet = groups.join('');
  // Reject the entire draw so every allowed string has the same probability.
  let candidate;
  do {
    candidate = Array.from({ length }, () => pick(alphabet));
  } while (!groups.every(group => candidate.some(char => group.includes(char))));
  return candidate.join('');
}

if (typeof module !== 'undefined') {
  module.exports = { phrase, characters, classes, randomBelow, words };
}
