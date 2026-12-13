// Clean, mathematically accurate inline SVG diagrams for AMC 8 past problems

export function renderDiagram(diagramId) {
  switch (diagramId) {
    case 'amc8-2020-18':
      // Semicircle diameter FE = 34 (r = 17), FD = 9, DA = 16, AE = 9, height AB = 15
      // Scale x6: r = 102, center at (150, 130)
      return `
        <svg viewBox="0 0 300 160" class="problem-svg" role="img" aria-label="Rectangle ABCD inscribed in semicircle with diameter FE">
          <path d="M 48 130 A 102 102 0 0 1 252 130 Z" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.2"/>
          <rect x="102" y="40" width="96" height="90" fill="#C7D2FE" fill-opacity="0.55" stroke="#312E81" stroke-width="2.2"/>
          <line x1="48" y1="130" x2="252" y2="130" stroke="#312E81" stroke-width="2.2"/>
          <!-- Labels -->
          <text x="42" y="146" font-size="13" font-weight="700" fill="#1E293B">F</text>
          <text x="97" y="146" font-size="13" font-weight="700" fill="#1E293B">D</text>
          <text x="195" y="146" font-size="13" font-weight="700" fill="#1E293B">A</text>
          <text x="249" y="146" font-size="13" font-weight="700" fill="#1E293B">E</text>
          <text x="91" y="34" font-size="13" font-weight="700" fill="#1E293B">C</text>
          <text x="201" y="34" font-size="13" font-weight="700" fill="#1E293B">B</text>
          <!-- Segment lengths -->
          <text x="72" y="124" font-size="11" font-weight="600" fill="#4F46E5">9</text>
          <text x="144" y="124" font-size="11" font-weight="600" fill="#312E81">16</text>
          <text x="222" y="124" font-size="11" font-weight="600" fill="#4F46E5">9</text>
        </svg>
      `;

    case 'amc8-2024-3':
      // Four squares of side lengths 4, 7, 9, 10 aligned bottom-left, white-gray-white-gray
      // Scale x15: 10->150, 9->135, 7->105, 4->60. Origin bottom-left at (55, 170)
      return `
        <svg viewBox="0 0 260 195" class="problem-svg" role="img" aria-label="Four aligned squares of side lengths 4, 7, 9, and 10">
          <!-- 10x10 gray -->
          <rect x="55" y="20" width="150" height="150" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
          <!-- 9x9 white -->
          <rect x="55" y="35" width="135" height="135" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <!-- 7x7 gray -->
          <rect x="55" y="65" width="105" height="105" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
          <!-- 4x4 white -->
          <rect x="55" y="110" width="60" height="60" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <!-- Labels along bottom -->
          <text x="82" y="186" font-size="11" font-weight="700" fill="#334155">4</text>
          <text x="135" y="186" font-size="11" font-weight="700" fill="#334155">7</text>
          <text x="171" y="186" font-size="11" font-weight="700" fill="#334155">9</text>
          <text x="196" y="186" font-size="11" font-weight="700" fill="#334155">10</text>
          <text x="213" y="98" font-size="11" font-weight="600" fill="#475569">10</text>
        </svg>
      `;

    case 'amc8-2023-19':
      // Equilateral triangle inside larger equilateral triangle, side ratio 2:3, 3 congruent trapezoids
      return `
        <svg viewBox="0 0 260 210" class="problem-svg" role="img" aria-label="Equilateral triangle inside larger equilateral triangle divided into three congruent trapezoids">
          <!-- Outer triangle -->
          <polygon points="130,18 28,192 232,192" fill="#E0E7FF" stroke="#312E81" stroke-width="2.2"/>
          <!-- Inner triangle (side 2/3, centered) -->
          <polygon points="130,57 62,173 198,173" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.2"/>
          <!-- Dividing lines creating 3 congruent trapezoids -->
          <line x1="130" y1="57" x2="130" y2="18" stroke="#4F46E5" stroke-width="1.8" stroke-dasharray="4 3"/>
          <line x1="62" y1="173" x2="28" y2="192" stroke="#4F46E5" stroke-width="1.8" stroke-dasharray="4 3"/>
          <line x1="198" y1="173" x2="232" y2="192" stroke="#4F46E5" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="108" y="140" font-size="12" font-weight="700" fill="#4F46E5">Inner (2/3)</text>
          <text x="100" y="187" font-size="10.5" font-weight="600" fill="#312E81">Trapezoid</text>
        </svg>
      `;

    case 'amc8-2023-12':
      // Large circle r=3 (90px), medium shaded circle r=2 (60px) with two white circles r=1 (30px), plus 3 small shaded circles r=0.5 (15px)
      return `
        <svg viewBox="0 0 240 210" class="problem-svg" role="img" aria-label="Nested white and shaded circles">
          <!-- Large white circle r=3 (87px) -->
          <circle cx="120" cy="105" r="87" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>
          <!-- Shaded circle r=2 (58px), shifted slightly down -->
          <circle cx="120" cy="134" r="58" fill="#94A3B8" stroke="#1E293B" stroke-width="1.8"/>
          <!-- Two white circles r=1 (29px) inside shaded r=2 -->
          <circle cx="91" cy="134" r="29" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <circle cx="149" cy="134" r="29" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <!-- Three small shaded circles r=0.5 (14.5px) in upper white crescent -->
          <circle cx="120" cy="48" r="14.5" fill="#94A3B8" stroke="#1E293B" stroke-width="1.6"/>
          <circle cx="86" cy="60" r="14.5" fill="#94A3B8" stroke="#1E293B" stroke-width="1.6"/>
          <circle cx="154" cy="60" r="14.5" fill="#94A3B8" stroke="#1E293B" stroke-width="1.6"/>
        </svg>
      `;

    case 'amc8-2024-20':
      // Cube PQRSTUVW
      return `
        <svg viewBox="0 0 240 195" class="problem-svg" role="img" aria-label="Cube PQRSTUVW">
          <!-- Back face (dashed) -->
          <line x1="90" y1="30" x2="190" y2="30" stroke="#64748B" stroke-width="1.8"/>
          <line x1="190" y1="30" x2="190" y2="120" stroke="#64748B" stroke-width="1.8"/>
          <line x1="90" y1="30" x2="90" y2="120" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/>
          <line x1="90" y1="120" x2="190" y2="120" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/>
          <line x1="50" y1="158" x2="90" y2="120" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/>
          <!-- Front face -->
          <rect x="50" y="68" width="100" height="90" fill="#EEF2FF" fill-opacity="0.35" stroke="#1E293B" stroke-width="2.2"/>
          <!-- Connecting edges -->
          <line x1="50" y1="68" x2="90" y2="30" stroke="#1E293B" stroke-width="2.2"/>
          <line x1="150" y1="68" x2="190" y2="30" stroke="#1E293B" stroke-width="2.2"/>
          <line x1="150" y1="158" x2="190" y2="120" stroke="#1E293B" stroke-width="2.2"/>
          <!-- Highlight vertex P -->
          <circle cx="50" cy="68" r="5" fill="#4F46E5"/>
          <!-- Labels -->
          <text x="34" y="66" font-size="13" font-weight="800" fill="#4F46E5">P</text>
          <text x="155" y="70" font-size="12" font-weight="700" fill="#1E293B">Q</text>
          <text x="155" y="168" font-size="12" font-weight="700" fill="#1E293B">R</text>
          <text x="36" y="168" font-size="12" font-weight="700" fill="#1E293B">S</text>
          <text x="84" y="23" font-size="12" font-weight="700" fill="#475569">T</text>
          <text x="194" y="28" font-size="12" font-weight="700" fill="#475569">U</text>
          <text x="195" y="124" font-size="12" font-weight="700" fill="#475569">V</text>
          <text x="95" y="114" font-size="12" font-weight="700" fill="#475569">W</text>
        </svg>
      `;

    case 'amc8-2022-18':
      // Coordinate grid with midpoints (-3,0), (2,0), (5,4), (0,4)
      // Map x: [-4..6] -> [30..270] (24px per unit, x=0 at 126)
      // Map y: [-1..5] -> [165..21] (24px per unit, y=0 at 141)
      return `
        <svg viewBox="0 0 290 185" class="problem-svg" role="img" aria-label="Coordinate plane showing midpoints (-3,0), (2,0), (5,4), and (0,4)">
          <!-- Axes -->
          <line x1="20" y1="141" x2="275" y2="141" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="126" y1="15" x2="126" y2="170" stroke="#94A3B8" stroke-width="1.5"/>
          <text x="270" y="156" font-size="11" fill="#64748B">x</text>
          <text x="132" y="22" font-size="11" fill="#64748B">y</text>
          <!-- Midpoint parallelogram -->
          <polygon points="54,141 174,141 246,45 126,45" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Points -->
          <circle cx="54" cy="141" r="4.5" fill="#4F46E5"/>
          <circle cx="174" cy="141" r="4.5" fill="#4F46E5"/>
          <circle cx="246" cy="45" r="4.5" fill="#4F46E5"/>
          <circle cx="126" cy="45" r="4.5" fill="#4F46E5"/>
          <!-- Labels -->
          <text x="30" y="160" font-size="11" font-weight="700" fill="#1E293B">(-3, 0)</text>
          <text x="160" y="160" font-size="11" font-weight="700" fill="#1E293B">(2, 0)</text>
          <text x="242" y="36" font-size="11" font-weight="700" fill="#1E293B">(5, 4)</text>
          <text x="90" y="38" font-size="11" font-weight="700" fill="#1E293B">(0, 4)</text>
        </svg>
      `;

    case 'amc8-2022-12':
      // Two spinners: Spinner A (5, 6, 7, 8) and Spinner B (1, 2, 3, 4)
      return `
        <svg viewBox="0 0 300 155" class="problem-svg" role="img" aria-label="Spinner A with 5, 6, 7, 8 and Spinner B with 1, 2, 3, 4">
          <!-- Spinner A -->
          <circle cx="80" cy="70" r="52" fill="#F0FDFA" stroke="#0D9488" stroke-width="2.4"/>
          <line x1="80" y1="18" x2="80" y2="122" stroke="#0D9488" stroke-width="1.8"/>
          <line x1="28" y1="70" x2="132" y2="70" stroke="#0D9488" stroke-width="1.8"/>
          <text x="48" y="54" font-size="16" font-weight="800" fill="#115E59">5</text>
          <text x="102" y="54" font-size="16" font-weight="800" fill="#115E59">6</text>
          <text x="102" y="98" font-size="16" font-weight="800" fill="#115E59">7</text>
          <text x="48" y="98" font-size="16" font-weight="800" fill="#115E59">8</text>
          <line x1="80" y1="70" x2="96" y2="54" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
          <polygon points="99,51 91,53 97,59" fill="#0F172A"/>
          <circle cx="80" cy="70" r="4" fill="#0F172A"/>
          <text x="48" y="144" font-size="12" font-weight="700" fill="#334155">Spinner A</text>

          <!-- Spinner B -->
          <circle cx="220" cy="70" r="52" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.4"/>
          <line x1="220" y1="18" x2="220" y2="122" stroke="#4F46E5" stroke-width="1.8"/>
          <line x1="168" y1="70" x2="272" y2="70" stroke="#4F46E5" stroke-width="1.8"/>
          <text x="188" y="54" font-size="16" font-weight="800" fill="#312E81">1</text>
          <text x="242" y="54" font-size="16" font-weight="800" fill="#312E81">2</text>
          <text x="242" y="98" font-size="16" font-weight="800" fill="#312E81">3</text>
          <text x="188" y="98" font-size="16" font-weight="800" fill="#312E81">4</text>
          <line x1="220" y1="70" x2="204" y2="86" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
          <polygon points="201,89 209,87 203,81" fill="#0F172A"/>
          <circle cx="220" cy="70" r="4" fill="#0F172A"/>
          <text x="188" y="144" font-size="12" font-weight="700" fill="#334155">Spinner B</text>
        </svg>
      `;

    case 'amc8-2018-23':
      // Regular octagon with 8 vertices and one sample triangle sharing a side
      return `
        <svg viewBox="0 0 220 190" class="problem-svg" role="img" aria-label="Regular octagon with a sample triangle sharing one side">
          <polygon points="82,22 138,22 178,62 178,118 138,158 82,158 42,118 42,62" fill="#F0FDFA" stroke="#0D9488" stroke-width="2.2"/>
          <!-- Sample triangle sharing top side -->
          <polygon points="82,22 138,22 178,118" fill="#99F6E4" fill-opacity="0.5" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="82" y1="22" x2="138" y2="22" stroke="#0F766E" stroke-width="3.5"/>
          <!-- Vertices -->
          <circle cx="82" cy="22" r="4" fill="#0F766E"/>
          <circle cx="138" cy="22" r="4" fill="#0F766E"/>
          <circle cx="178" cy="62" r="3.5" fill="#0D9488"/>
          <circle cx="178" cy="118" r="4" fill="#0F766E"/>
          <circle cx="138" cy="158" r="3.5" fill="#0D9488"/>
          <circle cx="82" cy="158" r="3.5" fill="#0D9488"/>
          <circle cx="42" cy="118" r="3.5" fill="#0D9488"/>
          <circle cx="42" cy="62" r="3.5" fill="#0D9488"/>
          <text x="58" y="180" font-size="11" font-weight="600" fill="#475569">Regular Octagon (8 vertices)</text>
        </svg>
      `;

    case 'amc8-2024-25':
      // 4 rows x 3 seats airplane grid
      return `
        <svg viewBox="0 0 240 165" class="problem-svg" role="img" aria-label="Small airplane with 4 rows of 3 seats">
          <rect x="40" y="12" width="160" height="140" rx="22" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
          ${[0, 1, 2, 3].map(row => `
            <text x="16" y="${43 + row * 31}" font-size="10.5" font-weight="700" fill="#64748B">R${row + 1}</text>
            ${[0, 1, 2].map(col => `
              <rect x="${58 + col * 44}" y="${25 + row * 31}" width="34" height="22" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>
            `).join('')}
          `).join('')}
        </svg>
      `;

    case 'amc8-2024-18':
      // Three concentric circles r=1 (26px), r=2 (52px), r=3 (78px) centered at (120, 100)
      // Shaded ring between r=1 and r=2 + shaded outer sector BOC (~108 deg, from -144 to -36 deg)
      return `
        <svg viewBox="0 0 240 200" class="problem-svg" role="img" aria-label="Three concentric circles of radii 1, 2, and 3 with shaded ring and sector BOC">
          <!-- Outer circle r=3 -->
          <circle cx="120" cy="100" r="78" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <!-- Outer shaded sector BOC (approx 108 deg: from angle -144° to -36°) -->
          <path d="M 120 100 L 57 54 A 78 78 0 0 1 183 54 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="1.6"/>
          <!-- Middle circle r=2 (fully shaded ring) -->
          <circle cx="120" cy="100" r="52" fill="#94A3B8" stroke="#1E293B" stroke-width="1.8"/>
          <!-- Inner circle r=1 (white) -->
          <circle cx="120" cy="100" r="26" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
          <!-- Angle rays from O to B and C -->
          <line x1="120" y1="100" x2="57" y2="54" stroke="#312E81" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="120" y1="100" x2="183" y2="54" stroke="#312E81" stroke-width="1.6" stroke-dasharray="4 3"/>
          <circle cx="120" cy="100" r="3" fill="#1E293B"/>
          <!-- Labels -->
          <text x="116" y="114" font-size="11" font-weight="800" fill="#1E293B">O</text>
          <text x="43" y="52" font-size="12" font-weight="800" fill="#312E81">B</text>
          <text x="187" y="52" font-size="12" font-weight="800" fill="#312E81">C</text>
          <text x="88" y="192" font-size="10.5" font-weight="600" fill="#475569">Radii: 1, 2, 3</text>
        </svg>
      `;

    case 'amc8-2024-24':
      // Two overlapping 45-45-90 mountains: left height 8, right height 12, overlap height h
      return `
        <svg viewBox="0 0 300 175" class="problem-svg" role="img" aria-label="Two overlapping 45-45-90 triangular mountain peaks of heights 8 and 12">
          <!-- Ground line -->
          <line x1="18" y1="148" x2="282" y2="148" stroke="#334155" stroke-width="2.2"/>
          <!-- Left mountain (height 8 -> 64px, base 128px, peak at x=94, y=84) -->
          <polygon points="30,148 94,84 158,148" fill="#C7D2FE" fill-opacity="0.7" stroke="#4F46E5" stroke-width="2.2"/>
          <!-- Right mountain (height 12 -> 96px, base 192px, peak at x=174, y=52) -->
          <polygon points="78,148 174,52 270,148" fill="#99F6E4" fill-opacity="0.55" stroke="#0D9488" stroke-width="2.2"/>
          <!-- Intersection point at x=118, y=108 (height h = 40px) -->
          <line x1="118" y1="108" x2="118" y2="148" stroke="#DC2626" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="118" cy="108" r="3.5" fill="#DC2626"/>
          <!-- Height guides -->
          <line x1="94" y1="84" x2="94" y2="148" stroke="#4F46E5" stroke-width="1.3" stroke-dasharray="3 3"/>
          <line x1="174" y1="52" x2="174" y2="148" stroke="#0D9488" stroke-width="1.3" stroke-dasharray="3 3"/>
          <!-- Labels -->
          <text x="80" y="122" font-size="11" font-weight="700" fill="#312E81">8</text>
          <text x="178" y="108" font-size="11" font-weight="700" fill="#115E59">12</text>
          <text x="122" y="132" font-size="12" font-weight="800" fill="#DC2626">h</text>
          <text x="88" y="76" font-size="10" font-weight="700" fill="#312E81">90°</text>
          <text x="168" y="45" font-size="10" font-weight="700" fill="#115E59">90°</text>
          <text x="42" y="143" font-size="9.5" font-weight="600" fill="#475569">45°</text>
          <text x="242" y="143" font-size="9.5" font-weight="600" fill="#475569">45°</text>
        </svg>
      `;

    case 'amc8-2025-18':
      // Left circle r=1 (shaded outside inscribed square), Right circle R (only 1/4 shaded outside inscribed square)
      return `
        <svg viewBox="0 0 300 155" class="problem-svg" role="img" aria-label="Circle of radius 1 with full shaded region outside inscribed square, and circle of radius R with one-quarter shaded">
          <!-- Left circle r=1 (38px) -->
          <circle cx="72" cy="72" r="38" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
          <rect x="45.1" y="45.1" width="53.8" height="53.8" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
          <text x="52" y="132" font-size="11.5" font-weight="700" fill="#334155">r = 1 (full)</text>

          <!-- Right circle R (54px) -->
          <circle cx="215" cy="72" r="54" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <!-- Shaded top cap (1/4 of region between circle and inscribed square) -->
          <path d="M 176.8 33.8 A 54 54 0 0 1 253.2 33.8 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="176.8" y="33.8" width="76.4" height="76.4" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>
          <text x="180" y="142" font-size="11.5" font-weight="700" fill="#334155">R = ? (1/4 shaded)</text>
        </svg>
      `;

    case 'amc8-2024-22':
      // Roll of tape cross-section: outer diameter 4 in (r=64), inner diameter 2 in (r=32)
      return `
        <svg viewBox="0 0 240 175" class="problem-svg" role="img" aria-label="Cross-section of roll of tape with outer diameter 4 inches and inner ring diameter 2 inches">
          <circle cx="120" cy="82" r="64" fill="#CBD5E1" stroke="#1E293B" stroke-width="2.2"/>
          <circle cx="120" cy="82" r="32" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>
          <!-- Diameter markers -->
          <line x1="56" y1="82" x2="184" y2="82" stroke="#4F46E5" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="108" y="76" font-size="11" font-weight="800" fill="#1E293B">2 in</text>
          <text x="72" y="164" font-size="11" font-weight="700" fill="#4F46E5">Outer diameter = 4 in</text>
        </svg>
      `;

    case 'amc8-2023-7':
      // Coordinate plane showing rectangle [15,16] x [3,5] and line y = (1/3)x touching (15,5)
      return `
        <svg viewBox="0 0 290 165" class="problem-svg" role="img" aria-label="Coordinate rectangle from (15,3) to (16,5) with lines AB and CD">
          <!-- Axes -->
          <line x1="20" y1="140" x2="275" y2="140" stroke="#94A3B8" stroke-width="1.6"/>
          <line x1="25" y1="15" x2="25" y2="148" stroke="#94A3B8" stroke-width="1.6"/>
          <!-- Line AB: y = x/3 from (0,0) -> (25,140) through (15,5) -> (220,75) to (18,6) -> (259,62) -->
          <line x1="25" y1="140" x2="265" y2="60" stroke="#4F46E5" stroke-width="2"/>
          <!-- Line CD: y = 10 - x/2 from (0,10) -> (25,20) through (15,2.5) -> (220,107.5) -->
          <line x1="25" y1="20" x2="265" y2="128" stroke="#0D9488" stroke-width="2"/>
          <!-- Rectangle [15,16] x [3,5]: x=220..233, y=75..101 -->
          <rect x="220" y="75" width="16" height="28" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
          <!-- Touch point (15,5) -->
          <circle cx="220" cy="75" r="4" fill="#DC2626"/>
          <!-- Labels -->
          <text x="195" y="68" font-size="10.5" font-weight="800" fill="#DC2626">(15, 5)</text>
          <text x="238" y="108" font-size="10" font-weight="700" fill="#B45309">(16, 3)</text>
          <text x="72" y="114" font-size="10.5" font-weight="700" fill="#4F46E5">Line AB: y = x/3</text>
          <text x="108" y="48" font-size="10.5" font-weight="700" fill="#0D9488">Line CD: y = 10 − x/2</text>
        </svg>
      `;

    case 'amc8-2023-23':
      // 3x3 grid showing one 2x2 large gray diamond + the 4 tile types on the right
      return `
        <svg viewBox="0 0 300 150" class="problem-svg" role="img" aria-label="3x3 grid containing a 2x2 gray diamond and the 4 possible gray-and-white tiles">
          <!-- 3x3 grid on left (each cell 34px, origin 20,20) -->
          <rect x="20" y="20" width="102" height="102" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
          <!-- Sample gray diamond in top-left 2x2 -->
          <polygon points="54,20 54,54 20,54" fill="#94A3B8"/>
          <polygon points="54,20 88,54 54,54" fill="#94A3B8"/>
          <polygon points="20,54 54,54 54,88" fill="#94A3B8"/>
          <polygon points="54,54 88,54 54,88" fill="#94A3B8"/>
          <!-- Grid lines -->
          <line x1="54" y1="20" x2="54" y2="122" stroke="#1E293B" stroke-width="1.5"/>
          <line x1="88" y1="20" x2="88" y2="122" stroke="#1E293B" stroke-width="1.5"/>
          <line x1="20" y1="54" x2="122" y2="54" stroke="#1E293B" stroke-width="1.5"/>
          <line x1="20" y1="88" x2="122" y2="88" stroke="#1E293B" stroke-width="1.5"/>
          <text x="30" y="139" font-size="10.5" font-weight="700" fill="#334155">Example 2×2 Diamond</text>

          <!-- 4 tile choices on right -->
          <text x="165" y="34" font-size="11" font-weight="700" fill="#334155">4 Random Tile Choices:</text>
          <!-- Tile 1 (bottom-right gray) -->
          <rect x="165" y="46" width="28" height="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <polygon points="193,46 193,74 165,74" fill="#94A3B8"/>
          <!-- Tile 2 (bottom-left gray) -->
          <rect x="205" y="46" width="28" height="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <polygon points="205,46 233,74 205,74" fill="#94A3B8"/>
          <!-- Tile 3 (top-right gray) -->
          <rect x="165" y="86" width="28" height="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <polygon points="165,86 193,86 193,114" fill="#94A3B8"/>
          <!-- Tile 4 (top-left gray) -->
          <rect x="205" y="86" width="28" height="28" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>
          <polygon points="205,86 233,86 205,114" fill="#94A3B8"/>
        </svg>
      `;

    default:
      return '';
  }
}
