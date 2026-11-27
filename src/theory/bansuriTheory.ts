import {
  FluteScaleId,
  HoleState,
  NotationStyle,
  OctaveRegister,
  PitchDirection,
  PitchEvaluation,
  RhythmicValue,
  SwaraId,
} from '../types/practice';

export interface FluteScaleInfo {
  id: FluteScaleId;
  shortLabel: string;
  registerLabel: 'Base' | 'Middle';
  noteLetter: string;
  /** MIDI note number of Madhya Sa when played on this bansuri (top 3 holes closed). */
  saMidi: number;
  description: string;
}

export const FLUTE_SCALES: FluteScaleInfo[] = [
  { id: 'Base G', shortLabel: 'G', registerLabel: 'Base', noteLetter: 'G', saMidi: 67, description: 'Deep resonant G4 bass bansuri (Sa = G4, 392.0 Hz)' },
  { id: 'Base G#', shortLabel: 'G#', registerLabel: 'Base', noteLetter: 'G#', saMidi: 68, description: 'Warm G#4 bass bansuri (Sa = G#4, 415.3 Hz)' },
  { id: 'Base A', shortLabel: 'A', registerLabel: 'Base', noteLetter: 'A', saMidi: 69, description: 'Mellow A4 bass bansuri (Sa = A4, 440.0 Hz)' },
  { id: 'Base A#', shortLabel: 'A#', registerLabel: 'Base', noteLetter: 'A#', saMidi: 70, description: 'Rich A#4 bass bansuri (Sa = A#4, 466.2 Hz)' },
  { id: 'Base B', shortLabel: 'B', registerLabel: 'Base', noteLetter: 'B', saMidi: 71, description: 'Balanced B4 bass bansuri (Sa = B4, 493.9 Hz)' },
  { id: 'Middle C (Default)', shortLabel: 'C', registerLabel: 'Middle', noteLetter: 'C', saMidi: 72, description: 'Standard beginner C5 middle bansuri (Sa = C5, 523.3 Hz)' },
  { id: 'Middle C#', shortLabel: 'C#', registerLabel: 'Middle', noteLetter: 'C#', saMidi: 73, description: 'Bright C#5 middle bansuri (Sa = C#5, 554.4 Hz)' },
  { id: 'Middle D', shortLabel: 'D', registerLabel: 'Middle', noteLetter: 'D', saMidi: 74, description: 'Crisp D5 middle bansuri (Sa = D5, 587.3 Hz)' },
  { id: 'Middle D#', shortLabel: 'D#', registerLabel: 'Middle', noteLetter: 'D#', saMidi: 75, description: 'Expressive D#5 middle bansuri (Sa = D#5, 622.3 Hz)' },
  { id: 'Middle E', shortLabel: 'E', registerLabel: 'Middle', noteLetter: 'E', saMidi: 76, description: 'Concert E5 middle bansuri (Sa = E5, 659.3 Hz)' },
  { id: 'Middle F', shortLabel: 'F', registerLabel: 'Middle', noteLetter: 'F', saMidi: 77, description: 'Sweet F5 middle bansuri (Sa = F5, 698.5 Hz)' },
  { id: 'Middle F#', shortLabel: 'F#', registerLabel: 'Middle', noteLetter: 'F#', saMidi: 78, description: 'Clear F#5 middle bansuri (Sa = F#5, 740.0 Hz)' },
  { id: 'Middle G', shortLabel: 'G', registerLabel: 'Middle', noteLetter: 'G', saMidi: 79, description: 'High G5 middle bansuri (Sa = G5, 784.0 Hz)' },
];

export const RHYTHM_BEATS: Record<RhythmicValue, number> = {
  Whole: 4,
  DottedHalf: 3,
  Half: 2,
  DottedQuarter: 1.5,
  Quarter: 1,
  DottedEighth: 0.75,
  Eighth: 0.5,
  Sixteenth: 0.25,
};

const WESTERN_PITCH_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

export interface SwaraDefinition {
  id: SwaraId;
  semitoneOffset: number | null;
  octave: OctaveRegister | null;
  english: string;
  hindi: string;
  numberLabel: string;
  /** 0..11 chromatic lane inside octave, or -1 for rest */
  laneIndex: number;
  color: string;
  /** Top-to-bottom 6 finger holes (H1 closest to blow hole .. H6 closest to foot) */
  holes: [HoleState, HoleState, HoleState, HoleState, HoleState, HoleState];
  breathHint: string;
}

