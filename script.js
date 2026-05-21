const daws = [
  'FL Studio All Plugins Edition',
  'Ableton Live Standard',
  'MPC Studio',
];

const genres = [
  'Deep House',
  'Afro House',
  'Tech House',
  'Progressive House',
  'Melodic House',
  'Organic House',
  'Lo-Fi House',
  'Garage House',
  'Minimal House',
  'Soulful House',
  'Latin House',
  'Techno',
  'Melodic Techno',
  'Minimal Techno',
  'Hard Techno',
  'Detroit Techno',
  'Dub Techno',
  'Trance',
  'Progressive Trance',
  'Psytrance',
  'Trap',
  'Drill',
  'Boom Bap',
  'Hip Hop',
  'Lo-Fi Hip Hop',
  'Chillhop',
  'Jazz Hop',
  'Phonk',
  'Cloud Rap',
  'Reggaetón',
  'Dembow',
  'Dancehall',
  'Afrobeats',
  'Amapiano',
  'Latin Pop',
  'Pop Urbano',
  'R&B',
  'Soul',
  'Neo Soul',
  'Future Bass',
  'Dubstep',
  'Melodic Dubstep',
  'Drum and Bass',
  'Jungle',
  'UK Garage',
  'Breakbeat',
  'Synthwave',
  'Retrowave',
  'Cyberpunk',
  'Ambient',
  'Dark Ambient',
  'Cinematic',
  'Orchestral',
  'Epic Trailer',
  'Game Music',
  'Experimental',
];

const bpmRanges = [
  '70-80 BPM',
  '80-90 BPM',
  '90-100 BPM',
  '100-110 BPM',
  '110-120 BPM',
  '118-124 BPM',
  '120-128 BPM',
  '128-135 BPM',
  '135-145 BPM',
  '145-160 BPM',
  '160-175 BPM',
];

const flPlugins = [
  'FLEX',
  'Sytrus',
  'Harmor',
  'Harmless',
  'Sakura',
  'Toxic Biohazard',
  'PoiZone',
  'Sawer',
  'Morphine',
  'Transistor Bass',
  'DirectWave',
  'Fruity Granulizer',
  'Drumaxx',
  'FPC',
  'Autogun',
  'Ogun',
  'GMS',
  '3xOSC',
  'MiniSynth',
  'Plucked!',
  'Slicer sampler',
  'Fruit Kick',
];

const abletonPlugins = [
  'Analog',
  'Drift',
  'Electric',
  'Impulse',
  'Simpler',
  'Drum Rack',
  'Collision',
  'Tension',
  'Corpus',
];

const mpcPlugins = [
  'Fabric Collection',
  'Fabric XL',
  'OPx-4',
  'Hype',
  'Odyssey',
  'Organ',
  'Tubesynth',
  'Electric',
  'Bassline',
  'Drumsynth',
  'Solina',
  'Mellotron',
  'MPC Drums',
  'Sampler',
  'Clip Program',
  'Keygroups',
  'Drum Program',
];

const externalPlugins = [
  'Phase Plant',
  'Massive',
  'Massive X',
  'Pigments',
  'Kontakt',
  'Surge XT',
  'Xpand!2',
  'Splice',
  'Fabric',
  'Sampler',
];

const moods = [
  'oscuro',
  'luminoso',
  'cinemático',
  'espacial',
  'nostálgico',
  'elegante',
  'minimalista',
  'energético',
  'emocional',
  'profundo',
  'tropical',
  'agresivo',
  'épico',
  'relajante',
  'orgánico',
  'místico',
  'nocturno',
  'sensual',
  'melancólico',
  'futurista',
  'suave',
  'crudo',
  'callejero',
  'experimental',
];

const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const genreScales = {
  'Deep House': ['minor', 'dorian', 'minor pentatonic'],
  'Afro House': ['minor', 'dorian', 'minor pentatonic'],
  'Tech House': ['minor', 'phrygian', 'dorian'],
  'Progressive House': ['minor', 'major', 'lydian'],
  'Melodic House': ['minor', 'dorian', 'aeolian'],
  'Organic House': ['dorian', 'minor pentatonic', 'natural minor'],

  Trap: ['minor', 'harmonic minor', 'phrygian'],
  Drill: ['minor', 'harmonic minor', 'phrygian'],
  'Boom Bap': ['minor pentatonic', 'blues', 'dorian'],
  'Hip Hop': ['minor pentatonic', 'blues', 'natural minor'],

  Reggaetón: ['minor', 'major', 'phrygian'],
  Dembow: ['minor', 'phrygian', 'major'],
  Dancehall: ['minor', 'major', 'dorian'],
  Afrobeats: ['major', 'minor pentatonic', 'dorian'],
  Amapiano: ['minor', 'dorian', 'major'],

  'R&B': ['minor', 'major', 'dorian', 'minor pentatonic'],
  Soul: ['major', 'minor pentatonic', 'blues'],
  'Neo Soul': ['dorian', 'minor pentatonic', 'major 7 mood'],

  Synthwave: ['minor', 'natural minor', 'dorian'],
  Ambient: ['lydian', 'minor', 'major'],
  'Dark Ambient': ['phrygian', 'minor', 'harmonic minor'],
  Cinematic: ['minor', 'harmonic minor', 'dorian'],
  Orchestral: ['minor', 'major', 'harmonic minor'],

  Experimental: ['whole tone', 'chromatic', 'phrygian', 'minor'],
};

