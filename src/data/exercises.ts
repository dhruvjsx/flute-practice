import { PracticeBar, PracticeExercise, PracticeNote, PracticeRound, RhythmicValue, SwaraId } from '../types/practice';

function n(swara: SwaraId, rhythm: RhythmicValue = 'Quarter'): PracticeNote {
  return { swara, rhythm };
}

function callAndResponseBars(
  prefix: string,
  phrases: { label: string; notes: PracticeNote[]; countdown?: number }[]
): PracticeBar[] {
  const bars: PracticeBar[] = [];
  phrases.forEach((phrase, idx) => {
    bars.push({
      id: `${prefix}_listen_${idx}`,
      barType: 'music',
      label: `Listen: ${phrase.label}`,
      countdownBeats: 0,
      backgroundDrone: true,
      notes: phrase.notes,
    });
    bars.push({
      id: `${prefix}_play_${idx}`,
      barType: 'detection',
      label: `Your Turn: ${phrase.label}`,
      countdownBeats: phrase.countdown ?? 4,
      backgroundDrone: true,
      notes: phrase.notes,
    });
  });
  return bars;
}

function makeThreeRounds(
  id: string,
  baseBpm: number,
  r1Phrases: { label: string; notes: PracticeNote[]; countdown?: number }[],
  r2Phrases: { label: string; notes: PracticeNote[]; countdown?: number }[],
  r3Notes: PracticeNote[]
): [PracticeRound, PracticeRound, PracticeRound] {
  return [
    {
      roundNumber: 1,
      title: "Round 1 : Let's Begin!",
      subtitle: 'Listen to the reference notes, then play them back cleanly on the playline.',
      defaultBpm: baseBpm,
      beatsPerBar: 4,
      bars: callAndResponseBars(`${id}_r1`, r1Phrases),
    },
    {
      roundNumber: 2,
      title: 'Round 2 : Listen and Try',
      subtitle: 'Connect longer phrases with steady breath control.',
      defaultBpm: Math.min(120, baseBpm + 12),
      beatsPerBar: 4,
      bars: callAndResponseBars(`${id}_r2`, r2Phrases),
    },
    {
      roundNumber: 3,
      title: 'Round 3 : Full Flow Checkpoint',
      subtitle: 'Play the complete exercise in one continuous performance to earn mastery.',
      defaultBpm: Math.min(130, baseBpm + 20),
      beatsPerBar: 4,
      bars: [
        {
          id: `${id}_r3_play`,
          barType: 'detection',
          label: 'Full Performance',
          countdownBeats: 4,
          backgroundDrone: true,
          notes: r3Notes,
        },
      ],
    },
  ];
}

