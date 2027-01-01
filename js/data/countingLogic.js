// Counting & Logic Module (C1 - C3, L1) — Full AoPS-Aligned Free Curriculum + Past AMC 8 & Practice Bank

export const COUNTING_LOGIC_TOPICS = [
  {
    id: 'C1',
    pillar: 'counting-logic',
    title: 'Casework & Systematic Listing',
    frequency: 'Very High',
    range: 'Q5–21',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Casework',
    summary: 'Master AoPS Casework Counting: choosing the most restrictive item first, organizing disjoint cases, and avoiding double-counting.',
    sublessons: [
      {
        title: '1. The Golden Rule of Casework: Start with the Most Restrictive Element',
        aopsVideoTitle: 'AoPS: Casework Counting Part 1',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=HRjn9BcWHbA',
        explanation: 'Whenever a counting problem has conditions (like dividing {1..9} into 3 equal-sum groups in 2023 #21, or making change with coins), DO NOT list randomly! Always split into mutually exclusive cases based on the LARGEST or MOST RESTRICTIVE element first (e.g., where does 9 go? Or how many quarters are used?). That shrinks the remaining choices immediately!',
        keyTakeaway: 'Pick the BIGGEST / most restricted element first → split into disjoint cases → count cleanly → sum!',
      },
      {
        title: '2. Constructive Counting & Organized Tables',
        aopsVideoTitle: 'AoPS: Casework Counting & Systematic Listing',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=HRjn9BcWHbA',
        explanation: 'For coin-change, digit-sum, or triangle-side counting problems, list tuples in strictly increasing or decreasing order (like a ≤ b ≤ c) so every valid configuration appears EXACTLY ONCE—zero duplicates and zero missed cases!',
        keyTakeaway: 'Always enforce an ordering (e.g., a < b < c or largest coin first) when listing by hand!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'In how many ways can you make 50 cents using ONLY dimes (10¢) and nickels (5¢)?',
        steps: [
          'Split by the LARGEST coin (number of dimes d). Since 50 ÷ 10 = 5, d can be 0, 1, 2, 3, 4, or 5.',
          'For each choice of d, the remaining amount is a multiple of 5, uniquely determining the number of nickels!',
          'Count the valid values of d: {0, 1, 2, 3, 4, 5} → 6 ways.',
        ],
      },
      {
        level: 'Competition',
        prompt: 'How many 3-digit positive integers have the sum of their digits equal to 4?',
        steps: [
          'Split by the hundreds digit h (must be at least 1, and at most 4):',
          '• h = 4: remaining sum 0 → (4,0,0) → 1 way.',
          '• h = 3: remaining sum 1 → (3,1,0), (3,0,1) → 2 ways.',
          '• h = 2: remaining sum 2 → (2,2,0), (2,1,1), (2,0,2) → 3 ways.',
          '• h = 1: remaining sum 3 → (1,3,0), (1,2,1), (1,1,2), (1,0,3) → 4 ways.',
          'Total = 1 + 2 + 3 + 4 = 10 integers.',
        ],
      },
    ],
    commonTraps: [
      'Double-counting the same group in different orders (e.g., counting {9,5,1} and {9,1,5} as two separate groups!).',
      'Forgetting the 0-coin case when making change (0 dimes + 10 nickels IS a valid way!).',
    ],
    concepts: [
      {
        title: 'Most-Restrictive First',
        formula: 'Split cases by largest coin / biggest number / tightest constraint',
        tip: 'Keeps the number of cases tiny (usually 2 to 5 cases on AMC 8).',
      },
      {
        title: 'Disjoint & Exhaustive Check',
        formula: 'No overlap between cases + Every valid outcome in some case',
        tip: 'Always verify your case labels cover 100% of possibilities with zero overlap.',
      },
    ],
    videos: [
      {
        title: 'AoPS: Casework Counting (Part 1)',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'HRjn9BcWHbA',
        externalUrl: 'https://www.youtube.com/watch?v=HRjn9BcWHbA',
        note: 'Organizing complex counting problems into clean, non-overlapping cases.',
        takeaways: [
          'Shows how choosing the right variable to split cases makes hard problems effortless.',
          'Demonstrates preventing overcounting by enforcing strict ordering inside each case.',
          'Contrasts when to use casework vs. complementary counting.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2023-21',
        isOfficial: true,
        unitTag: 'Unit 1: Most-Restrictive Casework',
        year: 2023,
        number: 21,
        difficulty: 'Challenge',
        statement: 'Alina writes the numbers 1, 2, ..., 9 on separate cards, one number per card. She wishes to divide the cards into 3 groups of 3 cards so that the sum of the numbers in each group will be the same. In how many ways can this be done?',
        choices: [
          { label: 'A', text: '0' },
          { label: 'B', text: '1' },
          { label: 'C', text: '2' },
          { label: 'D', text: '3' },
          { label: 'E', text: '4' },
        ],
        answer: 'C',
        hint: 'First find the target sum of each group: (1+2+···+9) ÷ 3 = 15! Then split cases on the BIGGEST card (9): which pairs of cards can join 9 to sum to 15?',
        solution: [
          'Total sum of 1 through 9 is 9 × 10 / 2 = 45, so each of the 3 groups must sum to 45 ÷ 3 = 15.',
          'Split cases by the group containing 9 (its other two cards must sum to 6):',
          '• Case 1: {9, 5, 1}. Remaining cards: {2, 3, 4, 6, 7, 8}. Now place 8 (needs two cards summing to 7): only {8, 4, 3} works, leaving {7, 6, 2} (sum 15 ✓). → 1 way.',
          '• Case 2: {9, 4, 2}. Remaining cards: {1, 3, 5, 6, 7, 8}. Now place 8 (needs two cards summing to 7): only {8, 6, 1} works, leaving {7, 5, 3} (sum 15 ✓). → 1 way.',
          'Total ways = 1 + 1 = 2.',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2023_AMC_8_Problems/Problem_21',
      },
    ],
  },
  {
    id: 'C2',
    pillar: 'counting-logic',
    title: 'Permutations, Combinations & Restrictions',
    frequency: 'Very High',
    range: 'Q10–23',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Combinatorics',
    summary: 'Master AoPS Multiplication Principle, Permutations (nPr), Combinations (nCr), repeated-letter words, and the Gap Method for non-adjacent items.',
    sublessons: [
      {
        title: '1. Multiplication Principle & Permutations (Order Matters)',
        aopsVideoTitle: 'AoPS: Counting with Multiplication & Permutations',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=ejbhqUi-7tY',
        explanation: 'When making independent sequential choices, multiply the number of options at each step. Arranging n distinct items in a row gives n! = n(n−1)···1 ways. If some letters repeat (like MISSISSIPPI), divide by k! for each group of k identical items!',
        keyTakeaway: 'n distinct items in a row = n!   |   Repeated items: n! / (a! b! c!)',
      },
      {
        title: '2. Combinations (Order Does NOT Matter) & The Gap Method',
        aopsVideoTitle: 'AoPS: Computing & Counting with Combinations',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=vhx-sgMDOuo',
        explanation: 'When choosing a committee, handshakes, or pairs where order does NOT matter, divide out the overcounting of k! orders: C(n, k) = n! / (k!(n − k)!). Famous AoPS Gap Method (powers 2022 AMC 8 #14 "BEEKEEPER"!): when NO TWO items of type A may be adjacent, place the other m items FIRST to create (m + 1) gaps, then place the A\'s into those gaps!',
        keyTakeaway: 'C(n, k) = n! / (k!(n−k)!)   |   Non-adjacent items ⇒ Place other m items first → (m + 1) gaps!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'At a chess tournament with 10 players, every player plays every other player exactly once. How many games are played in total?',
        steps: [
          'Each game is simply an unordered pair of 2 players chosen from 10.',
          'Number of games = C(10, 2) = (10 × 9) / 2 = 45 games!',
        ],
      },
      {
        level: 'Competition',
        prompt: 'How many distinct ways can the letters of the word LEVEL be rearranged?',
        steps: [
          'LEVEL has 5 letters total: two L\'s, two E\'s, and one V.',
          'Divide 5! by the factorials of repeated letters: 5! / (2! × 2!) = 120 / 4 = 30 ways!',
        ],
      },
    ],
    commonTraps: [
      'Forgetting to divide by 2! (or k!) when order does NOT matter (handshakes, committees, teams).',
      'Trying to place the restricted items FIRST instead of placing the unrestricted items first to create gaps!',
    ],
    concepts: [
      {
        title: 'Permutations vs. Combinations',
        formula: 'Order matters: P(n,k) = n!/(n−k)!   |   Order ignored: C(n,k) = n!/(k!(n−k)!)',
        tip: 'Quick test: if swapping Alice and Bob gives the SAME outcome, use C(n, k)!',
      },
      {
        title: 'Gap Method (No Two Adjacent)',
        formula: 'm unrestricted items create (m + 1) gaps: _ X _ X _ ··· _ X _',
        tip: 'Solves 2022 AMC 8 #14 (BEEKEEPER) in 10 seconds!',
      },
    ],
    videos: [
      {
        title: 'AoPS: Counting with Multiplication (Part 1)',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'bD0Bcyz6I-A',
        externalUrl: 'https://www.youtube.com/watch?v=bD0Bcyz6I-A',
        note: 'Core multiplication principle for independent choices and slot-filling.',
        takeaways: [
          'Explains drawing slots for each decision and multiplying available choices.',
          'Shows why filling the most-restricted slot first prevents errors.',
        ],
      },
      {
        title: 'AoPS: Counting Permutations',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'ejbhqUi-7tY',
        externalUrl: 'https://www.youtube.com/watch?v=ejbhqUi-7tY',
        note: 'Arranging distinct and repeated items using factorials.',
        takeaways: [
          'Derives n! and P(n, k) from the multiplication principle.',
          'Demonstrates correcting for overcounting when identical items repeat.',
        ],
      },
      {
        title: 'AoPS: Computing Combinations (Part 1)',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'vhx-sgMDOuo',
        externalUrl: 'https://www.youtube.com/watch?v=vhx-sgMDOuo',
        note: 'Deriving C(n, k) and canceling factorials fast without huge numbers.',
        takeaways: [
          'Proves C(n, k) = P(n, k) / k! by dividing out identical rearrangements.',
          'Shows symmetry C(n, k) = C(n, n − k) (so C(10, 8) = C(10, 2) = 45!).',
        ],
      },
      {
        title: 'AoPS: Counting with Combinations (Part 1)',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'T4dJ_GeKx1Y',
        externalUrl: 'https://www.youtube.com/watch?v=T4dJ_GeKx1Y',
        note: 'Applying combinations to committees, paths, and contest restrictions.',
        takeaways: [
          'Models real contest problems (handshakes, diagonals, grid paths) as choosing subsets.',
          'Combines C(n, k) cleanly with the Multiplication Principle.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2022-14',
        isOfficial: true,
        unitTag: 'Unit 2: Gap Method',
        year: 2022,
        number: 14,
        difficulty: 'Standard',
        statement: 'In how many ways can the letters in BEEKEEPER be rearranged so that two or more E\'s do not appear together?',
        choices: [
          { label: 'A', text: '1' },
          { label: 'B', text: '4' },
          { label: 'C', text: '12' },
          { label: 'D', text: '24' },
          { label: 'E', text: '120' },
        ],
        answer: 'D',
        hint: 'Use the Gap Method! BEEKEEPER has 5 E\'s and 4 distinct consonants (B, K, P, R). Placing the 4 consonants creates 5 gaps: _ C _ C _ C _ C _!',
        solution: [
          'BEEKEEPER has 9 letters: five E\'s and four distinct consonants {B, K, P, R}.',
          'Since no two E\'s can be adjacent, place the 4 consonants first: _ C _ C _ C _ C _ creates 5 gaps.',
          'Because there are 5 E\'s and only 5 gaps, EVERY gap must hold one E: E C E C E C E C E (1 way to place the E\'s).',
          'Now arrange the 4 distinct consonants B, K, P, R in the 4 C slots: 4! = 24 ways!',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2022_AMC_8_Problems/Problem_14',
      },
    ],
  },
  {
    id: 'C3',
    pillar: 'counting-logic',
    title: 'Principle of Inclusion-Exclusion (Venn Diagrams)',
    frequency: 'Medium-High',
    range: 'Q10–22',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Principle_of_Inclusion-Exclusion',
    summary: 'Master AoPS 2-set and 3-set Venn diagrams and counting multiples without double-counting overlaps.',
    sublessons: [
      {
        title: '1. Two-Set Venn Diagrams & Multiples Counting',
        aopsVideoTitle: 'AoPS: Venn Diagrams with Two Categories',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=c8VHzEFVmLA',
        explanation: 'When adding two overlapping sets A and B, elements in BOTH sets get counted twice—so subtract the intersection once: |A ∪ B| = |A| + |B| − |A ∩ B|! Don\'t forget the "NEITHER" region outside both circles: Total = |A ∪ B| + Neither. For counting multiples of a OR b up to N, the overlap is multiples of LCM(a, b)!',
        keyTakeaway: '|A ∪ B| = |A| + |B| − |A ∩ B|   |   Total = |A| + |B| − |Both| + Neither',
      },
      {
        title: '2. Three-Set Venn Diagrams (Inside-Out Filling)',
        aopsVideoTitle: 'AoPS: Venn Diagrams with Three Categories',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=LIzIhmKlYPk',
        explanation: 'For three overlapping sets A, B, C, ALWAYS fill in a Venn diagram from the INSIDE OUT (start with the center triple-overlap A ∩ B ∩ C, then the 2-way petals, then the outer "only" regions!). Algebraically: |A ∪ B ∪ C| = (singles) − (pairs) + (triple).',
        keyTakeaway: '3-Set PIE: |A ∪ B ∪ C| = (|A|+|B|+|C|) − (|A∩B|+|B∩C|+|C∩A|) + |A∩B∩C|',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'In a class of 30 students, 18 take Art, 15 take Music, and 4 take neither. How many students take BOTH Art and Music?',
        steps: [
          'Students taking at least one of Art or Music = 30 − 4 = 26.',
          'By 2-set PIE: 26 = 18 + 15 − Both → Both = 33 − 26 = 7 students!',
        ],
      },
      {
        level: 'Competition',
        prompt: 'How many integers from 1 to 100 inclusive are divisible by 2 or 3?',
        steps: [
          'Multiples of 2: ⌊100/2⌋ = 50. Multiples of 3: ⌊100/3⌋ = 33.',
          'Overlap (multiples of LCM(2,3) = 6): ⌊100/6⌋ = 16.',
          'By PIE: 50 + 33 − 16 = 67 integers!',
        ],
      },
    ],
    commonTraps: [
      'Forgetting to subtract the "Neither" count from Total before applying |A ∪ B| = |A| + |B| − |Both|!',
      'Writing "18" in the Art-ONLY region instead of realizing 18 includes BOTH Art-only and Art+Music!',
    ],
    concepts: [
      {
        title: '2-Set Inclusion-Exclusion',
        formula: '|A ∪ B| = |A| + |B| − |A ∩ B|',
        tip: 'Always check if there is a "Neither" group outside the circles.',
      },
      {
        title: '3-Set Inclusion-Exclusion',
        formula: 'Sum of singles − Sum of pairs + Triple overlap',
        tip: 'Fill 3-circle Venn diagrams from the CENTER outward!',
      },
    ],
    videos: [
      {
        title: 'AoPS: Venn Diagrams with Two Categories',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'c8VHzEFVmLA',
        externalUrl: 'https://www.youtube.com/watch?v=c8VHzEFVmLA',
        note: 'Mastering 2-circle Venn diagrams and preventing overlap double-counting.',
        takeaways: [
          'Distinguishes "in A" (full circle) from "in A only" (crescent outside overlap).',
          'Derives |A ∪ B| = |A| + |B| − |A ∩ B| visually.',
          'Shows how to place a "neither" count cleanly outside the circles.',
        ],
      },
      {
        title: 'AoPS: Venn Diagrams with Three Categories',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'LIzIhmKlYPk',
        externalUrl: 'https://www.youtube.com/watch?v=LIzIhmKlYPk',
        note: 'Inside-out filling strategy for 3-circle Venn diagrams.',
        takeaways: [
          'Starts with the innermost 3-way intersection to avoid messy algebra.',
          'Proves why the triple intersection must be ADDED back at the end of 3-set PIE.',
        ],
      },
    ],
    problems: [],
  },
  {
    id: 'L1',
    pillar: 'counting-logic',
    title: 'Charts, Logic Puzzles & Pigeonhole Principle',
    frequency: 'High',
    range: 'Q1–20',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Pigeonhole_Principle',
    summary: 'Master worst-case Pigeonhole Principle thinking, grid/magic-square deduction, and reading AMC 8 charts & tables accurately.',
    sublessons: [
      {
        title: '1. The Pigeonhole Principle (Worst-Case Thinking)',
        aopsVideoTitle: 'AoPS: Casework & Worst-Case Reasoning',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=HRjn9BcWHbA',
        explanation: 'Whenever a problem asks "what is the MINIMUM number of draws to GUARANTEE...", imagine the universe is working AGAINST you (worst-case scenario)! To guarantee k matching items across c colors, the worst case is drawing (k − 1) of EVERY color first, then just 1 more item forces a match: Minimum = c(k − 1) + 1!',
        keyTakeaway: 'Guarantee k of the same color among c colors ⇒ Worst case c(k − 1), plus 1 = c(k − 1) + 1!',
      },
      {
        title: '2. Grid Logic, Magic Sums & Parity Invariants',
        aopsVideoTitle: 'AoPS: Logical Deduction & Counting',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=bD0Bcyz6I-A',
        explanation: 'In grid-filling puzzles (like 2022 AMC 8 #20), find the common row/column sum from any completely filled row first, express missing cells in terms of one variable x, and apply inequality constraints ("x is larger than the other missing numbers") to pin down the exact minimum value!',
        keyTakeaway: 'Find the magic sum from a complete row/column first → express all blanks in terms of x → apply inequalities!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'A dark drawer contains 5 red, 6 blue, and 7 green socks. What is the minimum number of socks you must pull out to GUARANTEE you have 3 socks of the same color?',
        steps: [
          'Imagine the worst possible luck: you pull 2 red, 2 blue, and 2 green (6 socks total, still no triple!).',
          'The very next sock (7th sock) MUST match one of the 3 colors, guaranteeing 3 of a kind!',
          'Formula check: c(k − 1) + 1 = 3(3 − 1) + 1 = 7 socks.',
        ],
      },
      {
        level: 'Competition',
        prompt: 'In a 3 × 3 grid where every row and column sums to 12, Row 1 is [−2, 9, 5], Column 1 has −2 at top and x at bottom, and Column 3 has 5 at top and −1 in the middle. Express the middle-left and bottom-right entries in terms of x.',
        steps: [
          'Column 1 sums to 12: (−2) + mid_left + x = 12 → mid_left = 14 − x.',
          'Column 3 sums to 12: 5 + (−1) + bot_right = 12 → bot_right = 8.',
        ],
      },
    ],
    commonTraps: [
      'In Pigeonhole problems, forgetting to add the final "+ 1" after computing the worst-case non-matching count!',
      'Not noticing when a color has FEWER than (k − 1) items (you can only draw as many of that color as actually exist in the bag!).',
    ],
    concepts: [
      {
        title: 'Pigeonhole Principle (Guaranteed Match)',
        formula: 'Min draws to guarantee k of same color (c colors) = c(k − 1) + 1',
        tip: 'Always think: "What is the unluckiest sequence of draws I could possibly get?"',
      },
      {
        title: 'Magic Grid Deduction',
        formula: 'Row Sum = Col Sum = S ⇒ Express blanks via S − known entries',
        tip: 'Combine grid equations with strict inequalities (like x > other blanks) to find bounds.',
      },
    ],
    videos: [
      {
        title: 'AoPS: Casework & Systematic Logic',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'HRjn9BcWHbA',
        externalUrl: 'https://www.youtube.com/watch?v=HRjn9BcWHbA',
        note: 'Systematic deduction and worst-case analysis for AMC 8 logic puzzles.',
        takeaways: [
          'Builds disciplined case-by-case elimination for logic and grid puzzles.',
          'Shows how tracking invariants (sums, parity, worst-case bounds) solves hard puzzles fast.',
        ],
      },
    ],
    problems: [],
  },
];
