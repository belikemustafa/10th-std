// Theme-Aware SVG Diagrams for Theorems, Textbook Questions & Basics Lab Drawings

window.MATHS_DIAGRAMS = {
  // ==================== 1. THEOREM & PROBLEM DIAGRAMS ====================
  getTheoremDiagram(chId, idx) {
    const key = `${chId}-${idx}`;
    const map = {
      '1-1': {
        caption: 'Visual Proof Flow · Proof by Contradiction for √2',
        svg: `<svg viewBox="0 0 560 115" width="100%" style="max-width:560px; display:block; margin:0 auto;">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-soft)"/>
            </marker>
          </defs>
          <rect x="8" y="20" width="118" height="68" rx="10" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2"/>
          <text x="67" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">1. Assume</text>
          <text x="67" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-eq)" font-family="JetBrains Mono,monospace">√2 = a / b</text>
          <text x="67" y="80" text-anchor="middle" font-size="10" fill="var(--ink-soft)">(coprime)</text>
          <path d="M126 54 H150" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#arr)"/>
          <rect x="154" y="20" width="118" height="68" rx="10" fill="var(--step2-bg)" stroke="var(--brk-round)" stroke-width="2"/>
          <text x="213" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">2. Square</text>
          <text x="213" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="var(--brk-round)" font-family="JetBrains Mono,monospace">2b² = a²</text>
          <text x="213" y="80" text-anchor="middle" font-size="10" fill="var(--ink-soft)">2 divides a</text>
          <path d="M272 54 H296" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#arr)"/>
          <rect x="300" y="20" width="118" height="68" rx="10" fill="var(--step4-bg)" stroke="var(--sign-mul)" stroke-width="2"/>
          <text x="359" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">3. Put a = 2c</text>
          <text x="359" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-mul)" font-family="JetBrains Mono,monospace">b² = 2c²</text>
          <text x="359" y="80" text-anchor="middle" font-size="10" fill="var(--ink-soft)">2 divides b</text>
          <path d="M418 54 H440" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#arr)"/>
          <rect x="444" y="20" width="108" height="68" rx="10" fill="var(--mistake-bg)" stroke="var(--sign-minus)" stroke-width="2"/>
          <text x="498" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sign-minus)">4. CLASH!</text>
          <text x="498" y="65" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Both ÷ by 2</text>
          <text x="498" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="var(--sign-plus)">⇒ Irrational!</text>
        </svg>`
      },
      '2-0': {
        caption: 'Diagram · Three Cases of Quadratic Zeroes (Count ONLY x-axis Crossings!)',
        svg: `<svg viewBox="0 0 540 130" width="100%" style="max-width:540px; display:block; margin:0 auto;">
          <!-- Case 1 -->
          <rect x="6" y="8" width="166" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="20" y1="78" x2="158" y2="78" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <path d="M42 26 Q89 138 136 26" fill="none" stroke="var(--sky)" stroke-width="3"/>
          <circle cx="64" cy="78" r="5" fill="var(--sign-plus)"/><circle cx="114" cy="78" r="5" fill="var(--sign-plus)"/>
          <text x="89" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-plus)">2 Distinct Zeroes</text>
          <!-- Case 2 -->
          <rect x="187" y="8" width="166" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="201" y1="88" x2="339" y2="88" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <path d="M225 22 Q270 154 315 22" fill="none" stroke="var(--sign-mul)" stroke-width="3"/>
          <circle cx="270" cy="88" r="5" fill="var(--sign-mul)"/>
          <text x="270" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-mul)">1 Zero (Touches)</text>
          <!-- Case 3 -->
          <rect x="368" y="8" width="166" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="382" y1="90" x2="520" y2="90" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <path d="M406 20 Q451 110 496 20" fill="none" stroke="var(--sign-minus)" stroke-width="3"/>
          <text x="451" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-minus)">0 Real Zeroes</text>
        </svg>`
      },
      '5-0': {
        caption: 'Visual Intuition · Gauss Pairing Trick (Every Pair Sums to the Same Number!)',
        svg: `<svg viewBox="0 0 520 120" width="100%" style="max-width:520px; display:block; margin:0 auto;">
          <rect x="10" y="10" width="500" height="100" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <text x="50" y="42" font-size="13" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">S =   1   +   2   +   3   +  ...  +   99  +  100</text>
          <text x="50" y="68" font-size="13" font-weight="800" fill="var(--sky)" font-family="JetBrains Mono,monospace">S =  100  +   99  +   98  +  ...  +    2  +    1</text>
          <line x1="40" y1="78" x2="480" y2="78" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <text x="50" y="98" font-size="13" font-weight="800" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">2S = 101  +  101  +  101  +  ...  +  101  +  101  (100 times!)</text>
        </svg>`
      },
      '6-0': {
        caption: 'Board Exam Proof Diagram · Theorem 6.1 (Thales / BPT — Draw This Exactly!)',
        svg: `<svg viewBox="0 0 460 190" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="178" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <polygon points="220,22 105,165 355,165" fill="var(--step1-bg)" stroke="var(--ink)" stroke-width="2.4"/>
          <line x1="162" y1="94" x2="288" y2="94" stroke="var(--brk-round)" stroke-width="3"/>
          <!-- Construction dotted lines -->
          <line x1="105" y1="165" x2="288" y2="94" stroke="var(--sky)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <line x1="355" y1="165" x2="162" y2="94" stroke="var(--sky)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <!-- Altitudes DM & EN -->
          <line x1="162" y1="94" x2="255" y2="59" stroke="var(--sign-plus)" stroke-width="2" stroke-dasharray="3 3"/>
          <line x1="288" y1="94" x2="188" y2="61" stroke="var(--sign-mul)" stroke-width="2" stroke-dasharray="3 3"/>
          <text x="220" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">A</text>
          <text x="90" y="170" font-size="12" font-weight="800" fill="var(--ink)">B</text>
          <text x="362" y="170" font-size="12" font-weight="800" fill="var(--ink)">C</text>
          <text x="146" y="96" font-size="12" font-weight="800" fill="var(--brk-round)">D</text>
          <text x="295" y="96" font-size="12" font-weight="800" fill="var(--brk-round)">E</text>
          <text x="260" y="55" font-size="11" font-weight="800" fill="var(--sign-plus)">M (90°)</text>
          <text x="145" y="57" font-size="11" font-weight="800" fill="var(--sign-mul)">N (90°)</text>
          <text x="225" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-soft)">DE ∥ BC · Join BE, CD · Draw DM ⊥ AC &amp; EN ⊥ AB</text>
        </svg>`
      },
      '7-0': {
        caption: 'Diagram · Distance Formula from Pythagoras Right Triangle',
        svg: `<svg viewBox="0 0 460 175" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="163" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="55" y1="145" x2="415" y2="145" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <line x1="75" y1="20" x2="75" y2="155" stroke="var(--ink-soft)" stroke-width="1.8"/>
          <polygon points="140,112 340,112 340,42" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2.5"/>
          <rect x="328" y="100" width="12" height="12" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
          <circle cx="140" cy="112" r="5" fill="var(--brk-round)"/><circle cx="340" cy="42" r="5" fill="var(--brk-round)"/>
          <text x="108" y="106" font-size="11.5" font-weight="800" fill="var(--ink)">P(x₁, y₁)</text>
          <text x="348" y="42" font-size="11.5" font-weight="800" fill="var(--ink)">Q(x₂, y₂)</text>
          <text x="240" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-mul)">Base = x₂ − x₁</text>
          <text x="392" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-plus)">y₂ − y₁</text>
          <text x="218" y="68" font-size="12" font-weight="800" fill="var(--sky)">PQ (Hypotenuse)</text>
        </svg>`
      },
      '8-0': {
        caption: 'Diagram · Right Triangle Sides for SOH–CAH–TOA & Pythagorean Identities',
        svg: `<svg viewBox="0 0 460 175" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="163" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <polygon points="120,145 320,145 320,38" fill="var(--step1-bg)" stroke="var(--ink)" stroke-width="2.5"/>
          <rect x="306" y="131" width="14" height="14" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <text x="106" y="150" font-size="12" font-weight="800" fill="var(--ink)">A</text>
          <text x="328" y="150" font-size="12" font-weight="800" fill="var(--ink)">B (90°)</text>
          <text x="324" y="34" font-size="12" font-weight="800" fill="var(--ink)">C</text>
          <text x="150" y="136" font-size="12" font-weight="800" fill="var(--brk-round)">∠A</text>
          <text x="378" y="95" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-plus)">Opposite (BC)</text>
          <text x="220" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sky)">Adjacent (AB)</text>
          <text x="180" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-mul)">Hypotenuse (AC)</text>
        </svg>`
      },
      '9-0': {
        caption: 'Diagram · Angle of Elevation (Up) vs Angle of Depression (Down)',
        svg: `<svg viewBox="0 0 500 160" width="100%" style="max-width:500px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="488" height="148" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="35" y1="130" x2="215" y2="130" stroke="var(--ink-soft)" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="35" y1="130" x2="205" y2="36" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="205" y1="36" x2="205" y2="130" stroke="var(--ink)" stroke-width="2.5"/>
          <text x="120" y="122" font-size="11" font-weight="800" fill="var(--sign-plus)">Elevation (Look UP)</text>
          <text x="205" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Object</text>

          <line x1="285" y1="36" x2="465" y2="36" stroke="var(--ink-soft)" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="285" y1="36" x2="455" y2="130" stroke="var(--brk-round)" stroke-width="3"/>
          <line x1="285" y1="36" x2="285" y2="130" stroke="var(--ink)" stroke-width="2.5"/>
          <text x="382" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="var(--brk-round)">Depression (Look DOWN)</text>
          <text x="455" y="144" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Object</text>
        </svg>`
      },
      '10-0': {
        caption: 'Board Exam Proof Diagram · Theorem 10.1 (Radius OP ⊥ Tangent XY)',
        svg: `<svg viewBox="0 0 440 175" width="100%" style="max-width:440px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="428" height="163" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <circle cx="190" cy="78" r="56" fill="var(--step4-bg)" stroke="var(--sign-mul)" stroke-width="2.5"/>
          <line x1="65" y1="134" x2="365" y2="134" stroke="var(--ink)" stroke-width="2.8"/>
          <line x1="190" y1="78" x2="190" y2="134" stroke="var(--sky)" stroke-width="2.8"/>
          <line x1="190" y1="78" x2="310" y2="134" stroke="var(--sign-minus)" stroke-width="2.2" stroke-dasharray="5 4"/>
          <rect x="190" y="122" width="12" height="12" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
          <circle cx="190" cy="78" r="4" fill="var(--ink)"/>
          <circle cx="190" cy="134" r="4.5" fill="var(--sky)"/>
          <circle cx="310" cy="134" r="4.5" fill="var(--sign-minus)"/>
          <text x="180" y="72" font-size="12" font-weight="800" fill="var(--ink)">O</text>
          <text x="186" y="152" font-size="12" font-weight="800" fill="var(--sky)">P</text>
          <text x="308" y="152" font-size="12" font-weight="800" fill="var(--sign-minus)">Q (outside)</text>
          <text x="72" y="152" font-size="12" font-weight="800" fill="var(--ink)">X</text>
          <text x="355" y="152" font-size="12" font-weight="800" fill="var(--ink)">Y</text>
          <text x="275" y="96" font-size="11.5" font-weight="800" fill="var(--sign-minus)">OQ &gt; OP</text>
        </svg>`
      },
      '10-1': {
        caption: 'Board Exam Proof Diagram · Theorem 10.2 (Equal Tangents PQ = PR via RHS)',
        svg: `<svg viewBox="0 0 460 175" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="163" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <circle cx="290" cy="88" r="56" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2.5"/>
          <line x1="90" y1="88" x2="290" y2="88" stroke="var(--ink-soft)" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="90" y1="88" x2="274" y2="34" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="90" y1="88" x2="274" y2="142" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="290" y1="88" x2="274" y2="34" stroke="var(--brk-round)" stroke-width="2.2"/>
          <line x1="290" y1="88" x2="274" y2="142" stroke="var(--brk-round)" stroke-width="2.2"/>
          <circle cx="90" cy="88" r="5" fill="var(--ink)"/><circle cx="290" cy="88" r="4" fill="var(--ink)"/>
          <text x="72" y="92" font-size="13" font-weight="800" fill="var(--ink)">P</text>
          <text x="298" y="92" font-size="13" font-weight="800" fill="var(--ink)">O</text>
          <text x="274" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-plus)">Q (90°)</text>
          <text x="274" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-plus)">R (90°)</text>
          <text x="172" y="50" font-size="11.5" font-weight="800" fill="var(--sign-plus)">PQ = PR</text>
        </svg>`
      },
      '11-0': {
        caption: 'Diagram · Minor Sector vs Minor Segment (Segment = Sector − ΔOAB)',
        svg: `<svg viewBox="0 0 460 165" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="153" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <circle cx="135" cy="84" r="58" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <path d="M135 84 L185 113 A58 58 0 0 1 85 113 Z" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>
          <text x="135" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">O (θ)</text>
          <text x="135" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-plus)">Sector = (θ/360)πr²</text>

          <circle cx="330" cy="84" r="58" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <path d="M380 113 A58 58 0 0 1 280 113 Z" fill="var(--step2-bg)" stroke="var(--brk-round)" stroke-width="2.5"/>
          <line x1="330" y1="84" x2="280" y2="113" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="330" y1="84" x2="380" y2="113" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="330" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--brk-round)">Segment = Sector − ΔOAB</text>
        </svg>`
      },
      '12-0': {
        caption: 'Diagram · Capsule & Dome Surface Area (Only Paintable Exposed Surfaces Count!)',
        svg: `<svg viewBox="0 0 460 145" width="100%" style="max-width:460px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="448" height="133" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <rect x="75" y="42" width="110" height="58" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2.5"/>
          <path d="M75 42 A29 29 0 0 0 75 100" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>
          <path d="M185 42 A29 29 0 0 1 185 100" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>
          <text x="130" y="75" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">Cylinder (2πrh)</text>
          <text x="130" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sign-plus)">+ 2 Hemispheres (4πr²)</text>

          <rect x="295" y="68" width="76" height="54" fill="var(--step4-bg)" stroke="var(--sign-mul)" stroke-width="2.5"/>
          <path d="M303 68 A30 30 0 0 1 363 68" fill="var(--step2-bg)" stroke="var(--brk-round)" stroke-width="2.5"/>
          <text x="333" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">Cube 6a²</text>
          <text x="333" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="var(--brk-round)">Dome +πr² net</text>
        </svg>`
      }
    };
    return map[key] || null;
  },

  getProblemDiagram(chId, pIdx) {
    const key = `${chId}-${pIdx}`;
    const map = {
      '4-1': {
        caption: 'Problem Diagram · Right Triangle (Base = x, Altitude = x − 7, Hyp = 13 cm)',
        svg: `<svg viewBox="0 0 380 140" width="100%" style="max-width:380px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="368" height="128" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <polygon points="85,112 275,112 275,28" fill="var(--step4-bg)" stroke="var(--ink)" stroke-width="2.4"/>
          <rect x="263" y="100" width="12" height="12" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
          <text x="180" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sky)">Base = x</text>
          <text x="322" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-plus)">x − 7</text>
          <text x="165" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="var(--brk-round)">13 cm</text>
        </svg>`
      },
      '6-0': {
        caption: 'Problem Diagram · Lamp-post (3.6 m) & Girl (0.9 m) Shadow',
        svg: `<svg viewBox="0 0 420 145" width="100%" style="max-width:420px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="408" height="133" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <polygon points="75,24 75,122 365,122" fill="var(--step1-bg)" stroke="var(--ink)" stroke-width="2.2"/>
          <line x1="275" y1="91" x2="275" y2="122" stroke="var(--brk-round)" stroke-width="3.2"/>
          <text x="42" y="75" font-size="11.5" font-weight="800" fill="var(--sky)">3.6 m</text>
          <text x="275" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--brk-round)">0.9 m</text>
          <text x="175" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ink)">BD = 4.8 m</text>
          <text x="320" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sign-plus)">Shadow = x</text>
        </svg>`
      },
      '9-0': {
        caption: 'Problem Diagram · Broken Tree Touching Ground at 30°',
        svg: `<svg viewBox="0 0 400 145" width="100%" style="max-width:400px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="388" height="133" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <polygon points="100,118 295,118 100,36" fill="var(--step3-bg)" stroke="var(--ink)" stroke-width="2.4"/>
          <text x="64" y="82" font-size="11.5" font-weight="800" fill="var(--sign-plus)">Stand (AB)</text>
          <text x="220" y="68" font-size="11.5" font-weight="800" fill="var(--sign-mul)">Broken Part (AC)</text>
          <text x="195" y="133" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sky)">Base = 8 m</text>
          <text x="255" y="112" font-size="12" font-weight="800" fill="var(--brk-round)">30°</text>
        </svg>`
      },
      '9-1': {
        caption: 'Problem Diagram · Building (20 m) + Tower (h) at 45° & 60°',
        svg: `<svg viewBox="0 0 400 165" width="100%" style="max-width:400px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="388" height="153" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <line x1="95" y1="142" x2="310" y2="142" stroke="var(--ink)" stroke-width="2.2"/>
          <line x1="310" y1="142" x2="310" y2="80" stroke="var(--sky)" stroke-width="4"/>
          <line x1="310" y1="80" x2="310" y2="24" stroke="var(--brk-round)" stroke-width="4"/>
          <line x1="95" y1="142" x2="310" y2="80" stroke="var(--sky)" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="95" y1="142" x2="310" y2="24" stroke="var(--brk-round)" stroke-width="2"/>
          <text x="348" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sky)">20 m</text>
          <text x="348" y="55" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--brk-round)">h = ?</text>
          <text x="155" y="136" font-size="11" font-weight="800" fill="var(--sky)">45°</text>
          <text x="130" y="112" font-size="11" font-weight="800" fill="var(--brk-round)">60°</text>
          <text x="200" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-soft)">Ground Distance x</text>
        </svg>`
      },
      '10-0': {
        caption: 'Problem Diagram · Concentric Circles (Outer r = 5 cm, Inner r = 3 cm)',
        svg: `<svg viewBox="0 0 380 155" width="100%" style="max-width:380px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="368" height="143" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <circle cx="190" cy="78" r="60" fill="none" stroke="var(--sky)" stroke-width="2.4"/>
          <circle cx="190" cy="78" r="36" fill="var(--step4-bg)" stroke="var(--sign-mul)" stroke-width="2.2"/>
          <line x1="142" y1="114" x2="238" y2="114" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="190" y1="78" x2="190" y2="114" stroke="var(--ink)" stroke-width="2"/>
          <line x1="190" y1="78" x2="142" y2="114" stroke="var(--brk-round)" stroke-width="2"/>
          <text x="188" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink)">O</text>
          <text x="204" y="100" font-size="11" font-weight="800" fill="var(--ink)">3 cm</text>
          <text x="152" y="92" font-size="11" font-weight="800" fill="var(--brk-round)">5 cm</text>
          <text x="190" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sign-plus)">A ← 4 cm → P ← 4 cm → B</text>
        </svg>`
      },
      '12-0': {
        caption: 'Problem Diagram · Medicine Capsule (Total 14 mm, Diameter 5 mm)',
        svg: `<svg viewBox="0 0 400 135" width="100%" style="max-width:400px; display:block; margin:0 auto;">
          <rect x="6" y="6" width="388" height="123" rx="10" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.5"/>
          <rect x="115" y="34" width="170" height="54" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2.5"/>
          <path d="M115 34 A27 27 0 0 0 115 88" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>
          <path d="M285 34 A27 27 0 0 1 285 88" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>
          <text x="200" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">h = 14 − 5 = 9 mm</text>
          <text x="98" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sign-plus)">2.5</text>
          <text x="302" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sign-plus)">2.5</text>
          <text x="200" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--brk-round)">Total Length = 14 mm  |  r = 2.5 mm</text>
        </svg>`
      }
    };
    return map[key] || null;
  },

  // ==================== 2. NOTEBOOK DRAWINGS FOR BASICS LAB ====================

  // Column Addition Drawing with Animated Carry Bubbles!
  drawAdditionSVG(a, b) {
    a = Math.max(0, Math.min(99999, Math.floor(Number(a) || 478)));
    b = Math.max(0, Math.min(99999, Math.floor(Number(b) || 365)));
    const sum = a + b;
    const len = Math.max(String(a).length, String(b).length, String(sum).length);
    const sa = String(a).padStart(len, ' ');
    const sb = String(b).padStart(len, ' ');
    const ss = String(sum).padStart(len, ' ');

    const carries = new Array(len).fill(0);
    let c = 0;
    for (let i = len - 1; i >= 0; i--) {
      const da = sa[i] === ' ' ? 0 : Number(sa[i]);
      const db = sb[i] === ' ' ? 0 : Number(sb[i]);
      const tot = da + db + c;
      c = Math.floor(tot / 10);
      if (i > 0) carries[i - 1] = c;
    }

    const placeAll = ['TTh', 'Th', 'H', 'T', 'O'];
    const places = placeAll.slice(placeAll.length - len);
    const colW = 46;
    const startX = 95;
    const width = Math.max(320, startX + len * colW + 40);

    let svg = `<svg viewBox="0 0 ${width} 200" width="100%" style="max-width:${width}px; display:block; margin:0 auto;">`;
    svg += `<rect x="4" y="4" width="${width - 8}" height="192" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.8"/>`;

    // Place headers & Carry circles
    for (let i = 0; i < len; i++) {
      const cx = startX + i * colW;
      svg += `<text x="${cx}" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink-soft)">${places[i] || ''}</text>`;
      if (carries[i] > 0) {
        svg += `<circle cx="${cx}" cy="52" r="13" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2"/>`;
        svg += `<text x="${cx}" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">+${carries[i]}</text>`;
      }
      svg += `<text x="${cx}" y="94" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${sa[i]}</text>`;
      svg += `<text x="${cx}" y="128" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${sb[i]}</text>`;
      svg += `<text x="${cx}" y="172" text-anchor="middle" font-size="24" font-weight="900" fill="var(--sky)" font-family="JetBrains Mono,monospace">${ss[i]}</text>`;
    }

    // Plus sign & rule line
    svg += `<text x="${startX - 36}" y="128" text-anchor="middle" font-size="24" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">+</text>`;
    svg += `<line x1="${startX - 48}" y1="142" x2="${startX + (len - 1) * colW + 24}" y2="142" stroke="var(--ink)" stroke-width="2.5"/>`;
    svg += `<line x1="${startX - 48}" y1="184" x2="${startX + (len - 1) * colW + 24}" y2="184" stroke="var(--ink)" stroke-width="2.5"/>`;
    svg += `</svg>`;
    return svg;
  },

  // Column Multiplication Drawing with Partial Products!
  drawMultiplicationSVG(a, b) {
    a = Math.max(1, Math.min(9999, Math.floor(Number(a) || 24)));
    b = Math.max(1, Math.min(999, Math.floor(Number(b) || 13)));
    const total = a * b;
    const bDigits = String(b).split('').reverse().map(Number);
    const partials = bDigits.map((d, i) => ({ raw: a * d, shifted: a * d * Math.pow(10, i), zeros: i, digit: d }));
    const maxLen = Math.max(String(total).length, String(a).length, String(b).length) + 1;
    const colW = 24;
    const rightX = 110 + maxLen * colW;
    const height = 130 + (partials.length > 1 ? partials.length * 32 + 46 : 40);
    const width = Math.max(360, rightX + 125);

    const drawAligned = (str, y, color, weight = 800) => {
      let s = '';
      const chars = String(str).split('').reverse();
      chars.forEach((ch, idx) => {
        const x = rightX - idx * colW;
        s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="20" font-weight="${weight}" fill="${color}" font-family="JetBrains Mono,monospace">${ch}</text>`;
      });
      return s;
    };

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px; display:block; margin:0 auto;">`;
    svg += `<rect x="4" y="4" width="${width - 8}" height="${height - 8}" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.8"/>`;
    svg += drawAligned(a, 42, 'var(--ink)');
    svg += drawAligned(b, 74, 'var(--ink)');
    svg += `<text x="${rightX - (maxLen) * colW}" y="74" font-size="22" font-weight="900" fill="var(--sign-mul)" font-family="JetBrains Mono,monospace">×</text>`;
    svg += `<line x1="${rightX - (maxLen) * colW - 8}" y1="86" x2="${rightX + 14}" y2="86" stroke="var(--ink)" stroke-width="2.4"/>`;

    let y = 116;
    if (partials.length === 1) {
      svg += drawAligned(total, y, 'var(--sky)', 900);
      svg += `<text x="${rightX + 26}" y="${y - 2}" font-size="11.5" font-weight="700" fill="var(--ink-soft)">← ${a} × ${b}</text>`;
    } else {
      const pCols = ['var(--sign-plus)', 'var(--brk-round)', 'var(--sign-div)'];
      partials.forEach((p, idx) => {
        svg += drawAligned(p.shifted, y, pCols[idx % 3]);
        svg += `<text x="${rightX + 22}" y="${y - 2}" font-size="11" font-weight="700" fill="${pCols[idx % 3]}">← ${a} × ${p.digit * Math.pow(10, p.zeros)}</text>`;
        y += 32;
      });
      svg += `<text x="${rightX - (maxLen) * colW}" y="${y - 34}" font-size="20" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">+</text>`;
      svg += `<line x1="${rightX - (maxLen) * colW - 8}" y1="${y - 18}" x2="${rightX + 14}" y2="${y - 18}" stroke="var(--ink)" stroke-width="2.4"/>`;
      svg += drawAligned(total, y + 12, 'var(--sky)', 900);
      svg += `<text x="${rightX + 22}" y="${y + 10}" font-size="11.5" font-weight="800" fill="var(--sky)">← Final Answer</text>`;
    }
    svg += `</svg>`;
    return svg;
  },

  // Long Division Bracket Drawing (divisor ) dividend with DMSB steps!)
  drawDivisionSVG(dividend, divisor) {
    dividend = Math.max(1, Math.min(99999, Math.floor(Number(dividend) || 156)));
    divisor = Math.max(1, Math.min(999, Math.floor(Number(divisor) || 12)));
    const sDiv = String(dividend);
    const digits = sDiv.split('').map(Number);

    let current = 0;
    let started = false;
    const rows = [];
    let qStr = '';

    for (let i = 0; i < digits.length; i++) {
      current = current * 10 + digits[i];
      if (current < divisor && !started && i < digits.length - 1) {
        qStr += ' ';
        continue;
      }
      started = true;
      const q = Math.floor(current / divisor);
      const prod = q * divisor;
      const rem = current - prod;
      qStr += String(q);
      rows.push({ endCol: i, current, prod, rem, nextDigit: i < digits.length - 1 ? digits[i + 1] : null });
      current = rem;
    }

    const colW = 24;
    const leftPad = 95;
    const height = Math.max(170, 95 + rows.length * 64 + 30);
    const width = Math.max(380, leftPad + digits.length * colW + 170);

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px; display:block; margin:0 auto;">`;
    svg += `<rect x="4" y="4" width="${width - 8}" height="${height - 8}" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.8"/>`;

    // Quotient on top
    for (let i = 0; i < qStr.length; i++) {
      if (qStr[i] !== ' ') {
        svg += `<text x="${leftPad + i * colW + 12}" y="38" text-anchor="middle" font-size="20" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">${qStr[i]}</text>`;
      }
    }
    svg += `<text x="${leftPad + digits.length * colW + 24}" y="36" font-size="11.5" font-weight="800" fill="var(--sign-plus)">← Quotient (${Math.floor(dividend / divisor)})</text>`;

    // Division bracket
    svg += `<path d="M ${leftPad - 8} 82 Q ${leftPad + 2} 65 ${leftPad - 4} 48 L ${leftPad + digits.length * colW + 8} 48" fill="none" stroke="var(--ink)" stroke-width="2.6"/>`;
    // Divisor
    svg += `<text x="${leftPad - 18}" y="76" text-anchor="end" font-size="20" font-weight="800" fill="var(--sign-div)" font-family="JetBrains Mono,monospace">${divisor}</text>`;
    // Dividend
    digits.forEach((d, i) => {
      svg += `<text x="${leftPad + i * colW + 12}" y="76" text-anchor="middle" font-size="20" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${d}</text>`;
    });

    // Step-by-step subtraction rows
    let y = 104;
    rows.forEach((r, idx) => {
      const rightX = leftPad + r.endCol * colW + 12;
      const pStr = String(r.prod);
      pStr.split('').reverse().forEach((ch, k) => {
        svg += `<text x="${rightX - k * colW}" y="${y}" text-anchor="middle" font-size="18" font-weight="800" fill="var(--sign-minus)" font-family="JetBrains Mono,monospace">${ch}</text>`;
      });
      svg += `<text x="${rightX - pStr.length * colW}" y="${y}" text-anchor="middle" font-size="18" font-weight="900" fill="var(--sign-minus)" font-family="JetBrains Mono,monospace">−</text>`;
      svg += `<line x1="${rightX - pStr.length * colW - 8}" y1="${y + 8}" x2="${rightX + 12}" y2="${y + 8}" stroke="var(--ink)" stroke-width="2"/>`;

      const remStr = r.nextDigit !== null ? `${r.rem}${r.nextDigit}` : String(r.rem);
      const remRightX = r.nextDigit !== null ? leftPad + (r.endCol + 1) * colW + 12 : rightX;
      remStr.split('').reverse().forEach((ch, k) => {
        const isBrought = r.nextDigit !== null && k === 0;
        svg += `<text x="${remRightX - k * colW}" y="${y + 30}" text-anchor="middle" font-size="18" font-weight="800" fill="${isBrought ? 'var(--sky)' : 'var(--ink)'}" font-family="JetBrains Mono,monospace">${ch}</text>`;
      });
      if (r.nextDigit !== null) {
        svg += `<text x="${leftPad + digits.length * colW + 24}" y="${y + 28}" font-size="11" font-weight="700" fill="var(--sky)">← Bring down ${r.nextDigit}</text>`;
      } else {
        svg += `<text x="${leftPad + digits.length * colW + 24}" y="${y + 28}" font-size="11.5" font-weight="800" fill="var(--sign-mul)">← Remainder (${r.rem})</text>`;
      }
      y += 60;
    });

    svg += `</svg>`;
    return svg;
  },

  // Prime Division Ladder + Overlapping Venn Diagram for HCF & LCM!
  drawHcfLcmSVG(a, b) {
    a = Math.max(2, Math.min(9999, Math.floor(Number(a) || 24)));
    b = Math.max(2, Math.min(9999, Math.floor(Number(b) || 36)));
    const fa = window.MATHS_BASICS.primeFactors(a);
    const fb = window.MATHS_BASICS.primeFactors(b);

    // Compute multiset intersection (HCF) and leftover primes
    const fbCopy = [...fb];
    const common = [];
    const onlyA = [];
    fa.forEach(p => {
      const idx = fbCopy.indexOf(p);
      if (idx !== -1) {
        common.push(p);
        fbCopy.splice(idx, 1);
      } else {
        onlyA.push(p);
      }
    });
    const onlyB = fbCopy;

    const hcf = common.reduce((acc, v) => acc * v, 1);
    const lcm = [...onlyA, ...common, ...onlyB].reduce((acc, v) => acc * v, 1);

    // Build ladder steps helper
    const buildLadder = (num, startX) => {
      const fs = window.MATHS_BASICS.primeFactors(num);
      let cur = num;
      let s = `<text x="${startX + 34}" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink-soft)">Ladder for ${num}</text>`;
      let y = 48;
      fs.forEach((p, idx) => {
        s += `<text x="${startX + 12}" y="${y}" text-anchor="end" font-size="14" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">${p}</text>`;
        s += `<text x="${startX + 30}" y="${y}" font-size="14" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${cur}</text>`;
        s += `<line x1="${startX + 20}" y1="${y - 14}" x2="${startX + 20}" y2="${y + 8}" stroke="var(--ink-soft)" stroke-width="2"/>`;
        s += `<line x1="${startX + 20}" y1="${y + 8}" x2="${startX + 80}" y2="${y + 8}" stroke="var(--ink-soft)" stroke-width="1.6"/>`;
        cur = cur / p;
        y += 26;
      });
      s += `<text x="${startX + 30}" y="${y}" font-size="14" font-weight="800" fill="var(--ink-soft)" font-family="JetBrains Mono,monospace">1</text>`;
      return { svg: s, h: y + 18 };
    };

    const ladA = buildLadder(a, 24);
    const ladB = buildLadder(b, 140);
    const height = Math.max(210, ladA.h, ladB.h);

    let svg = `<svg viewBox="0 0 540 ${height}" width="100%" style="max-width:540px; display:block; margin:0 auto;">`;
    svg += `<rect x="4" y="4" width="532" height="${height - 8}" rx="12" fill="var(--svg-bg)" stroke="var(--border)" stroke-width="1.8"/>`;
    svg += ladA.svg + ladB.svg;

    // Venn Diagram on the right
    svg += `<text x="392" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink-soft)">Prime Venn Diagram</text>`;
    svg += `<circle cx="352" cy="105" r="60" fill="var(--step1-bg)" fill-opacity="0.7" stroke="var(--sky)" stroke-width="2.5"/>`;
    svg += `<circle cx="432" cy="105" r="60" fill="var(--step2-bg)" fill-opacity="0.7" stroke="var(--brk-round)" stroke-width="2.5"/>`;
    svg += `<text x="320" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sky)">Only ${a}</text>`;
    svg += `<text x="464" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="var(--brk-round)">Only ${b}</text>`;
    svg += `<text x="392" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sign-plus)">COMMON</text>`;
    svg += `<text x="320" y="112" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${onlyA.length ? onlyA.join(',') : '—'}</text>`;
    svg += `<text x="392" y="112" text-anchor="middle" font-size="14" font-weight="900" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">${common.length ? common.join('×') : '1'}</text>`;
    svg += `<text x="464" y="112" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${onlyB.length ? onlyB.join(',') : '—'}</text>`;
    svg += `<text x="392" y="185" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sign-plus)">Middle = HCF (${hcf})   |   ALL = LCM (${lcm})</text>`;
    svg += `</svg>`;
    return svg;
  }
};
