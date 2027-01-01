// Number Theory Module (N1 - N6) — Full AoPS-Aligned Free Curriculum + Past AMC 8 & Practice Bank

export const NUMBER_THEORY_TOPICS = [
  {
    id: 'N1',
    pillar: 'number-theory',
    title: 'Divisibility Rules',
    frequency: 'Very High',
    range: 'Q5–18',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Divisibility_rules',
    summary: 'Master fast divisibility tests for 2, 3, 4, 5, 8, 9, 11, and composite divisors like 6, 12, 36, and 45.',
    sublessons: [
      {
        title: '1. Last-Digit Rules (2, 4, 8, 5, 25) & Digit-Sum Rules (3, 9)',
        aopsVideoTitle: 'AoPS: Divisibility Rules for 2, 4, 5, and 25',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=S_VvZ0yIC-I',
        explanation: 'Because 10 = 2 × 5, divisibility by 2 or 5 only depends on the last 1 digit; divisibility by 4 or 25 (factors of 100) only depends on the last 2 digits; divisibility by 8 or 125 (factors of 1000) only depends on the last 3 digits! Because 10 ≡ 1 (mod 9), divisibility by 3 or 9 depends ONLY on the SUM of the digits!',
        keyTakeaway: '4 / 25 → last 2 digits   |   8 → last 3 digits   |   3 / 9 → sum of digits',
      },
      {
        title: '2. Rule for 11 & Splitting Composite Divisors (Coprime Factors)',
        aopsVideoTitle: 'AoPS: Divisibility & Prime Factors',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        explanation: 'For 11, take the alternating sum of digits (e.g., 1 − 3 + 5 − 3 = 0, divisible by 11!). To test a composite divisor like 36, 45, or 72, split it into COPRIME factors (GCD = 1): 36 = 4 × 9, 45 = 5 × 9, 72 = 8 × 9! Always apply the last-digit rule FIRST (like 4, 5, or 8) to narrow down the last digit, THEN apply the digit-sum rule for 9!',
        keyTakeaway: '36 ⇔ (4 and 9)  |  45 ⇔ (5 and 9)  |  72 ⇔ (8 and 9). Factors MUST be coprime (GCD = 1)!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'Find the digit d such that the 4-digit number 47d2 is divisible by 36.',
        steps: [
          'Split 36 into coprime factors 4 and 9.',
          'Divisible by 4 → last two digits "d2" must be divisible by 4, so d ∈ {1, 3, 5, 7, 9}.',
          'Divisible by 9 → digit sum 4 + 7 + d + 2 = 13 + d must be a multiple of 9 → d = 5 (gives 18, and 52 is divisible by 4 ✓)!',
        ],
      },
      {
        level: 'Competition',
        prompt: 'Is 918,273 divisible by 11?',
        steps: [
          'Compute the alternating sum of digits: 9 − 1 + 8 − 2 + 7 − 3 = 18.',
          'Since 18 is NOT divisible by 11 (remainder 7), 918,273 is NOT divisible by 11.',
        ],
      },
    ],
    commonTraps: [
      'Splitting a composite divisor into NON-coprime factors (e.g., checking 4 and 6 does NOT guarantee divisibility by 24—use 3 and 8!).',
      'Forgetting that 0 is divisible by EVERY nonzero integer (including 11 and 9!).',
    ],
    concepts: [
      {
        title: 'Powers of 2 & 5 Rules',
        formula: '2/5 → last 1 digit  |  4/25 → last 2 digits  |  8/125 → last 3 digits',
        tip: 'Apply last-digit rules BEFORE digit-sum rules to shrink the choices fast.',
      },
      {
        title: 'Digit-Sum & Alternating-Sum Rules',
        formula: '3/9 → sum of digits   |   11 → alternating sum of digits',
        tip: 'Works even for 100-digit numbers!',
      },
      {
        title: 'Coprime Splitting',
        formula: 'Divisible by ab (with GCD(a,b)=1) ⇔ divisible by BOTH a and b',
        tip: '36 = 4×9, 45 = 5×9, 72 = 8×9, 99 = 9×11.',
      },
    ],
    videos: [
      {
        title: 'AoPS: Divisibility Rules for 2, 4, 5, and 25',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'S_VvZ0yIC-I',
        externalUrl: 'https://www.youtube.com/watch?v=S_VvZ0yIC-I',
        note: 'Explains WHY last-digit divisibility rules work using base-10 place value.',
        takeaways: [
          'Proves why 100 = 4 × 25 means only the last two digits matter for 4 and 25.',
          'Extends the same logic to 8 and 125 using 1000 = 8 × 125.',
          'Shows how combining rules quickly solves missing-digit AMC 8 puzzles.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2024-16',
        isOfficial: true,
        unitTag: 'Unit 1: Multiples of 3',
        year: 2024,
        number: 16,
        difficulty: 'Challenge',
        statement: 'Minh enters the numbers 1 through 81 into the cells of a 9 × 9 grid in some order. She calculates the product of the numbers in each row and column. What is the least number of rows and columns (combined) that could have a product divisible by 3?',
        choices: [
          { label: 'A', text: '8' },
          { label: 'B', text: '9' },
          { label: 'C', text: '10' },
          { label: 'D', text: '11' },
          { label: 'E', text: '12' },
        ],
        answer: 'D',
        hint: 'How many numbers from 1 to 81 are multiples of 3? All 27 of them must be packed into an r × c sub-block of r rows and c columns so r · c ≥ 27! Minimize r + c.',
        solution: [
          'Since 3 is prime, a row or column product is divisible by 3 if and only if it contains AT LEAST ONE multiple of 3.',
          'From 1 to 81, there are 81 ÷ 3 = 27 multiples of 3.',
          'If r rows and c columns contain all 27 multiples of 3, those multiples all sit in the r × c intersection, so r · c ≥ 27 (with r, c ≤ 9).',
          'We want to minimize r + c: if r + c = 10, the max product is 5 × 5 = 25 < 27 (impossible!).',
          'With r + c = 11, we can choose 4 × 7 = 28 ≥ 27 (or 5 × 6 = 30 ≥ 27), which easily fits all 27 multiples of 3! Minimum = 11.',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2024_AMC_8_Problems/Problem_16',
      },
    ],
  },
  {
    id: 'N2',
    pillar: 'number-theory',
    title: 'Primes & Prime Factorization',
    frequency: 'Very High',
    range: 'Q3–22',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Prime_factorization',
    summary: 'Master the Fundamental Theorem of Arithmetic, fast primality testing up to √N, and perfect-square/cube exponent rules.',
    sublessons: [
      {
        title: '1. Testing Primes up to √N & Fundamental Theorem of Arithmetic',
        aopsVideoTitle: 'AoPS: Testing if a Number is Prime',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=HdE5LRyomVY',
        explanation: 'To test whether N is prime, you ONLY need to test prime divisors p ≤ √N! Why? Because if N = a × b had a factor larger than √N, the matching factor would have to be smaller than √N. Every integer > 1 has a UNIQUE prime factorization (its mathematical DNA!). Remember: 1 is NOT prime, and 2 is the ONLY even prime!',
        keyTakeaway: 'Test primes p ≤ √N only!   |   1 is NOT prime   |   2 is the ONLY even prime.',
      },
      {
        title: '2. Perfect Squares, Cubes & Factoring Products',
        aopsVideoTitle: 'AoPS: Prime Factorization Problem Solving',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        explanation: 'A positive integer is a PERFECT SQUARE if and only if EVERY exponent in its prime factorization is EVEN; it is a PERFECT CUBE iff every exponent is a multiple of 3! And to count ways to factor a number like 100 = 2² × 5² into a · b · c (2022 AMC 8 #3), prime factorization guarantees you never miss a factor triple.',
        keyTakeaway: 'Perfect square ⇔ all prime exponents EVEN   |   Perfect cube ⇔ all prime exponents divisible by 3',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'Is 101 prime?',
        steps: [
          'Since 10² = 100 < 101 < 121 = 11², we only need to test primes ≤ 10: namely 2, 3, 5, and 7.',
          '101 is odd (not ÷2), digit sum 2 (not ÷3), ends in 1 (not ÷5), and 101 = 7 × 14 + 3 (not ÷7).',
          'Therefore, 101 is PRIME! (Super useful: 2020 = 2² × 5 × 101!)',
        ],
      },
      {
        level: 'Competition',
        prompt: 'What is the smallest positive integer k such that 72k is a perfect cube?',
        steps: [
          'Prime-factorize 72 = 8 × 9 = 2³ × 3².',
          'For 72k to be a perfect cube, every prime exponent must be a multiple of 3.',
          'The exponent of 2 is already 3 ✓, while 3² needs one more factor of 3 to reach 3³ → k = 3!',
        ],
      },
    ],
    commonTraps: [
      'Forgetting that 1 is NEITHER prime nor composite!',
      'Assuming 91 (= 7 × 13) or 51 (= 3 × 17) or 57 (= 3 × 19) is prime—always test 3, 7, 11, 13!',
    ],
    concepts: [
      {
        title: '√N Primality Bound',
        formula: 'N is prime ⇔ no prime p ≤ √N divides N',
        tip: 'Memorize the tricky non-primes: 51 = 3×17, 57 = 3×19, 87 = 3×29, 91 = 7×13.',
      },
      {
        title: 'Perfect Power Exponents',
        formula: 'Square: all exponents mod 2 = 0   |   Cube: all exponents mod 3 = 0',
        tip: 'Also useful for counting trailing zeros of n! (count pairs of 2 and 5 → just count factors of 5!).',
      },
    ],
    videos: [
      {
        title: 'AoPS: Testing if a Number is Prime',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'HdE5LRyomVY',
        externalUrl: 'https://www.youtube.com/watch?v=HdE5LRyomVY',
        note: 'Proves why checking primes up to √N is always enough.',
        takeaways: [
          'Proves the √N cutoff cleanly using factor pairs a × b = N.',
          'Shows why composite trial divisors (like 4, 6, 9) are unnecessary once primes are checked.',
          'Highlights classic "fake primes" like 91 and 119 that trick students.',
        ],
      },
      {
        title: 'AoPS: Prime Factorization Problem Solving',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'WuAvd1plXZ4',
        externalUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        note: 'Applying prime factorization to perfect squares, cubes, and product puzzles.',
        takeaways: [
          'Uses unique prime factorization to build smallest perfect squares and cubes.',
          'Shows how prime exponents simplify large products without multiplying them out.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2022-3',
        isOfficial: true,
        unitTag: 'Unit 2: Factoring Products',
        year: 2022,
        number: 3,
        difficulty: 'Warm-up',
        statement: 'When three positive integers a, b, and c are multiplied together, their product is 100. Suppose a < b < c. In how many ways can the numbers be chosen?',
        choices: [
          { label: 'A', text: '0' },
          { label: 'B', text: '1' },
          { label: 'C', text: '2' },
          { label: 'D', text: '3' },
          { label: 'E', text: '4' },
        ],
        answer: 'E',
        hint: 'Organize systematically by the smallest factor a! Remember 1 is allowed as a positive integer, and all three numbers must be strictly distinct (a < b < c).',
        solution: [
          'Case a = 1: we need bc = 100 with 1 < b < c → (1, 2, 50), (1, 4, 25), (1, 5, 20). (Note: (1, 10, 10) is invalid because b must be strictly less than c.) → 3 ways.',
          'Case a = 2: we need bc = 50 with 2 < b < c → (2, 5, 10) → 1 way.',
          'Case a ≥ 4: then b ≥ 5 and c ≥ 6, so abc ≥ 120 > 100 (impossible).',
          'Total ways = 3 + 1 = 4.',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2022_AMC_8_Problems/Problem_3',
      },
    ],
  },
  {
    id: 'N3',
    pillar: 'number-theory',
    title: 'Number & Sum of Divisors',
    frequency: 'High',
    range: 'Q12–23',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Divisor',
    summary: 'Master the divisor-counting formula (e₁+1)(e₂+1)···, odd divisor counts (perfect squares!), and classifying numbers by divisor count.',
    sublessons: [
      {
        title: '1. Counting Divisors from Prime Factorization',
        aopsVideoTitle: 'AoPS: Prime Factorization & Counting Divisors',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        explanation: 'If N = p₁^(e₁) · p₂^(e₂) ··· pₖ^(eₖ), then every divisor of N chooses an exponent for p₁ from {0, 1, ..., e₁} (that\'s e₁ + 1 choices!), independently for each prime. Multiplying gives the famous Divisor Counting Formula: d(N) = (e₁ + 1)(e₂ + 1)···(eₖ + 1)!',
        keyTakeaway: 'Number of positive divisors of p₁^(e₁) p₂^(e₂) ··· = (e₁ + 1)(e₂ + 1) ···',
      },
      {
        title: '2. Special Divisor Counts: 1, 2, 3, and Odd Counts!',
        aopsVideoTitle: 'AoPS: Prime Factorization Problem Solving',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        explanation: 'AMC 8 LOVES reverse divisor-count questions (like 2020 #17): (1) Exactly 1 divisor ⇔ N = 1; (2) Exactly 2 divisors ⇔ N is PRIME; (3) Exactly 3 divisors ⇔ N = p² (the square of a prime!); (4) An ODD number of divisors ⇔ N is a PERFECT SQUARE (because all other divisors pair up as d and N/d)!',
        keyTakeaway: 'd(N) = 2 ⇔ prime   |   d(N) = 3 ⇔ p²   |   d(N) is ODD ⇔ perfect square!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'How many positive divisors does 360 have?',
        steps: [
          'Prime-factorize 360 = 36 × 10 = (2² × 3²) × (2 × 5) = 2³ × 3² × 5¹.',
          'Add 1 to each exponent and multiply: (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24 divisors!',
        ],
      },
      {
        level: 'Competition',
        prompt: 'How many positive integers less than 100 have EXACTLY 3 positive divisors?',
        steps: [
          'A number has exactly 3 divisors if and only if it is the square of a prime (p²)!',
          'List prime squares < 100: 2² = 4, 3² = 9, 5² = 25, 7² = 49 (next is 11² = 121 > 100).',
          'There are exactly 4 such integers.',
        ],
      },
    ],
    commonTraps: [
      'Forgetting to ADD 1 to each exponent (remember exponent 0 is always a valid choice!).',
      'Forgetting that 1 has only 1 divisor, primes have 2, and squares of primes (p²) have 3.',
    ],
    concepts: [
      {
        title: 'Divisor Counting Formula',
        formula: 'd(p₁^(e₁) p₂^(e₂)···) = (e₁ + 1)(e₂ + 1)···',
        tip: 'For 2020 = 2² × 5¹ × 101¹, d(2020) = 3 × 2 × 2 = 12.',
      },
      {
        title: 'Reverse Divisor Classification',
        formula: 'd=1 ⇒ 1  |  d=2 ⇒ prime  |  d=3 ⇒ p²  |  d odd ⇒ square',
        tip: 'Used in locker-switching puzzles AND 2020 AMC 8 #17!',
      },
    ],
    videos: [
      {
        title: 'AoPS: Prime Factorization Problem Solving',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'WuAvd1plXZ4',
        externalUrl: 'https://www.youtube.com/watch?v=WuAvd1plXZ4',
        note: 'Using prime exponents to count divisors and analyze factor structure.',
        takeaways: [
          'Derives (e₁ + 1)(e₂ + 1)··· via the multiplication principle on prime exponents.',
          'Explains why only perfect squares have an odd number of positive divisors.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2020-17',
        isOfficial: true,
        unitTag: 'Unit 1 & 2: Divisor Classification',
        year: 2020,
        number: 17,
        difficulty: 'Challenge',
        statement: 'How many factors of 2020 have more than 3 factors? (As an example, 12 has 6 factors, namely 1, 2, 3, 4, 6, and 12.)',
        choices: [
          { label: 'A', text: '6' },
          { label: 'B', text: '7' },
          { label: 'C', text: '8' },
          { label: 'D', text: '9' },
          { label: 'E', text: '10' },
        ],
        answer: 'B',
        hint: 'First factorize 2020 = 2² × 5 × 101 to find it has 12 total factors. Then use COMPLEMENTARY counting: which factors of 2020 have 1, 2, or 3 factors?',
        solution: [
          'Prime-factorize 2020 = 20 × 101 = 2² × 5¹ × 101¹ (101 is prime!).',
          'Total number of factors of 2020 = (2 + 1)(1 + 1)(1 + 1) = 3 × 2 × 2 = 12.',
          'Count the factors of 2020 that have AT MOST 3 factors:',
          '• 1 factor: just 1 (1 number).',
          '• 2 factors (primes): 2, 5, 101 (3 numbers).',
          '• 3 factors (squares of primes): 2² = 4 (1 number).',
          'Subtract from 12: 12 − (1 + 3 + 1) = 7 factors have more than 3 factors!',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2020_AMC_8_Problems/Problem_17',
      },
    ],
  },
  {
    id: 'N4',
    pillar: 'number-theory',
    title: 'GCD & LCM',
    frequency: 'High',
    range: 'Q8–20',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Greatest_common_divisor',
    summary: 'Master prime-exponent min/max rules for GCD & LCM, the Euclidean Algorithm, and the golden identity GCD(a,b) × LCM(a,b) = ab.',
    sublessons: [
      {
        title: '1. Prime-Exponent Min/Max Rules & Euclidean Algorithm',
        aopsVideoTitle: 'AoPS: Finding the Greatest Common Divisor',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=WvZIakmy2pY',
        explanation: 'Compare the prime factorizations of a and b: for GCD, take the MINIMUM exponent of every prime; for LCM, take the MAXIMUM exponent of every prime! For huge numbers that are hard to factor, use the Euclidean Algorithm: GCD(a, b) = GCD(b, a mod b) — subtracting multiples of b never changes the common divisors!',
        keyTakeaway: 'GCD = MIN exponents   |   LCM = MAX exponents   |   Euclidean: GCD(a, b) = GCD(b, a − kb)',
      },
      {
        title: '2. The Golden Identity: GCD(a, b) × LCM(a, b) = a × b',
        aopsVideoTitle: 'AoPS: LCM times GCD',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=Rljeqo-rK7w',
        explanation: 'Because min(x, y) + max(x, y) = x + y for every prime\'s exponent, multiplying GCD(a, b) and LCM(a, b) ALWAYS equals a × b! Caution: this identity works for TWO numbers only—not three!',
        keyTakeaway: 'For any two positive integers a and b: GCD(a, b) × LCM(a, b) = a × b',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'Three lighthouse beacons flash every 12 seconds, 18 seconds, and 20 seconds. If they all flash together at noon, after how many seconds will they next flash together?',
        steps: [
          'Find LCM(12, 18, 20): 12 = 2²·3, 18 = 2·3², 20 = 2²·5.',
          'Take the MAX exponent of each prime: 2² × 3² × 5 = 4 × 9 × 5 = 180 seconds (3 minutes).',
        ],
      },
      {
        level: 'Competition',
        prompt: 'Two positive integers have GCD = 6 and LCM = 180. If one of the integers is 30, what is the other integer?',
        steps: [
          'Use GCD(a, b) × LCM(a, b) = a × b: 6 × 180 = 30 × b.',
          'Solve: b = 1080 ÷ 30 = 36. (Quick check: GCD(30, 36) = 6 ✓, LCM(30, 36) = 180 ✓.)',
        ],
      },
    ],
    commonTraps: [
      'Applying GCD × LCM = abc to THREE numbers (it only works for TWO numbers!).',
      'Mixing up MIN (for GCD) and MAX (for LCM) on prime exponents.',
    ],
    concepts: [
      {
        title: 'Prime Exponent Rule',
        formula: 'GCD → MIN exponents   |   LCM → MAX exponents',
        tip: 'Include missing primes with exponent 0 so you don\'t drop them in LCM!',
      },
      {
        title: 'Product Identity',
        formula: 'GCD(a, b) × LCM(a, b) = a × b',
        tip: 'Always check that your answer actually achieves the given GCD!',
      },
    ],
    videos: [
      {
        title: 'AoPS: Finding the Greatest Common Divisor',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'WvZIakmy2pY',
        externalUrl: 'https://www.youtube.com/watch?v=WvZIakmy2pY',
        note: 'Using prime factorizations cleanly to find the GCD of two or more numbers.',
        takeaways: [
          'Shows why taking the minimum exponent of each shared prime gives the largest common factor.',
          'Explains what "relatively prime / coprime" (GCD = 1) means.',
        ],
      },
      {
        title: 'AoPS: Least Common Multiple',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'vNSUvb6IEcU',
        externalUrl: 'https://www.youtube.com/watch?v=vNSUvb6IEcU',
        note: 'Finding LCM via maximum prime exponents and solving cycle-alignment word problems.',
        takeaways: [
          'Demonstrates taking the maximum exponent of every prime appearing in any of the numbers.',
          'Connects LCM directly to repeating schedules, gears, and common denominators.',
        ],
      },
      {
        title: 'AoPS: LCM times GCD',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'Rljeqo-rK7w',
        externalUrl: 'https://www.youtube.com/watch?v=Rljeqo-rK7w',
        note: 'Proves the famous identity GCD(a, b) × LCM(a, b) = a × b.',
        takeaways: [
          'Proves the identity cleanly by noticing min(e₁, e₂) + max(e₁, e₂) = e₁ + e₂ for every prime.',
          'Shows how to compute LCM rapidly once you know GCD without factoring huge numbers.',
        ],
      },
    ],
    problems: [],
  },
  {
    id: 'N5',
    pillar: 'number-theory',
    title: 'Remainders, Modular Arithmetic & Units Digits',
    frequency: 'High',
    range: 'Q12–24',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Modular_arithmetic',
    summary: 'Master units-digit power cycles, modular arithmetic (clock math), and remainder word problems.',
    sublessons: [
      {
        title: '1. Units Digit Power Cycles (Always Length 1, 2, or 4!)',
        aopsVideoTitle: 'AoPS: Exponents & Units Digit Patterns',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=Hfx8pPoZ3Jw',
        explanation: 'To find the units digit of a huge power like 7²⁰²⁵, ONLY the base\'s units digit matters—and every digit\'s powers repeat in a cycle of length 1, 2, or 4! For 7: 7¹→7, 7²→9, 7³→3, 7⁴→1 (cycle length 4). Divide the exponent by 4 and check the remainder (remainder 0 means the 4th entry in the cycle)!',
        keyTakeaway: 'Cycle of 2: (2,4,8,6)  |  3: (3,9,7,1)  |  7: (7,9,3,1)  |  8: (8,4,2,6)  |  4: (4,6)  |  9: (9,1)',
      },
      {
        title: '2. Remainders & Common-Remainder Shortcuts',
        aopsVideoTitle: 'AoPS: LCM & Remainder Puzzles',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=vNSUvb6IEcU',
        explanation: 'If N leaves the SAME remainder r when divided by a, b, and c, then (N − r) is a common multiple of a, b, and c—so N = k · LCM(a, b, c) + r! Similarly, if N is always 1 SHORT of being divisible by a, b, and c (remainders a−1, b−1, c−1), then (N + 1) is a multiple of LCM(a, b, c), so N = k · LCM(a, b, c) − 1!',
        keyTakeaway: 'Same remainder r ⇒ k·LCM + r   |   Always 1 short ⇒ k·LCM − 1',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'What is the units digit of 7²⁰²⁵?',
        steps: [
          'Powers of 7 end in: 7, 9, 3, 1, 7, 9, 3, 1, ... (cycle length 4).',
          'Divide 2025 by 4: 2024 is a multiple of 4, so 2025 leaves remainder 1.',
          'The 1st entry in the cycle is 7!',
        ],
      },
      {
        level: 'Competition',
        prompt: 'What is the smallest positive integer greater than 1 that leaves a remainder of 1 when divided by 4, 5, and 6?',
        steps: [
          'N − 1 must be divisible by 4, 5, and 6.',
          'Find LCM(4, 5, 6) = 60.',
          'Smallest N > 1 is 60 + 1 = 61!',
        ],
      },
    ],
    commonTraps: [
      'Using remainder 0 to pick the 1st item of a cycle instead of the LAST item (4th item in a cycle of 4)!',
      'Forgetting that 2025 mod 4 only depends on the last two digits (25 mod 4 = 1)!',
    ],
    concepts: [
      {
        title: 'Units Digit Cycles',
        formula: 'Every digit\'s power units-digit cycle divides 4',
        tip: 'For exponent mod 4, just look at the last TWO digits of the exponent!',
      },
      {
        title: 'Common Remainder Formula',
        formula: 'Same remainder r ⇒ N = k·LCM + r   |   1 short ⇒ N = k·LCM − 1',
        tip: 'Check if N > 1 is required so you don\'t accidentally answer r itself!',
      },
    ],
    videos: [
      {
        title: 'AoPS: Exponents Problem Solving (Units Digits & Patterns)',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'Hfx8pPoZ3Jw',
        externalUrl: 'https://www.youtube.com/watch?v=Hfx8pPoZ3Jw',
        note: 'Spotting repeating patterns in powers and remainders.',
        takeaways: [
          'Shows how tracking only the last digit turns giant exponents into tiny cycles.',
          'Connects remainder mod 4 directly to the last two digits of the exponent.',
        ],
      },
    ],
    problems: [],
  },
  {
    id: 'N6',
    pillar: 'number-theory',
    title: 'Base Numbers & Place Value',
    frequency: 'Medium',
    range: 'Q15–25',
    status: 'live',
    aopsWikiUrl: 'https://artofproblemsolving.com/wiki/index.php/Base_numbers',
    summary: 'Master base-10 expanded form, repeating-block factoring (1001 = 7×11×13), and converting between bases.',
    sublessons: [
      {
        title: '1. Base-10 Expanded Form & Repeating-Block Shortcuts',
        aopsVideoTitle: 'AoPS: Divisibility & Base-10 Place Value',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=S_VvZ0yIC-I',
        explanation: 'Every digit puzzle unlocks when you write numbers in expanded form: a two-digit number AB = 10A + B, and a 6-digit repeating block ABCABC = 1001 × ABC (where 1001 = 7 × 11 × 13!). Recognizing 1001 immediately destroys 2024 AMC 8 #15 (8 · FLYFLY = BUGBUG ⇒ 8 · FLY = BUG)!',
        keyTakeaway: 'AB = 10A + B   |   ABAB = 101 × AB   |   ABCABC = 1001 × ABC (1001 = 7 × 11 × 13)',
      },
      {
        title: '2. Converting To and From Base b',
        aopsVideoTitle: 'AoPS: Exponents & Base Place Values',
        aopsVideoUrl: 'https://www.youtube.com/watch?v=Hfx8pPoZ3Jw',
        explanation: 'In base b, digits are ONLY {0, 1, ..., b − 1}, and place values are powers of b: 1, b, b², b³, ... To convert FROM base b to base 10, expand: (234)₅ = 2(5²) + 3(5¹) + 4(1) = 69. To convert FROM base 10 to base b, repeatedly divide by b and read the remainders from BOTTOM to TOP!',
        keyTakeaway: '(d₂ d₁ d₀)_b = d₂·b² + d₁·b + d₀   |   Every digit in base b must be < b!',
      },
    ],
    workedExamples: [
      {
        level: 'Foundational',
        prompt: 'Convert 234₅ (base 5) to base 10.',
        steps: [
          'Place values in base 5 are 5² = 25, 5¹ = 5, and 5⁰ = 1.',
          '234₅ = 2(25) + 3(5) + 4(1) = 50 + 15 + 4 = 69.',
        ],
      },
      {
        level: 'Competition',
        prompt: 'A two-digit number is reversed, and the difference between the two numbers is 45. What is the difference between its two digits?',
        steps: [
          'Write the number as 10a + b and its reversal as 10b + a.',
          'Subtract: (10a + b) − (10b + a) = 9a − 9b = 9(a − b) = 45 → a − b = 5!',
        ],
      },
    ],
    commonTraps: [
      'Using a digit ≥ b inside a base-b number (e.g., base 5 only uses digits 0, 1, 2, 3, 4!).',
      'Forgetting to check that all letters in a cryptarithm represent DISTINCT digits (like 8 × 124 = 992 having repeated 9s in 2024 #15!).',
    ],
    concepts: [
      {
        title: 'Repeating-Block Factoring',
        formula: 'ABAB = 101·AB   |   ABCABC = 1001·ABC = 7·11·13·ABC',
        tip: 'Also: (10a + b) − (10b + a) = 9(a − b), always a multiple of 9!',
      },
      {
        title: 'Base-b Expansion',
        formula: '(dₖ···d₁d₀)_b = dₖbᵏ + ··· + d₁b + d₀',
        tip: 'To convert base 10 → base b, divide by b repeatedly and read remainders backwards.',
      },
    ],
    videos: [
      {
        title: 'AoPS: Place Value & Divisibility Foundations',
        source: 'AoPS YouTube · Richard Rusczyk',
        youtubeId: 'S_VvZ0yIC-I',
        externalUrl: 'https://www.youtube.com/watch?v=S_VvZ0yIC-I',
        note: 'Using base-10 place value expansion to unlock digit puzzles.',
        takeaways: [
          'Reinforces expanding multi-digit numbers into powers of 10.',
          'Shows how place-value factoring simplifies large repeating-digit expressions.',
        ],
      },
    ],
    problems: [
      {
        id: 'amc8-2024-15',
        isOfficial: true,
        unitTag: 'Unit 1: Repeating Block 1001',
        year: 2024,
        number: 15,
        difficulty: 'Challenge',
        statement: 'Let the letters F, L, Y, B, U, G represent distinct digits. Suppose FLYFLY is the greatest 6-digit number that satisfies the equation 8 · FLYFLY = BUGBUG. What is the value of FLY + BUG?',
        choices: [
          { label: 'A', text: '1089' },
          { label: 'B', text: '1098' },
          { label: 'C', text: '1107' },
          { label: 'D', text: '1116' },
          { label: 'E', text: '1125' },
        ],
        answer: 'C',
        hint: 'Notice FLYFLY = 1001 × FLY and BUGBUG = 1001 × BUG! Divide both sides by 1001 to get 8 × FLY = BUG ≤ 999, then test from the top down while checking all 6 digits are DISTINCT!',
        solution: [
          'Since FLYFLY = 1001 × FLY and BUGBUG = 1001 × BUG, divide both sides by 1001: 8 × FLY = BUG.',
          'Since BUG is a 3-digit number (≤ 999), FLY ≤ 999 ÷ 8 = 124.875, so FLY ≤ 124.',
          'Test FLY = 124: 8 × 124 = 992 (repeats the digit 9 and shares 2 — invalid!).',
          'Test FLY = 123: 8 × 123 = 984. The 6 digits {1, 2, 3, 9, 8, 4} are ALL distinct ✓!',
          'Therefore, FLY + BUG = 123 + 984 = 1107.',
        ],
        aopsUrl: 'https://artofproblemsolving.com/wiki/index.php/2024_AMC_8_Problems/Problem_15',
      },
    ],
  },
];