const LANE_COLORS = [
  '#2E7D32', // Sa - emerald
  '#8D6E63', // r - komal earth
  '#1565C0', // Re - royal blue
  '#7B1FA2', // g - komal plum
  '#00838F', // Ga - teal
  '#EF6C00', // Ma - saffron
  '#D84315', // M# - tivra vermilion
  '#283593', // Pa - indigo
  '#6A1B9A', // d - komal violet
  '#AD1457', // Dha - rose
  '#558B2F', // n - komal olive
  '#C62828', // Ni - crimson
] as const;

export const SWARA_MAP: Record<SwaraId, SwaraDefinition> = {
  Rest: {
    id: 'Rest',
    semitoneOffset: null,
    octave: null,
    english: 'Rest',
    hindi: '—',
    numberLabel: '—',
    laneIndex: -1,
    color: '#64748B',
    holes: ['open', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Pause / Breathe',
  },
  LowerTivraMa: {
    id: 'LowerTivraMa',
    semitoneOffset: -6,
    octave: 'mandra',
    english: 'Ṃ#',
    hindi: 'म़#',
    numberLabel: '4̣#',
    laneIndex: 6,
    color: LANE_COLORS[6],
    holes: ['open', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Low gentle blow, all holes open',
  },
  LowerPa: {
    id: 'LowerPa',
    semitoneOffset: -5,
    octave: 'mandra',
    english: 'Pạ',
    hindi: 'प़',
    numberLabel: '5̣',
    laneIndex: 7,
    color: LANE_COLORS[7],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'closed'],
    breathHint: 'Gentle steady blow, all 6 holes closed',
  },
  LowerKomalDha: {
    id: 'LowerKomalDha',
    semitoneOffset: -4,
    octave: 'mandra',
    english: 'ḍ',
    hindi: 'ध़_',
    numberLabel: '6̣♭',
    laneIndex: 8,
    color: LANE_COLORS[8],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'half'],
    breathHint: 'Gentle blow, bottom hole half-open',
  },
  LowerDha: {
    id: 'LowerDha',
    semitoneOffset: -3,
    octave: 'mandra',
    english: 'Dhạ',
    hindi: 'ध़',
    numberLabel: '6̣',
    laneIndex: 9,
    color: LANE_COLORS[9],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'open'],
    breathHint: 'Gentle blow, bottom hole open',
  },
  LowerKomalNi: {
    id: 'LowerKomalNi',
    semitoneOffset: -2,
    octave: 'mandra',
    english: 'ṇ',
    hindi: 'नि़_',
    numberLabel: '7̣♭',
    laneIndex: 10,
    color: LANE_COLORS[10],
    holes: ['closed', 'closed', 'closed', 'closed', 'half', 'open'],
    breathHint: 'Gentle blow, holes 5 half, 6 open',
  },
  LowerNi: {
    id: 'LowerNi',
    semitoneOffset: -1,
    octave: 'mandra',
    english: 'Nị',
    hindi: 'नि़',
    numberLabel: '7̣',
    laneIndex: 11,
    color: LANE_COLORS[11],
    holes: ['closed', 'closed', 'closed', 'closed', 'open', 'open'],
    breathHint: 'Gentle blow, bottom 2 holes open',
  },
  MiddleSa: {
    id: 'MiddleSa',
    semitoneOffset: 0,
    octave: 'madhya',
    english: 'Sa',
    hindi: 'सा',
    numberLabel: '1',
    laneIndex: 0,
    color: LANE_COLORS[0],
    holes: ['closed', 'closed', 'closed', 'open', 'open', 'open'],
    breathHint: 'Balanced blow, top 3 closed, bottom 3 open',
  },
  MiddleKomalRe: {
    id: 'MiddleKomalRe',
    semitoneOffset: 1,
    octave: 'madhya',
    english: 'r',
    hindi: 'रे_',
    numberLabel: '2♭',
    laneIndex: 1,
    color: LANE_COLORS[1],
    holes: ['closed', 'closed', 'half', 'open', 'open', 'open'],
    breathHint: 'Top 2 closed, hole 3 half-open',
  },
  MiddleRe: {
    id: 'MiddleRe',
    semitoneOffset: 2,
    octave: 'madhya',
    english: 'Re',
    hindi: 'रे',
    numberLabel: '2',
    laneIndex: 2,
    color: LANE_COLORS[2],
    holes: ['closed', 'closed', 'open', 'open', 'open', 'open'],
    breathHint: 'Top 2 holes closed, bottom 4 open',
  },
  MiddleKomalGa: {
    id: 'MiddleKomalGa',
    semitoneOffset: 3,
    octave: 'madhya',
    english: 'g',
    hindi: 'गा_',
    numberLabel: '3♭',
    laneIndex: 3,
    color: LANE_COLORS[3],
    holes: ['closed', 'half', 'open', 'open', 'open', 'open'],
    breathHint: 'Hole 1 closed, hole 2 half-open',
  },
  MiddleGa: {
    id: 'MiddleGa',
    semitoneOffset: 4,
    octave: 'madhya',
    english: 'Ga',
    hindi: 'गा',
    numberLabel: '3',
    laneIndex: 4,
    color: LANE_COLORS[4],
    holes: ['closed', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Only top hole closed',
  },
  MiddleMa: {
    id: 'MiddleMa',
    semitoneOffset: 5,
    octave: 'madhya',
    english: 'Ma',
    hindi: 'म',
    numberLabel: '4',
    laneIndex: 5,
    color: LANE_COLORS[5],
    holes: ['half', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Top hole half-open, all others open',
  },
  MiddleTivraMa: {
    id: 'MiddleTivraMa',
    semitoneOffset: 6,
    octave: 'madhya',
    english: 'Ma#',
    hindi: 'म#',
    numberLabel: '4#',
    laneIndex: 6,
    color: LANE_COLORS[6],
    holes: ['open', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'All 6 holes open',
  },
  MiddlePa: {
    id: 'MiddlePa',
    semitoneOffset: 7,
    octave: 'madhya',
    english: 'Pa',
    hindi: 'प',
    numberLabel: '5',
    laneIndex: 7,
    color: LANE_COLORS[7],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'closed'],
    breathHint: 'Firm overblow, all 6 holes closed (or hole 1 open)',
  },
  MiddleKomalDha: {
    id: 'MiddleKomalDha',
    semitoneOffset: 8,
    octave: 'madhya',
    english: 'd',
    hindi: 'ध_',
    numberLabel: '6♭',
    laneIndex: 8,
    color: LANE_COLORS[8],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'half'],
    breathHint: 'Medium blow, hole 6 half-open',
  },
  MiddleDha: {
    id: 'MiddleDha',
    semitoneOffset: 9,
    octave: 'madhya',
    english: 'Dha',
    hindi: 'ध',
    numberLabel: '6',
    laneIndex: 9,
    color: LANE_COLORS[9],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'open'],
    breathHint: 'Medium blow, top 5 holes closed',
  },
  MiddleKomalNi: {
    id: 'MiddleKomalNi',
    semitoneOffset: 10,
    octave: 'madhya',
    english: 'n',
    hindi: 'नि_',
    numberLabel: '7♭',
    laneIndex: 10,
    color: LANE_COLORS[10],
    holes: ['closed', 'closed', 'closed', 'closed', 'half', 'open'],
    breathHint: 'Medium blow, hole 5 half-open',
  },
  MiddleNi: {
    id: 'MiddleNi',
    semitoneOffset: 11,
    octave: 'madhya',
    english: 'Ni',
    hindi: 'नि',
    numberLabel: '7',
    laneIndex: 11,
    color: LANE_COLORS[11],
    holes: ['closed', 'closed', 'closed', 'closed', 'open', 'open'],
    breathHint: 'Medium blow, top 4 holes closed',
  },
  HighSa: {
    id: 'HighSa',
    semitoneOffset: 12,
    octave: 'taar',
    english: "Sa'",
    hindi: 'सां',
    numberLabel: '8',
    laneIndex: 0,
    color: LANE_COLORS[0],
    holes: ['closed', 'closed', 'closed', 'open', 'open', 'open'],
    breathHint: 'Faster air stream (Taar octave), top 3 closed',
  },
  HighKomalRe: {
    id: 'HighKomalRe',
    semitoneOffset: 13,
    octave: 'taar',
    english: "r'",
    hindi: 'रें_',
    numberLabel: "2'♭",
    laneIndex: 1,
    color: LANE_COLORS[1],
    holes: ['closed', 'closed', 'half', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, hole 3 half-open',
  },
  HighRe: {
    id: 'HighRe',
    semitoneOffset: 14,
    octave: 'taar',
    english: "Re'",
    hindi: 'रें',
    numberLabel: "2'",
    laneIndex: 2,
    color: LANE_COLORS[2],
    holes: ['closed', 'closed', 'open', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, top 2 closed',
  },
  HighKomalGa: {
    id: 'HighKomalGa',
    semitoneOffset: 15,
    octave: 'taar',
    english: "g'",
    hindi: 'गां_',
    numberLabel: "3'♭",
    laneIndex: 3,
    color: LANE_COLORS[3],
    holes: ['closed', 'half', 'open', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, hole 2 half-open',
  },
  HighGa: {
    id: 'HighGa',
    semitoneOffset: 16,
    octave: 'taar',
    english: "Ga'",
    hindi: 'गां',
    numberLabel: "3'",
    laneIndex: 4,
    color: LANE_COLORS[4],
    holes: ['closed', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, only top hole closed',
  },
  HighMa: {
    id: 'HighMa',
    semitoneOffset: 17,
    octave: 'taar',
    english: "Ma'",
    hindi: 'मं',
    numberLabel: "4'",
    laneIndex: 5,
    color: LANE_COLORS[5],
    holes: ['half', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, hole 1 half-open',
  },
  HighTivraMa: {
    id: 'HighTivraMa',
    semitoneOffset: 18,
    octave: 'taar',
    english: "Ma'#",
    hindi: 'मं#',
    numberLabel: "4'#",
    laneIndex: 6,
    color: LANE_COLORS[6],
    holes: ['open', 'open', 'open', 'open', 'open', 'open'],
    breathHint: 'Taar octave blow, all holes open',
  },
  HighPa: {
    id: 'HighPa',
    semitoneOffset: 19,
    octave: 'taar',
    english: "Pa'",
    hindi: 'पं',
    numberLabel: "5'",
    laneIndex: 7,
    color: LANE_COLORS[7],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'closed'],
    breathHint: 'High octave blow, all 6 holes closed (or H1 open)',
  },
  HighKomalDha: {
    id: 'HighKomalDha',
    semitoneOffset: 20,
    octave: 'taar',
    english: "d'",
    hindi: 'धं_',
    numberLabel: "6'♭",
    laneIndex: 8,
    color: LANE_COLORS[8],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'half'],
    breathHint: 'High octave blow, hole 6 half-open',
  },
  HighDha: {
    id: 'HighDha',
    semitoneOffset: 21,
    octave: 'taar',
    english: "Dha'",
    hindi: 'धं',
    numberLabel: "6'",
    laneIndex: 9,
    color: LANE_COLORS[9],
    holes: ['closed', 'closed', 'closed', 'closed', 'closed', 'open'],
    breathHint: 'High octave blow, top 5 holes closed',
  },
  HighKomalNi: {
    id: 'HighKomalNi',
    semitoneOffset: 22,
    octave: 'taar',
    english: "n'",
    hindi: 'निं_',
    numberLabel: "7'♭",
    laneIndex: 10,
    color: LANE_COLORS[10],
    holes: ['closed', 'closed', 'closed', 'closed', 'half', 'open'],
    breathHint: 'High octave blow, hole 5 half-open',
  },
  HighNi: {
    id: 'HighNi',
    semitoneOffset: 23,
    octave: 'taar',
    english: "Ni'",
    hindi: 'निं',
    numberLabel: "7'",
    laneIndex: 11,
    color: LANE_COLORS[11],
    holes: ['closed', 'closed', 'closed', 'closed', 'open', 'open'],
    breathHint: 'High octave blow, top 4 holes closed',
  },
  DoubleHighSa: {
    id: 'DoubleHighSa',
    semitoneOffset: 24,
    octave: 'ati-taar',
    english: "Sa''",
    hindi: 'सांं',
    numberLabel: "8'",
    laneIndex: 0,
    color: LANE_COLORS[0],
    holes: ['closed', 'closed', 'closed', 'open', 'open', 'open'],
    breathHint: 'Ati-taar strong blow, top 3 closed',
  },
};

export function getScaleInfo(scaleId: FluteScaleId): FluteScaleInfo {
  return FLUTE_SCALES.find((s) => s.id === scaleId) ?? FLUTE_SCALES[5];
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function frequencyToMidiFloat(hz: number): number {
  return 69 + 12 * Math.log2(hz / 440);
}

export function midiToWesternName(midi: number): string {
  const rounded = Math.round(midi);
  const pc = ((rounded % 12) + 12) % 12;
  const octave = Math.floor(rounded / 12) - 1;
  return `${WESTERN_PITCH_NAMES[pc]}${octave}`;
}

/**
 * Returns the +/- 50 cent bucket bounds around any exact frequency,
 * matching the 100-cent semitone tolerance window model.
 */
export function getSemitoneToleranceBounds(centerHz: number): {
  lowerHz: number;
  upperHz: number;
  spanHz: number;
} {
  const ratio = Math.pow(2, 50 / 1200);
  const lowerHz = centerHz / ratio;
  const upperHz = centerHz * ratio;
  return {
    lowerHz,
    upperHz,
    spanHz: upperHz - lowerHz,
  };
}

export function getSwaraMidi(swara: SwaraId, scaleId: FluteScaleId): number | null {
  const def = SWARA_MAP[swara];
  if (def.semitoneOffset === null) return null;
  const scale = getScaleInfo(scaleId);
  return scale.saMidi + def.semitoneOffset;
}

export function getSwaraFrequency(swara: SwaraId, scaleId: FluteScaleId): number | null {
  const midi = getSwaraMidi(swara, scaleId);
  if (midi === null) return null;
  return midiToFrequency(midi);
}

export function formatSwaraLabel(
  swara: SwaraId,
  notationStyle: NotationStyle,
  scaleId: FluteScaleId
): string {
  const def = SWARA_MAP[swara];
  if (swara === 'Rest') return 'Rest';
  switch (notationStyle) {
    case 'english':
      return def.english;
    case 'hindi':
      return def.hindi;
    case 'number':
      return def.numberLabel;
    case 'western': {
      const midi = getSwaraMidi(swara, scaleId);
      return midi === null ? '—' : midiToWesternName(midi);
    }
  }
}

export function evaluatePitchAgainstTarget(
  detectedHz: number | null,
  targetHz: number | null,
  toleranceCents: number,
  octaveAgnostic: boolean
): PitchEvaluation {
  if (!detectedHz || detectedHz <= 0 || !targetHz || targetHz <= 0) {
    return {
      detectedHz: detectedHz ?? null,
      targetHz: targetHz ?? null,
      centsDiff: null,
      direction: 'silent',
      isInTune: false,
    };
  }

  let cents = 1200 * Math.log2(detectedHz / targetHz);
  if (octaveAgnostic) {
    // Fold into [-600, +600] cents so beginners blowing an octave higher/lower still get pitch-class feedback
    cents = ((cents + 600) % 1200 + 1200) % 1200 - 600;
  }

  const absCents = Math.abs(cents);
  let direction: PitchDirection = 'in-tune';
  if (absCents > toleranceCents) {
    direction = cents > 0 ? 'higher' : 'lower';
  }

  return {
    detectedHz,
    targetHz,
    centsDiff: Math.round(cents),
    direction,
    isInTune: absCents <= toleranceCents,
  };
}

export function describeClosestNote(hz: number, scaleId: FluteScaleId): {
  western: string;
  swaraEnglish: string;
  centsFromSemitone: number;
} {
  const midiFloat = frequencyToMidiFloat(hz);
  const nearestMidi = Math.round(midiFloat);
  const centsFromSemitone = Math.round((midiFloat - nearestMidi) * 100);
  const western = midiToWesternName(nearestMidi);

  const scale = getScaleInfo(scaleId);
  const rel = ((nearestMidi - scale.saMidi) % 12 + 12) % 12;
  const swaraByRel = ['Sa', 'r', 'Re', 'g', 'Ga', 'Ma', 'Ma#', 'Pa', 'd', 'Dha', 'n', 'Ni'] as const;

  return {
    western,
    swaraEnglish: swaraByRel[rel],
    centsFromSemitone,
  };
}