const moodScales = {
  oscuro: ['minor', 'phrygian', 'harmonic minor'],
  luminoso: ['major', 'lydian'],
  cinemático: ['minor', 'harmonic minor', 'dorian'],
  espacial: ['lydian', 'whole tone'],
  nostálgico: ['minor', 'dorian', 'major'],
  elegante: ['dorian', 'minor', 'minor pentatonic'],
  minimalista: ['minor pentatonic', 'dorian'],
  energético: ['minor', 'major', 'phrygian'],
  emocional: ['minor', 'harmonic minor'],
  profundo: ['minor', 'dorian'],
  tropical: ['major', 'dorian', 'minor pentatonic'],
  agresivo: ['phrygian', 'minor', 'harmonic minor'],
  épico: ['minor', 'harmonic minor', 'major'],
  relajante: ['major', 'lydian', 'minor pentatonic'],
  orgánico: ['dorian', 'minor pentatonic'],
  místico: ['phrygian', 'harmonic minor', 'whole tone'],
  nocturno: ['minor', 'dorian', 'phrygian'],
  sensual: ['minor pentatonic', 'dorian'],
  melancólico: ['minor', 'dorian'],
  futurista: ['lydian', 'minor', 'whole tone'],
  suave: ['major', 'dorian', 'minor pentatonic'],
  crudo: ['minor', 'phrygian'],
  callejero: ['minor', 'minor pentatonic', 'blues'],
  experimental: ['chromatic', 'whole tone', 'phrygian'],
};

const goals = [
  'crear un loop de 16 compases',
  'crear una instrumental completa',
  'crear una intro',
  'crear un drop',
  'crear una base rítmica',
  'crear un bajo principal',
  'crear pads y atmósfera',
  'crear una melodía principal',
  'crear una melodía principal basada en samples',
  'crear diseño sonoro',
  'crear efectos de transición',
  'crear vocal chops',
  'crear una progresión armónica',
  'crear una sección bailable',
  'crear una idea para canción',
  'crear usando solo splice',
];

const elements = [
  'bajo profundo',
  'bajo distorsionado',
  'sub bass',
  '808',
  'kick sólido',
  'percusión orgánica',
  'percusión latina',
  'hi hats rápidos',
  'claps secos',
  'snare agresivo',
  'pads cálidos',
  'pads oscuros',
  'lead brillante',
  'lead ácido',
  'plucks suaves',
  'arpegio hipnótico',
  'piano emocional',
  'guitarra procesada',
  'cuerdas cinemáticas',
  'brass épico',
  'vocal chops',
  'texturas ambientales',
  'ruidos de vinilo',
  'samples de Splice',
  'sintetizadores analógicos',
  'melodía minimalista',
  'acordes menores',
  'acordes jazzy',
  'atmósfera nocturna',
  'groove bailable',
  'basada en samples',
];

function random(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getPluginPoolByDaw(daw) {
  if (daw.includes('FL Studio')) {
    return [...flPlugins, ...externalPlugins];
  }

  if (daw.includes('Ableton')) {
    return [...abletonPlugins, ...externalPlugins];
  }

  if (daw.includes('MPC')) {
    return [...mpcPlugins, ...externalPlugins];
  }

  return [...flPlugins, ...abletonPlugins, ...mpcPlugins, ...externalPlugins];
}

function pickUniquePlugins(pool, amount = 3) {
  const selected = [];

  while (selected.length < amount) {
    const plugin = random(pool);

    if (!selected.includes(plugin)) {
      selected.push(plugin);
    }
  }

  return selected;
}

function getScaleByGenreAndMood(genre, mood) {
  const genreOptions = genreScales[genre] || ['minor', 'major', 'dorian'];
  const moodOptions = moodScales[mood] || ['minor', 'major'];

  const combined = [...genreOptions, ...moodOptions];

  return random(combined);
}

function generateMusicIdea() {
  const daw = random(daws);
  const genre = random(genres);
  const bpm = random(bpmRanges);
  const mood = random(moods);
  const goal = random(goals);
  const element = random(elements);
  const pluginPool = getPluginPoolByDaw(daw);
  const plugins = pickUniquePlugins(pluginPool, 3);
  const key = random(keys);
  const scale = getScaleByGenreAndMood(genre, mood);

  const ideaText = `Usa ${daw} con ${plugins.join(
    ', '
  )} para ${goal} de ${genre} a ${bpm}, en ${key} ${scale}, con un mood ${mood} y enfoque en ${element}.`;

  document.getElementById('ideaBox').textContent = ideaText;
  document.getElementById('dawResult').textContent = daw;
  document.getElementById('genreResult').textContent = genre;
  document.getElementById('bpmResult').textContent = bpm;
  document.getElementById('moodResult').textContent = mood;
  document.getElementById('goalResult').textContent = goal;
  document.getElementById('elementResult').textContent = element;
  document.getElementById('scaleResult').textContent = `${key} ${scale}`;

  const pluginsResult = document.getElementById('pluginsResult');
  pluginsResult.innerHTML = '';

  plugins.forEach((plugin) => {
    const span = document.createElement('span');
    span.className = 'plugin-pill';
    span.textContent = plugin;
    pluginsResult.appendChild(span);
  });
}