export const PRACTICE_EXERCISES: PracticeExercise[] = [
  {
    id: 'sargam_0',
    index: 0,
    sceneBase: 'Sargam0round1',
    highlightKey: 'highlightPracticeCard0',
    title: 'Producing Sound from the Flute',
    subtitle: 'Steady embouchure & sustained Sa',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's0',
      55,
      [
        { label: 'Hold Sa (2 beats)', notes: [n('MiddleSa', 'Half'), n('Rest', 'Half')] },
        { label: 'Hold Sa (4 beats)', notes: [n('MiddleSa', 'Whole')] },
      ],
      [
        { label: 'Two Steady Breaths', notes: [n('MiddleSa', 'Half'), n('Rest', 'Quarter'), n('MiddleSa', 'Half')] },
      ],
      [n('MiddleSa', 'Whole'), n('Rest', 'Half'), n('MiddleSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_1',
    index: 1,
    sceneBase: 'Sargam1round1',
    highlightKey: 'highlightPracticeCard1',
    title: 'Sa-Re Exercise',
    subtitle: 'Smooth transition between 3 and 2 holes closed',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's1',
      60,
      [
        { label: 'Sa - Re - Sa', notes: [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Whole')] },
      ],
      [
        { label: 'Sa Re Sa Re Sa', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleSa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
      ],
      [n('MiddleSa'), n('MiddleRe'), n('MiddleSa'), n('MiddleRe'), n('MiddleSa'), n('MiddleRe'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_2',
    index: 2,
    sceneBase: 'Sargam2round1',
    highlightKey: 'highlightPracticeCard2',
    title: 'Long Notes (Ascending)',
    subtitle: 'Aroha: Sa Re Ga Ma Pa Dha Ni Sa\'',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's2',
      56,
      [
        { label: 'Lower Half (Sa-Ma)', notes: [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleGa', 'Half'), n('MiddleMa', 'Half')] },
        { label: 'Upper Half (Pa-Sa\')', notes: [n('MiddlePa', 'Half'), n('MiddleDha', 'Half'), n('MiddleNi', 'Half'), n('HighSa', 'Half')] },
      ],
      [
        { label: 'Full Aroha (Half Notes)', notes: [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleGa', 'Half'), n('MiddleMa', 'Half'), n('MiddlePa', 'Half'), n('MiddleDha', 'Half'), n('MiddleNi', 'Half'), n('HighSa', 'Half')] },
      ],
      [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleGa', 'Half'), n('MiddleMa', 'Half'), n('MiddlePa', 'Half'), n('MiddleDha', 'Half'), n('MiddleNi', 'Half'), n('HighSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_3',
    index: 3,
    sceneBase: 'Sargam3round1',
    highlightKey: 'highlightPracticeCard3',
    title: 'Long Notes (Descending)',
    subtitle: 'Avaroha: Sa\' Ni Dha Pa Ma Ga Re Sa',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's3',
      56,
      [
        { label: 'Upper Half (Sa\'-Pa)', notes: [n('HighSa', 'Half'), n('MiddleNi', 'Half'), n('MiddleDha', 'Half'), n('MiddlePa', 'Half')] },
        { label: 'Lower Half (Ma-Sa)', notes: [n('MiddleMa', 'Half'), n('MiddleGa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Half')] },
      ],
      [
        { label: 'Full Avaroha (Half Notes)', notes: [n('HighSa', 'Half'), n('MiddleNi', 'Half'), n('MiddleDha', 'Half'), n('MiddlePa', 'Half'), n('MiddleMa', 'Half'), n('MiddleGa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Half')] },
      ],
      [n('HighSa', 'Half'), n('MiddleNi', 'Half'), n('MiddleDha', 'Half'), n('MiddlePa', 'Half'), n('MiddleMa', 'Half'), n('MiddleGa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_4',
    index: 4,
    sceneBase: 'Sargam4round1',
    highlightKey: 'highlightPracticeCard4',
    title: 'Sa Re, Re Ga ... (Ascending)',
    subtitle: '2-note step-up alankar across the octave',
    category: 'Alankars',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's4',
      64,
      [
        { label: 'Sa Re, Re Ga, Ga Ma, Ma Pa', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleRe'), n('MiddleGa'), n('MiddleGa'), n('MiddleMa'), n('MiddleMa'), n('MiddlePa')] },
        { label: 'Pa Dha, Dha Ni, Ni Sa\'', notes: [n('MiddlePa'), n('MiddleDha'), n('MiddleDha'), n('MiddleNi'), n('MiddleNi'), n('HighSa')] },
      ],
      [
        { label: 'Full 2-Note Alankar', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleRe'), n('MiddleGa'), n('MiddleGa'), n('MiddleMa'), n('MiddleMa'), n('MiddlePa'), n('MiddlePa'), n('MiddleDha'), n('MiddleDha'), n('MiddleNi'), n('MiddleNi'), n('HighSa')] },
      ],
      [n('MiddleSa'), n('MiddleRe'), n('MiddleRe'), n('MiddleGa'), n('MiddleGa'), n('MiddleMa'), n('MiddleMa'), n('MiddlePa'), n('MiddlePa'), n('MiddleDha'), n('MiddleDha'), n('MiddleNi'), n('MiddleNi'), n('HighSa', 'Half')]
    ),
  },
  {
    id: 'sargam_5',
    index: 5,
    sceneBase: 'Sargam5round1',
    highlightKey: 'highlightPracticeCard5',
    title: 'Sa Ni, Ni Dha ... (Descending)',
    subtitle: '2-note step-down alankar from Taar Sa',
    category: 'Alankars',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's5',
      64,
      [
        { label: 'Sa\' Ni, Ni Dha, Dha Pa, Pa Ma', notes: [n('HighSa'), n('MiddleNi'), n('MiddleNi'), n('MiddleDha'), n('MiddleDha'), n('MiddlePa'), n('MiddlePa'), n('MiddleMa')] },
        { label: 'Ma Ga, Ga Re, Re Sa', notes: [n('MiddleMa'), n('MiddleGa'), n('MiddleGa'), n('MiddleRe'), n('MiddleRe'), n('MiddleSa')] },
      ],
      [
        { label: 'Full Descending Pairs', notes: [n('HighSa'), n('MiddleNi'), n('MiddleNi'), n('MiddleDha'), n('MiddleDha'), n('MiddlePa'), n('MiddlePa'), n('MiddleMa'), n('MiddleMa'), n('MiddleGa'), n('MiddleGa'), n('MiddleRe'), n('MiddleRe'), n('MiddleSa')] },
      ],
      [n('HighSa'), n('MiddleNi'), n('MiddleNi'), n('MiddleDha'), n('MiddleDha'), n('MiddlePa'), n('MiddlePa'), n('MiddleMa'), n('MiddleMa'), n('MiddleGa'), n('MiddleGa'), n('MiddleRe'), n('MiddleRe'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_6',
    index: 6,
    sceneBase: 'Sargam6round1',
    highlightKey: 'highlightPracticeCard6',
    title: 'Sa Re Ga, Re Ga Ma (Ascending)',
    subtitle: '3-note triplet alankar (123, 234, 345...)',
    category: 'Alankars',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's6',
      66,
      [
        { label: 'Sa Re Ga, Re Ga Ma, Ga Ma Pa', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddlePa')] },
        { label: 'Ma Pa Dha, Pa Dha Ni, Dha Ni Sa\'', notes: [n('MiddleMa'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('HighSa')] },
      ],
      [
        { label: 'Continuous 3-Note Ascent', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddlePa'), n('MiddleMa'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('HighSa')] },
      ],
      [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddlePa'), n('MiddleMa'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('HighSa', 'Half')]
    ),
  },
  {
    id: 'sargam_7',
    index: 7,
    sceneBase: 'Sargam7round1',
    highlightKey: 'highlightPracticeCard7',
    title: 'Sa Ni Dha, Ni Dha Pa (Descending)',
    subtitle: '3-note descending alankar (876, 765, 654...)',
    category: 'Alankars',
    difficulty: 'Beginner',
    rounds: makeThreeRounds(
      's7',
      66,
      [
        { label: 'Sa\' Ni Dha, Ni Dha Pa, Dha Pa Ma', notes: [n('HighSa'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleMa')] },
        { label: 'Pa Ma Ga, Ma Ga Re, Ga Re Sa', notes: [n('MiddlePa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa')] },
      ],
      [
        { label: 'Continuous 3-Note Descent', notes: [n('HighSa'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleMa'), n('MiddlePa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa')] },
      ],
      [n('HighSa'), n('MiddleNi'), n('MiddleDha'), n('MiddleNi'), n('MiddleDha'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleMa'), n('MiddlePa'), n('MiddleMa'), n('MiddleGa'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_8',
    index: 8,
    sceneBase: 'Sargam8round1',
    highlightKey: 'highlightPracticeCard8',
    title: 'Sa Ma, Re Pa ... (Ascending)',
    subtitle: '4th-interval leaps for finger coordination',
    category: 'Alankars',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's8',
      64,
      [
        { label: 'Sa Ma, Re Pa, Ga Dha', notes: [n('MiddleSa'), n('MiddleMa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha')] },
        { label: 'Ma Ni, Pa Sa\'', notes: [n('MiddleMa'), n('MiddleNi'), n('MiddlePa'), n('HighSa')] },
      ],
      [
        { label: 'Full Ascending Leaps', notes: [n('MiddleSa'), n('MiddleMa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddleMa'), n('MiddleNi'), n('MiddlePa'), n('HighSa')] },
      ],
      [n('MiddleSa'), n('MiddleMa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddleMa'), n('MiddleNi'), n('MiddlePa'), n('HighSa', 'Half')]
    ),
  },
  {
    id: 'sargam_9',
    index: 9,
    sceneBase: 'Sargam9round1',
    highlightKey: 'highlightPracticeCard9',
    title: 'Sa Pa, Ni Ma ... (Descending)',
    subtitle: 'Descending 4th-interval leaps (Sa\' Pa, Ni Ma, Dha Ga...)',
    category: 'Alankars',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's9',
      64,
      [
        { label: 'Sa\' Pa, Ni Ma, Dha Ga', notes: [n('HighSa'), n('MiddlePa'), n('MiddleNi'), n('MiddleMa'), n('MiddleDha'), n('MiddleGa')] },
        { label: 'Pa Re, Ma Sa', notes: [n('MiddlePa'), n('MiddleRe'), n('MiddleMa'), n('MiddleSa')] },
      ],
      [
        { label: 'Full Descending Leaps', notes: [n('HighSa'), n('MiddlePa'), n('MiddleNi'), n('MiddleMa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleMa'), n('MiddleSa')] },
      ],
      [n('HighSa'), n('MiddlePa'), n('MiddleNi'), n('MiddleMa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleMa'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_10',
    index: 10,
    sceneBase: 'Sargam10round1',
    highlightKey: 'highlightPracticeCard10',
    title: 'Octave Jump (Ascending)',
    subtitle: 'Blowing precision from Madhya to Taar register',
    category: 'Octave Jumps',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's10',
      60,
      [
        { label: 'Sa -> Sa\' & Re -> Re\'', notes: [n('MiddleSa', 'Half'), n('HighSa', 'Half'), n('MiddleRe', 'Half'), n('HighRe', 'Half')] },
        { label: 'Ga -> Ga\' & Pa -> Pa\'', notes: [n('MiddleGa', 'Half'), n('HighGa', 'Half'), n('MiddlePa', 'Half'), n('HighPa', 'Half')] },
      ],
      [
        { label: 'Octave Jumps Sa to Pa', notes: [n('MiddleSa'), n('HighSa'), n('MiddleRe'), n('HighRe'), n('MiddleGa'), n('HighGa'), n('MiddleMa'), n('HighMa'), n('MiddlePa'), n('HighPa')] },
      ],
      [n('MiddleSa'), n('HighSa'), n('MiddleRe'), n('HighRe'), n('MiddleGa'), n('HighGa'), n('MiddleMa'), n('HighMa'), n('MiddlePa'), n('HighPa', 'Half')]
    ),
  },
  {
    id: 'sargam_11',
    index: 11,
    sceneBase: 'Sargam11round1',
    highlightKey: 'highlightPracticeCard11',
    title: 'Octave Jump (Descending)',
    subtitle: 'Softening air stream from Taar back to Madhya',
    category: 'Octave Jumps',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's11',
      60,
      [
        { label: 'Pa\' -> Pa & Ma\' -> Ma', notes: [n('HighPa', 'Half'), n('MiddlePa', 'Half'), n('HighMa', 'Half'), n('MiddleMa', 'Half')] },
        { label: 'Ga\' -> Ga & Sa\' -> Sa', notes: [n('HighGa', 'Half'), n('MiddleGa', 'Half'), n('HighSa', 'Half'), n('MiddleSa', 'Half')] },
      ],
      [
        { label: 'Octave Drop Pa to Sa', notes: [n('HighPa'), n('MiddlePa'), n('HighMa'), n('MiddleMa'), n('HighGa'), n('MiddleGa'), n('HighRe'), n('MiddleRe'), n('HighSa'), n('MiddleSa')] },
      ],
      [n('HighPa'), n('MiddlePa'), n('HighMa'), n('MiddleMa'), n('HighGa'), n('MiddleGa'), n('HighRe'), n('MiddleRe'), n('HighSa'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_12',
    index: 12,
    sceneBase: 'Sargam12round1',
    highlightKey: 'highlightPracticeCard12',
    title: 'Intro Raag Bhopali (Ascending)',
    subtitle: 'Pentatonic scale: Sa Re Ga Pa Dha Sa\' (no Ma, no Ni)',
    category: 'Raag Bhopali',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's12',
      60,
      [
        { label: 'Sa Re Ga', notes: [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleGa', 'Whole')] },
        { label: 'Pa Dha Sa\'', notes: [n('MiddlePa', 'Half'), n('MiddleDha', 'Half'), n('HighSa', 'Whole')] },
      ],
      [
        { label: 'Bhopali Aroha', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddlePa'), n('MiddleDha'), n('HighSa', 'Half')] },
      ],
      [n('MiddleSa', 'Half'), n('MiddleRe', 'Half'), n('MiddleGa', 'Half'), n('MiddlePa', 'Half'), n('MiddleDha', 'Half'), n('HighSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_13',
    index: 13,
    sceneBase: 'Sargam13round1',
    highlightKey: 'highlightPracticeCard13',
    title: 'Raag Bhopali (Descending)',
    subtitle: 'Avaroha: Sa\' Dha Pa Ga Re Sa',
    category: 'Raag Bhopali',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's13',
      60,
      [
        { label: 'Sa\' Dha Pa', notes: [n('HighSa', 'Half'), n('MiddleDha', 'Half'), n('MiddlePa', 'Whole')] },
        { label: 'Ga Re Sa', notes: [n('MiddleGa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Whole')] },
      ],
      [
        { label: 'Bhopali Avaroha', notes: [n('HighSa'), n('MiddleDha'), n('MiddlePa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
      ],
      [n('HighSa', 'Half'), n('MiddleDha', 'Half'), n('MiddlePa', 'Half'), n('MiddleGa', 'Half'), n('MiddleRe', 'Half'), n('MiddleSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_14',
    index: 14,
    sceneBase: 'Sargam14round1',
    highlightKey: 'highlightPracticeCard14',
    title: 'Bhopali - Sa Ga, Re Pa ...',
    subtitle: 'Ascending pentatonic thirds in Raag Bhopali',
    category: 'Raag Bhopali',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's14',
      66,
      [
        { label: 'Sa Ga, Re Pa', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa')] },
        { label: 'Ga Dha, Pa Sa\'', notes: [n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa')] },
      ],
      [
        { label: 'Full Bhopali Ascent', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa')] },
      ],
      [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa', 'Half')]
    ),
  },
  {
    id: 'sargam_15',
    index: 15,
    sceneBase: 'Sargam15round1',
    highlightKey: 'highlightPracticeCard15',
    title: 'Bhopali - Sa Pa, Dha Ga ...',
    subtitle: 'Descending pentatonic thirds in Raag Bhopali',
    category: 'Raag Bhopali',
    difficulty: 'Intermediate',
    rounds: makeThreeRounds(
      's15',
      66,
      [
        { label: 'Sa\' Pa, Dha Ga', notes: [n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa')] },
        { label: 'Pa Re, Ga Sa', notes: [n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa')] },
      ],
      [
        { label: 'Full Bhopali Descent', notes: [n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa')] },
      ],
      [n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_16',
    index: 16,
    sceneBase: 'Sargam16round1',
    highlightKey: 'highlightPracticeCard16',
    title: 'Bhopali - Full Combination',
    subtitle: 'Sa Ga, Re Pa ... followed by Sa\' Pa, Dha Ga ...',
    category: 'Raag Bhopali',
    difficulty: 'Advanced',
    rounds: makeThreeRounds(
      's16',
      70,
      [
        { label: 'Ascent Pattern', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa')] },
        { label: 'Descent Pattern', notes: [n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa')] },
      ],
      [
        { label: 'Combined Cycle', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa'), n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa')] },
      ],
      [n('MiddleSa'), n('MiddleGa'), n('MiddleRe'), n('MiddlePa'), n('MiddleGa'), n('MiddleDha'), n('MiddlePa'), n('HighSa'), n('HighSa'), n('MiddlePa'), n('MiddleDha'), n('MiddleGa'), n('MiddlePa'), n('MiddleRe'), n('MiddleGa'), n('MiddleSa', 'Half')]
    ),
  },
  {
    id: 'sargam_17',
    index: 17,
    sceneBase: 'Sargam17round1',
    highlightKey: 'highlightPracticeCard17',
    title: 'Sa Re Ke Sa Re (Song)',
    subtitle: 'Classic melodic phrase using Lower Pa, Dha, Ni & Madhya Sa-Re',
    category: 'Songs',
    difficulty: 'Advanced',
    rounds: makeThreeRounds(
      's17',
      72,
      [
        { label: 'Phrase 1', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
        { label: 'Phrase 2 (Lower)', notes: [n('LowerPa'), n('LowerDha'), n('LowerNi'), n('MiddleSa', 'Half')] },
      ],
      [
        { label: 'Main Hook', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa'), n('LowerNi'), n('MiddleSa', 'Half')] },
      ],
      [n('MiddleSa'), n('MiddleRe'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half'), n('LowerPa'), n('LowerDha'), n('LowerNi'), n('MiddleSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_18',
    index: 18,
    sceneBase: 'Sargam18round1',
    highlightKey: 'highlightPracticeCard18',
    title: 'Kal Ho Na Ho (Song)',
    subtitle: 'Lyrical phrasing across Ga Ma Pa Dha',
    category: 'Songs',
    difficulty: 'Advanced',
    rounds: makeThreeRounds(
      's18',
      68,
      [
        { label: 'Opening Line', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa', 'Half'), n('MiddleMa'), n('MiddleGa', 'Half')] },
        { label: 'Rising Answer', notes: [n('MiddleRe'), n('MiddleGa'), n('MiddlePa', 'Half'), n('MiddleMa'), n('MiddleGa', 'Half')] },
      ],
      [
        { label: 'Full Chorus Phrase', notes: [n('MiddleSa'), n('MiddleRe'), n('MiddleGa', 'Half'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
      ],
      [n('MiddleSa'), n('MiddleRe'), n('MiddleGa', 'Half'), n('MiddleMa'), n('MiddleGa', 'Half'), n('MiddleRe'), n('MiddleGa'), n('MiddlePa', 'Half'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Whole')]
    ),
  },
  {
    id: 'sargam_19',
    index: 19,
    sceneBase: 'Sargam19round1',
    highlightKey: 'highlightPracticeCard19',
    title: 'Chhookar Mere Manko (Song)',
    subtitle: 'Expressive melody with Mandra Pa-Dha-Ni & Madhya swaras',
    category: 'Songs',
    difficulty: 'Advanced',
    rounds: makeThreeRounds(
      's19',
      68,
      [
        { label: 'Intro Call', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddlePa', 'Half'), n('MiddleDha'), n('MiddlePa', 'Half')] },
        { label: 'Resolution', notes: [n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
      ],
      [
        { label: 'Melodic Refrain', notes: [n('MiddleSa'), n('MiddleGa'), n('MiddlePa'), n('MiddleDha'), n('MiddlePa'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Half')] },
      ],
      [n('MiddleSa'), n('MiddleGa'), n('MiddlePa', 'Half'), n('MiddleDha'), n('MiddlePa'), n('MiddleMa'), n('MiddleGa'), n('MiddleRe'), n('MiddleSa', 'Whole')]
    ),
  },
];
