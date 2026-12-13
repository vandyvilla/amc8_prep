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
    status: 'coming-soon',
    description: 'Fractions, ratios, percents, linear equations, distance-rate-time, sequences, and statistics.',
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
    status: 'coming-soon',
    description: 'Divisibility rules, prime factorization, divisors, GCD/LCM, remainders, and base numbers.',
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
    status: 'coming-soon',
    description: 'Systematic listing, permutations, combinations, Venn diagrams, charts, and logic puzzles.',
    examWeight: '~15–20% of AMC 8',
  },
];

// Roadmap topics for Coming Soon pillars so students see the complete 28-topic AMC 8 syllabus
export const UPCOMING_TOPICS = [
  // Arithmetic & Algebra (A1-A8)
  { id: 'A1', pillar: 'algebra', title: 'Fractions, Decimals & Percents', frequency: 'Very High', range: 'Q1–10', status: 'coming-soon', summary: 'Fast conversions, percent increase/decrease, and multi-step fraction word problems.' },
  { id: 'A2', pillar: 'algebra', title: 'Ratios, Proportions & Rates', frequency: 'Very High', range: 'Q1–15', status: 'coming-soon', summary: 'Scaling quantities, unit conversions, and proportional reasoning.' },
  { id: 'A3', pillar: 'algebra', title: 'Exponents & Square Roots', frequency: 'Medium', range: 'Q5–15', status: 'coming-soon', summary: 'Laws of exponents, scientific notation, and estimating radicals.' },
  { id: 'A4', pillar: 'algebra', title: 'Linear Equations & Systems', frequency: 'Very High', range: 'Q5–18', status: 'coming-soon', summary: 'Translating word problems into equations, substitution, and elimination.' },
  { id: 'A5', pillar: 'algebra', title: 'Distance-Rate-Time, Work & Mixtures', frequency: 'High', range: 'Q8–20', status: 'coming-soon', summary: 'Average speed, relative motion, combined work rates, and solution mixtures.' },
  { id: 'A6', pillar: 'algebra', title: 'Sequences & Patterns', frequency: 'High', range: 'Q10–22', status: 'coming-soon', summary: 'Arithmetic and geometric sequences, telescoping sums, and spotting repeating patterns.' },
  { id: 'A7', pillar: 'algebra', title: 'Inequalities & Absolute Value', frequency: 'Medium', range: 'Q10–20', status: 'coming-soon', summary: 'Bounding integer values and solving linear inequalities.' },
  { id: 'A8', pillar: 'algebra', title: 'Mean, Median, Mode & Range', frequency: 'High', range: 'Q5–18', status: 'coming-soon', summary: 'Weighted averages, effect of adding/removing data points, and optimizing medians.' },

  // Number Theory (N1-N6)
  { id: 'N1', pillar: 'number-theory', title: 'Divisibility Rules', frequency: 'Very High', range: 'Q5–18', status: 'coming-soon', summary: 'Fast divisibility tests for 2, 3, 4, 5, 8, 9, 10, and 11.' },
  { id: 'N2', pillar: 'number-theory', title: 'Primes & Prime Factorization', frequency: 'Very High', range: 'Q8–22', status: 'coming-soon', summary: 'Fundamental Theorem of Arithmetic, factor trees, and perfect squares/cubes.' },
  { id: 'N3', pillar: 'number-theory', title: 'Number & Sum of Divisors', frequency: 'High', range: 'Q12–23', status: 'coming-soon', summary: 'Using prime exponents to count factors quickly and find odd/even divisor counts.' },
  { id: 'N4', pillar: 'number-theory', title: 'GCD & LCM', frequency: 'High', range: 'Q8–20', status: 'coming-soon', summary: 'Finding greatest common divisors, least common multiples, and using GCD × LCM = a × b.' },
  { id: 'N5', pillar: 'number-theory', title: 'Remainders & Units Digits', frequency: 'High', range: 'Q12–24', status: 'coming-soon', summary: 'Modular arithmetic basics, cyclic patterns of last digits, and calendar/clock math.' },
  { id: 'N6', pillar: 'number-theory', title: 'Base Numbers & Place Value', frequency: 'Medium', range: 'Q15–25', status: 'coming-soon', summary: 'Expanded form of base-10 numbers, digit puzzles, and converting between bases.' },

  // Counting & Logic (C1-C3, L1)
  { id: 'C1', pillar: 'counting-logic', title: 'Casework & Systematic Listing', frequency: 'Very High', range: 'Q5–20', status: 'coming-soon', summary: 'Breaking counting problems into non-overlapping cases without missing or double-counting.' },
  { id: 'C2', pillar: 'counting-logic', title: 'Permutations & Combinations', frequency: 'Very High', range: 'Q10–23', status: 'coming-soon', summary: 'Multiplication principle, factorials, nCr, arrangements with repeats, and path counting.' },
  { id: 'C3', pillar: 'counting-logic', title: 'Principle of Inclusion-Exclusion (Venn)', frequency: 'Medium-High', range: 'Q10–22', status: 'coming-soon', summary: 'Counting overlapping sets cleanly using 2-set and 3-set Venn diagrams.' },
  { id: 'L1', pillar: 'counting-logic', title: 'Charts, Logic Puzzles & Pigeonhole', frequency: 'High', range: 'Q1–18', status: 'coming-soon', summary: 'Interpreting bar/line/pie graphs, truth-tellers, and worst-case Pigeonhole Principle.' },
];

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
