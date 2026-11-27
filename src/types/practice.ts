export type FluteScaleId =
  | 'Base G'
  | 'Base G#'
  | 'Base A'
  | 'Base A#'
  | 'Base B'
  | 'Middle C (Default)'
  | 'Middle C#'
  | 'Middle D'
  | 'Middle D#'
  | 'Middle E'
  | 'Middle F'
  | 'Middle F#'
  | 'Middle G';

export type NotationStyle = 'english' | 'hindi' | 'number' | 'western';

export type SwaraId =
  | 'Rest'
  | 'LowerTivraMa'
  | 'LowerPa'
  | 'LowerKomalDha'
  | 'LowerDha'
  | 'LowerKomalNi'
  | 'LowerNi'
  | 'MiddleSa'
  | 'MiddleKomalRe'
  | 'MiddleRe'
  | 'MiddleKomalGa'
  | 'MiddleGa'
  | 'MiddleMa'
  | 'MiddleTivraMa'
  | 'MiddlePa'
  | 'MiddleKomalDha'
  | 'MiddleDha'
  | 'MiddleKomalNi'
  | 'MiddleNi'
  | 'HighSa'
  | 'HighKomalRe'
  | 'HighRe'
  | 'HighKomalGa'
  | 'HighGa'
  | 'HighMa'
  | 'HighTivraMa'
  | 'HighPa'
  | 'HighKomalDha'
  | 'HighDha'
  | 'HighKomalNi'
  | 'HighNi'
  | 'DoubleHighSa';

export type RhythmicValue =
  | 'Whole'
  | 'DottedHalf'
  | 'Half'
  | 'DottedQuarter'
  | 'Quarter'
  | 'DottedEighth'
  | 'Eighth'
  | 'Sixteenth';

export type BarType = 'music' | 'detection';

export type HoleState = 'closed' | 'half' | 'open';

export type OctaveRegister = 'mandra' | 'madhya' | 'taar' | 'ati-taar';

export interface PracticeNote {
  swara: SwaraId;
  rhythm: RhythmicValue;
}

export interface PracticeBar {
  id: string;
  barType: BarType;
  label: string;
  countdownBeats: number;
  backgroundDrone: boolean;
  notes: PracticeNote[];
}

export interface PracticeRound {
  roundNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  defaultBpm: number;
  beatsPerBar: number;
  bars: PracticeBar[];
}

export type ExerciseCategory =
  | 'All'
  | 'Fundamentals'
  | 'Alankars'
  | 'Octave Jumps'
  | 'Raag Bhopali'
  | 'Songs';

export interface PracticeExercise {
  id: string;
  index: number;
  sceneBase: string;
  highlightKey: string;
  title: string;
  subtitle: string;
  category: Exclude<ExerciseCategory, 'All'>;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rounds: [PracticeRound, PracticeRound, PracticeRound];
}

export type NoteOutcome = 'pending' | 'active' | 'great' | 'incorrect' | 'missed';

export type PitchDirection = 'in-tune' | 'higher' | 'lower' | 'silent';

export interface PitchEvaluation {
  detectedHz: number | null;
  targetHz: number | null;
  centsDiff: number | null;
  direction: PitchDirection;
  isInTune: boolean;
}

export interface ExerciseCompletionRecord {
  completed: boolean;
  completedRounds: number[];
  bestAccuracyPercent: number;
  lastPracticedAt?: string;
}

export interface PracticePreferences {
  selectedScale: FluteScaleId;
  notationStyle: NotationStyle;
  leftHanded: boolean;
  beatSoundEnabled: boolean;
  droneEnabled: boolean;
  loopCount: number;
  hideInstructions: boolean;
  octaveAgnostic: boolean;
  toleranceCents: number;
}

export interface PracticeStoreState {
  preferences: PracticePreferences;
  progress: Record<string, ExerciseCompletionRecord>;
}
