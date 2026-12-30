// Full AMC 8 Curriculum Roadmap (5 Pillars, 28 Core Knowledge Points)
// Geometry (G1-G7) and Probability (P1-P5) are fully interactive.
// Other modules are ready to be populated using the same schema.

export const PILLARS = [
  {
    id: 'geometry',
    name: 'Geometry',
    shortName: 'Geometry',
    icon: '📐',
    color: '#4F46E5',
    bgLight: '#EEF2FF',
    borderLight: '#C7D2FE',
    status: 'live',
    description: 'Master angles, triangles, area tricks, similarity, circles, 3D solids, and coordinate grids.',
    examWeight: '~25–30% of AMC 8',
  },
  {
    id: 'probability',
    name: 'Probability',
    shortName: 'Probability',
    icon: '🎲',
    color: '#0D9488',
    bgLight: '#F0FDFA',
    borderLight: '#99F6E4',
    status: 'live',
    description: 'Conquer sample spaces, compound events, complementary probability, geometric probability, and casework.',
    examWeight: '~12–16% of AMC 8',
  },
  {
    id: 'algebra',
    name: 'Arithmetic & Algebra',
    shortName: 'Algebra',
    icon: '🧮',
    color: '#D97706',
    bgLight: '#FFFBEB',
    borderLight: '#FDE68A',
    status: 'live',
    description: 'Fractions, ratios, percents, exponents, linear equations, speed/work, sequences, inequalities, and statistics.',
    examWeight: '~25–30% of AMC 8',
  },
  {
    id: 'number-theory',
    name: 'Number Theory',
    shortName: 'Number Theory',
    icon: '🔢',
    color: '#7C3AED',
    bgLight: '#F5F3FF',
    borderLight: '#DDD6FE',
    status: 'live',
    description: 'Divisibility rules, prime factorization, divisors, GCD/LCM, remainders, units digits, and base numbers.',
    examWeight: '~15–20% of AMC 8',
  },
  {
    id: 'counting-logic',
    name: 'Counting & Logic',
    shortName: 'Counting & Logic',
    icon: '🧩',
    color: '#E11D48',
    bgLight: '#FFF1F2',
    borderLight: '#FECDD3',
    status: 'live',
    description: 'Systematic casework, permutations, combinations, Venn diagrams, charts, and Pigeonhole logic puzzles.',
    examWeight: '~15–20% of AMC 8',
  },
];

// All 5 pillars (30 topics) are now 100% live!
export const UPCOMING_TOPICS = [];

export const FREE_RESOURCE_HUB = [
  {
    name: 'OmegaLearn — AMC 8 Fundamentals',
    type: 'Free YouTube Course',
    url: 'https://www.youtube.com/playlist?list=PLT9bNzqjDoMmMNsMAJ3g7C4ptRnPMMrpT',
    description: 'Structured video lessons specifically tailored for AMC 8 fundamentals.',
  },
  {
    name: 'OmegaLearn — Mastering AMC 8 (Advanced)',
    type: 'Free YouTube Course',
    url: 'https://www.youtube.com/playlist?list=PLT9bNzqjDoMmjM-PFJktrlab4-bkWwFMP',
    description: 'Deep-dive competition strategies for Honor Roll & Distinction scores.',
  },
  {
    name: 'Mastering AMC 8 Free Textbook (PDF)',
    type: 'Free eBook',
    url: 'https://www.omegalearn.org/mastering-amc8',
    description: '140+ page free competition math textbook with formulas and worked examples.',
  },
  {
    name: 'AoPS Wiki — All Past AMC 8 Problems',
    type: 'Free Problem Archive',
    url: 'https://artofproblemsolving.com/wiki/index.php/AMC_8_Problems_and_Solutions',
    description: 'Every AMC 8 exam from 1985 to present with multiple community solutions.',
  },
  {
    name: 'AoPS Alcumus',
    type: 'Free Adaptive Practice',
    url: 'https://artofproblemsolving.com/alcumus',
    description: 'Adaptive online problem-solving system by topic (Geometry, Counting & Probability).',
  },
  {
    name: 'Khan Academy — 8th Grade & Geometry',
    type: 'Free Foundations',
    url: 'https://www.khanacademy.org/math/cc-eighth-grade-math',
    description: 'Interactive practice for building rock-solid middle school math fundamentals.',
  },
];
