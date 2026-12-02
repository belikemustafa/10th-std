// Class X Mathematics — Part II (Chapters 8 to 14)
// Rich Formulas, Deeply Explained Theorems + Board Exam Mark Splits, Solved Problems + Marks, and 5 MCQs per chapter

window.CLASS_X_CHAPTERS = window.CLASS_X_CHAPTERS || [];

window.CLASS_X_CHAPTERS.push(
  // ==================== CHAPTER 8 ====================
  {
    id: 8, part: 2, color: '#dc2626', vizType: 'trigTriangle',
    title: 'Introduction to Trigonometry',
    subtitle: 'Trigonometric Ratios, Specific Angles (0°–90°) & Identities',
    formulas: [
      { name: 'Primary Ratios (SOH – CAH – TOA)', expr: 'sin A = Opp / Hyp  |  cos A = Adj / Hyp  |  tan A = Opp / Adj', note: 'Opposite & Adjacent swap depending on whether you stand at ∠A or ∠C!' },
      { name: 'Reciprocal Ratios', expr: 'cosec A = 1 / sin A  |  sec A = 1 / cos A  |  cot A = 1 / tan A', note: 'Means sin A × cosec A = 1, cos A × sec A = 1, tan A × cot A = 1!' },
      { name: 'Quotient Identities', expr: 'tan A = sin A / cos A   |   cot A = cos A / sin A', note: 'Master trick for proving identities: convert everything into sin and cos!' },
      { name: 'Pythagorean Identity 1 (Master)', expr: 'sin² A + cos² A = 1   (⇒ sin² A = 1 − cos² A)', note: 'True for all 0° ≤ A ≤ 90°.' },
      { name: 'Pythagorean Identity 2', expr: '1 + tan² A = sec² A   (⇒ sec² A − tan² A = 1)', note: 'True for 0° ≤ A < 90°.' },
      { name: 'Pythagorean Identity 3', expr: '1 + cot² A = cosec² A   (⇒ cosec² A − cot² A = 1)', note: 'True for 0° < A ≤ 90°.' },
      { name: 'Standard Angles Memory Trick (0°, 30°, 45°, 60°, 90°)', expr: 'sin: 0, 1/2, 1/√2, √3/2, 1  |  cos: 1, √3/2, 1/√2, 1/2, 0  |  tan: 0, 1/√3, 1, √3, N.D.', note: 'Write √(0/4), √(1/4), √(2/4), √(3/4), √(4/4) for sin — reverse for cos!' }
    ],
    theorems: [
      {
        name: 'Proof of the Three Pythagorean Trigonometric Identities',
        totalMarks: '2–3 Marks',
        statement: 'In right ΔABC (∠B = 90°): (1) sin² A + cos² A = 1,  (2) 1 + tan² A = sec² A,  (3) 1 + cot² A = cosec² A.',
        intuition: 'All three identities are literally just Pythagoras Theorem (AB² + BC² = AC²) divided by one of the three sides squared! Divide by AC² → Identity 1; divide by AB² → Identity 2; divide by BC² → Identity 3!',
        proofSteps: [
          { title: 'Start with Pythagoras Theorem', marks: '½ Mark', math: 'AB² + BC² = AC²   (in right ΔABC, right-angled at B)', tip: 'Draw a quick right triangle labeling Hyp = AC, Opp = BC, Adj = AB.' },
          { title: 'Divide by AC² for Identity 1', marks: '1 Mark', math: '(AB/AC)² + (BC/AC)² = (AC/AC)²  ⇒  cos² A + sin² A = 1', tip: 'AB/AC = cos A and BC/AC = sin A.' },
          { title: 'Divide by AB² (or BC²) for Identities 2 & 3', marks: '1 Mark', math: '1 + (BC/AB)² = (AC/AB)² ⇒ 1 + tan² A = sec² A   |   cot² A + 1 = cosec² A', tip: 'All three come from ONE single equation!' }
        ],
        mistake: 'Writing sin² A as sin A² (which means sine of A-squared) or thinking sin A = sin × A loses marks!'
      }
    ],
    solved: [
      {
        q: 'Exercise 8.3 Q4(vi): Prove that √[ (1 + sin A) / (1 − sin A) ] = sec A + tan A.',
        totalMarks: '3 Marks (Super Frequent Board Proof!)',
        trick: 'Multiply top and bottom inside the root by (1 + sin A) — the denominator turns into 1 − sin² A = cos² A!',
        steps: [
          { title: 'Rationalise inside the square root', marks: '1 Mark', math: 'LHS = √[ (1 + sin A)(1 + sin A) / (1 − sin A)(1 + sin A) ]', tip: 'Use (a − b)(a + b) = a² − b² in the denominator!' },
          { title: 'Apply identity 1 − sin² A = cos² A', marks: '1 Mark', math: '= √[ (1 + sin A)² / (1 − sin² A) ] = √[ (1 + sin A)² / cos² A ]', tip: 'Now BOTH numerator and denominator are perfect squares!' },
          { title: 'Take square root & split fraction', marks: '1 Mark', math: '= (1 + sin A) / cos A = (1 / cos A) + (sin A / cos A) = sec A + tan A = RHS', tip: 'Clean 3/3 marks!' }
        ]
      },
      {
        q: 'Exercise 8.2 Q3: If tan(A + B) = √3 and tan(A − B) = 1/√3 (0° < A + B ≤ 90°, A > B), find A and B.',
        totalMarks: '2 Marks',
        trick: 'Match √3 → tan 60° and 1/√3 → tan 30°, then ADD both equations!',
        steps: [
          { title: 'Convert trig values to angles', marks: '1 Mark', math: 'A + B = 60° ...(1)   |   A − B = 30° ...(2)', tip: '½ mark for each angle equation!' },
          { title: 'Add Eq(1) and Eq(2) to find A & B', marks: '1 Mark', math: '2A = 90° ⇒ A = 45°   |   B = 60° − 45° = 15°', tip: 'Check: 45° + 15° = 60° and 45° − 15° = 30° ✓!' }
        ]
      }
    ],
    mcqs: [
      { q: '9 sec² A − 9 tan² A equals:', opts: ['1', '9', '8', '0'], ans: 1, exp: '9(sec² A − tan² A) = 9 × 1 = 9.' },
      { q: '(1 + tan² A) / (1 + cot² A) equals:', opts: ['sec² A', '−1', 'cot² A', 'tan² A'], ans: 3, exp: 'sec² A / cosec² A = (1/cos² A) ÷ (1/sin² A) = sin² A / cos² A = tan² A.' },
      { q: 'If sin A = 3/4, then cos A equals:', opts: ['√7 / 4', '4 / √7', '3 / √7', '1 / 4'], ans: 0, exp: 'Adj = √(4² − 3²) = √(16 − 9) = √7 ⇒ cos A = √7 / 4.' },
      { q: '(sec A + tan A)(1 − sin A) equals:', opts: ['sec A', 'sin A', 'cosec A', 'cos A'], ans: 3, exp: '[(1 + sin A)/cos A](1 − sin A) = (1 − sin² A)/cos A = cos² A / cos A = cos A.' },
      { q: 'Value of (1 − tan² 45°) / (1 + tan² 45°) is:', opts: ['tan 90°', '1', 'sin 45°', '0'], ans: 3, exp: 'tan 45° = 1 ⇒ (1 − 1) / (1 + 1) = 0 / 2 = 0.' }
    ]
  },

  // ==================== CHAPTER 9 ====================
  {
    id: 9, part: 2, color: '#0d9488', vizType: 'elevation',
    title: 'Applications of Trigonometry',
    subtitle: 'Heights & Distances, Angle of Elevation & Angle of Depression',
    formulas: [
      { name: 'Height & Ground Distance (Most Used!)', expr: 'tan θ = Height (Opp) / Ground Distance (Adj)', note: 'Used in 80% of tower, building, shadow, and river-width problems!' },
      { name: 'Slant / Rope / Ladder / Kite String', expr: 'sin θ = Height (Opp) / Slant Length (Hyp)', note: 'Use sin θ whenever a tilted rope, slide, kite string, or ladder is involved!' },
      { name: '45° Instant Equality Shortcut', expr: 'tan 45° = 1   ⇒   Height = Base Distance', note: 'Whenever you see 45° in a right triangle, the two legs are EQUAL!' },
      { name: '30° and 60° Multipliers', expr: 'At 60°: Height = Base × √3   |   At 30°: Base = Height × √3', note: 'Quick mental check! Remember √3 ≈ 1.732.' },
      { name: 'Angle of Depression Conversion', expr: 'Angle of Depression (from top) = Angle of Elevation (from bottom)', note: 'Equal because horizontal lines are parallel (alternate interior angles)!' },
      { name: 'Tall Observer Rule', expr: 'Total Tower Height = Triangle Opposite Side + Observer’s Height', note: 'Never forget to add the boy/girl’s height (e.g., 1.5 m) at the end!' }
    ],
    theorems: [
      {
        name: 'Board Exam Blueprint for Heights & Distances Questions',
        totalMarks: '3 or 4 Marks (Guaranteed Long Question!)',
        statement: 'Every Heights & Distances problem follows a strict 4-part marking rubric: Neat labelled diagram → Identify two right triangles → Apply tan/sin ratios → Solve & state final answer with units.',
        intuition: 'Even if you have TWO angles (like 30° and 60°), there is ALWAYS a shared side (either the tower height h or ground distance x)! Write two tan equations, substitute the shared side, and solve!',
        proofSteps: [
          { title: 'Draw neat labelled diagram with horizontal line', marks: '1 Mark', math: 'Label right angle 90°, heights, distances, and angles (30°/45°/60°)', tip: 'Board examiners award 1 full mark ONLY if the diagram is neat and accurate!' },
          { title: 'Apply trig ratio in Right Triangle 1', marks: '1 Mark', math: 'In right ΔABC: tan 60° = h / x  ⇒  h = x√3', tip: 'Always name the right triangle you are working in.' },
          { title: 'Apply trig ratio in Right Triangle 2', marks: '1 Mark', math: 'In right ΔABD: tan 30° = h / (x + d)  ⇒  1/√3 = h / (x + d)', tip: 'Substitute h = x√3 here!' },
          { title: 'Solve algebraically & write units', marks: '1 Mark', math: '3x = x + d ⇒ x = d/2,  h = (d√3)/2  (in metres!)', tip: 'Always rationalise denominators if √3 is on the bottom (multiply by √3/√3).' }
        ],
        mistake: 'Forgetting to draw the dotted horizontal eye-level line for Angles of Depression loses ½ mark immediately!'
      }
    ],
    solved: [
      {
        q: 'Exercise 9.1 Q2: A tree breaks due to storm so the top touches the ground at 30°, 8 m from the foot. Find total height of the tree.',
        totalMarks: '3 Marks',
        trick: 'Total tree height = Standing part (Opp) + Broken bent part (Hyp)! Don’t forget to ADD both!',
        steps: [
          { title: 'Draw right triangle (Base = 8 m, Angle = 30°)', marks: '½ Mark', math: 'Standing height = AB,  Broken part = AC,  Base BC = 8 m', tip: 'Original tree height = AB + AC.' },
          { title: 'Find standing part AB using tan 30°', marks: '1 Mark', math: 'tan 30° = AB / 8  ⇒  1/√3 = AB / 8  ⇒  AB = 8 / √3 m', tip: 'Keep √3 in denominator until you add both parts!' },
          { title: 'Find broken part AC using cos 30°', marks: '1 Mark', math: 'cos 30° = 8 / AC  ⇒  √3/2 = 8 / AC  ⇒  AC = 16 / √3 m', tip: 'Same denominator √3 makes adding super clean!' },
          { title: 'Add & rationalise for Total Height', marks: '½ Mark', math: 'Total = (8/√3) + (16/√3) = 24/√3 = (24√3)/3 = 8√3 m', tip: 'Final answer: 8√3 m!' }
        ]
      },
      {
        q: 'Exercise 9.1 Q7: From a point on the ground, angles of elevation of bottom and top of a tower fixed on a 20 m building are 45° and 60°. Find tower height.',
        totalMarks: '4 Marks',
        trick: '45° gives Ground Distance = 20 m instantly! Then use tan 60° on the big triangle!',
        steps: [
          { title: 'Label diagram (Building BC = 20 m, Tower AB = h)', marks: '1 Mark', math: 'Total height AC = (20 + h) m,  Ground distance CD = x m', tip: 'Right triangles are ΔBCD (45°) and ΔACD (60°).' },
          { title: 'In right ΔBCD (45°)', marks: '1 Mark', math: 'tan 45° = BC / CD  ⇒  1 = 20 / x  ⇒  x = 20 m', tip: 'Easy! Ground distance = 20 m.' },
          { title: 'In right ΔACD (60°)', marks: '1 Mark', math: 'tan 60° = AC / CD  ⇒  √3 = (20 + h) / 20  ⇒  20 + h = 20√3', tip: 'Substitute x = 20.' },
          { title: 'Solve for tower height h', marks: '1 Mark', math: 'h = 20√3 − 20 = 20(√3 − 1) m', tip: 'Factor out 20 for the clean textbook answer!' }
        ]
      }
    ],
    mcqs: [
      { q: 'If the shadow of a vertical pole equals √3 times its height, the Sun’s altitude is:', opts: ['30°', '45°', '60°', '90°'], ans: 0, exp: 'tan θ = h / (h√3) = 1/√3 ⇒ θ = 30°.' },
      { q: 'A kite flies at 60 m height with string inclined at 60° to ground. String length is:', opts: ['40√3 m', '60√3 m', '120 m', '30√3 m'], ans: 0, exp: 'sin 60° = 60/L ⇒ √3/2 = 60/L ⇒ L = 120/√3 = 40√3 m.' },
      { q: 'A 1.5 m tall observer stands 28.5 m from a chimney; angle of elevation is 45°. Chimney height is:', opts: ['28.5 m', '27 m', '30 m', '31.5 m'], ans: 2, exp: 'Opposite = 28.5 × tan 45° = 28.5 m. Add observer height: 28.5 + 1.5 = 30 m!' },
      { q: 'As you walk TOWARDS a building, the angle of elevation of its top:', opts: ['Decreases', 'Increases', 'Stays constant', 'Becomes 0°'], ans: 1, exp: 'Closer to the base means you tilt your head higher → angle increases!' },
      { q: 'From top of a 7 m building, angle of elevation of cable tower top is 60° and depression of its foot is 45°. Tower height is:', opts: ['7√3 m', '7(√3 + 1) m', '7(√3 − 1) m', '14 m'], ans: 1, exp: 'Distance = 7 m (from 45°). Upper part = 7√3 m. Total = 7 + 7√3 = 7(√3 + 1) m.' }
    ]
  },

  // ==================== CHAPTER 10 ====================
  {
    id: 10, part: 2, color: '#b45309', vizType: 'circleTangent',
    title: 'Circles',
    subtitle: 'Tangents, Secants, Theorem 10.1 & Theorem 10.2 (Equal Tangents)',
    formulas: [
      { name: 'Tangent–Radius Right Angle', expr: 'OP ⊥ XY   ⇒   ∠OPQ = 90°', note: 'Radius at point of contact is ALWAYS perpendicular to the tangent.' },
      { name: 'Tangent Length by Pythagoras', expr: 'PQ = √(OQ² − r²)', note: 'OQ = distance from centre to external point Q, r = radius.' },
      { name: 'Equal External Tangents', expr: 'PQ = PR   (from external point P)', note: 'Also OP bisects ∠QPR and ∠QOR!' },
      { name: 'Supplementary Central & Tangent Angles', expr: '∠PTQ + ∠POQ = 180°', note: 'Quick 1-mark shortcut: ∠PTQ = 180° − ∠POQ!' },
      { name: 'Chord–Tangent Angle Relation (Ex 2)', expr: '∠PTQ = 2 × ∠OPQ', note: 'Classic 3-mark proof question from Textbook Example 2.' },
      { name: 'Circumscribed Quadrilateral Rule (Ex 10.2 Q8)', expr: 'AB + CD = AD + BC', note: 'Sum of opposite sides of a quadrilateral circumscribing a circle are EQUAL!' }
    ],
    theorems: [
      {
        name: 'Theorem 10.1 — Tangent is Perpendicular to Radius',
        totalMarks: '3 Marks (Board Exam Theorem!)',
        statement: 'The tangent at any point of a circle is perpendicular to the radius through the point of contact.',
        intuition: 'Every point Q on the tangent (other than the touching point P) lies OUTSIDE the circle, so its distance OQ from the centre is strictly longer than the radius OP! Since the shortest distance from a point to a line is always the perpendicular, OP MUST be perpendicular to the tangent!',
        proofSteps: [
          { title: 'Given, To Prove & Diagram', marks: '1 Mark', math: 'Circle centre O, tangent XY at point of contact P.  To Prove: OP ⊥ XY', tip: 'Draw a clean circle, tangent XY, radius OP, and outside point Q on XY.' },
          { title: 'Take any other point Q on XY', marks: '1 Mark', math: 'Q lies outside the circle (else XY would be a secant!)  ⇒  OQ > OP', tip: 'Explain WHY Q must lie outside the circle!' },
          { title: 'Apply shortest-distance property', marks: '1 Mark', math: 'OP is the shortest distance from O to line XY  ⇒  OP ⊥ XY', tip: 'Short, crisp, full 3/3 marks!' }
        ],
        mistake: 'Forgetting to state WHY Q lies outside the circle ("if Q were inside, XY would become a secant") costs ½ mark!'
      },
      {
        name: 'Theorem 10.2 — Equal Lengths of Tangents from an External Point',
        totalMarks: '3 Marks (MOST ASKED 3-MARK THEOREM IN BOARD EXAMS!)',
        statement: 'The lengths of tangents drawn from an external point to a circle are equal.',
        intuition: 'Join centre O to P, Q, and R. You get two mirror-image right triangles (ΔOQP and ΔORP) sharing the same hypotenuse OP and having equal radii OQ = OR! By RHS congruence, they are identical twins → PQ = PR!',
        proofSteps: [
          { title: 'Given, To Prove, Diagram & Construction', marks: '1 Mark', math: 'Given: Tangents PQ, PR from external P.  Join OP, OQ, OR.  To Prove: PQ = PR', tip: 'Mark 90° symbols at Q and R cleanly!' },
          { title: 'Compare right ΔOQP and right ΔORP', marks: '1 Mark', math: '∠OQP = ∠ORP = 90° (Thm 10.1)  |  OP = OP (Common)  |  OQ = OR (Radii)', tip: 'State the reason in brackets beside EVERY equality!' },
          { title: 'Apply RHS Congruence & CPCT', marks: '1 Mark', math: 'ΔOQP ≅ ΔORP (RHS)  ⇒  PQ = PR (CPCT)', tip: 'Guaranteed 3/3 marks when neat and complete!' }
        ],
        mistake: 'Writing "SAS" instead of "RHS" congruence loses ½–1 mark! Always write RHS (Right angle–Hypotenuse–Side).'
      }
    ],
    solved: [
      {
        q: 'Exercise 10.2 Q7: Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.',
        totalMarks: '2 Marks',
        trick: 'Chord AB touches the inner circle at P → OP ⊥ AB (Thm 10.1) AND perpendicular from centre bisects the chord!',
        steps: [
          { title: 'Form right ΔOPA', marks: '½ Mark', math: 'OA = 5 cm (outer radius),  OP = 3 cm (inner radius),  ∠OPA = 90°', tip: 'AB is tangent to smaller circle at P ⇒ OP ⊥ AB.' },
          { title: 'Find half-chord AP by Pythagoras', marks: '1 Mark', math: 'AP = √(OA² − OP²) = √(5² − 3²) = √(25 − 9) = √16 = 4 cm', tip: 'Classic (3, 4, 5) right triangle!' },
          { title: 'Double AP to get full chord AB', marks: '½ Mark', math: 'AB = 2 × AP = 2 × 4 = 8 cm', tip: 'Perpendicular from centre bisects chord ⇒ AB = 8 cm!' }
        ]
      },
      {
        q: 'Exercise 10.2 Q8: A quadrilateral ABCD circumscribes a circle. Prove that AB + CD = AD + BC.',
        totalMarks: '3 Marks',
        trick: 'Apply Theorem 10.2 at all 4 corners (A, B, C, D) keeping AB & CD segments on the LHS, then ADD all 4!',
        steps: [
          { title: 'Label contact points P, Q, R, S on AB, BC, CD, DA', marks: '½ Mark', math: 'Tangents from A, B, C, D are equal by Theorem 10.2', tip: 'Always put segments belonging to AB and CD on the LEFT side!' },
          { title: 'Write all 4 equal-tangent equations', marks: '1 Mark', math: 'AP = AS ...(1)  |  BP = BQ ...(2)  |  CR = CQ ...(3)  |  DR = DS ...(4)', tip: 'Notice AP+BP = AB and CR+DR = CD!' },
          { title: 'Add equations (1)+(2)+(3)+(4)', marks: '1½ Marks', math: '(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)  ⇒  AB + CD = AD + BC', tip: 'Grouping pairs cleanly wins full 3/3 marks!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Number of tangents from a point INSIDE a circle is:', opts: ['0', '1', '2', 'Infinite'], ans: 0, exp: 'Every line through an inside point cuts the circle at 2 points (secant) → 0 tangents.' },
      { q: 'Tangent PQ at point P of a circle of radius 5 cm meets line through centre O at Q so OQ = 12 cm. Length PQ is:', opts: ['12 cm', '13 cm', '8.5 cm', '√119 cm'], ans: 3, exp: 'PQ = √(12² − 5²) = √(144 − 25) = √119 cm!' },
      { q: 'If tangents PA and PB from P are inclined at 80° to each other, then ∠POA equals:', opts: ['50°', '60°', '70°', '80°'], ans: 0, exp: '∠OPA = 80°/2 = 40°, ∠OAP = 90° ⇒ ∠POA = 180° − 90° − 40° = 50°.' },
      { q: 'A parallelogram circumscribing a circle is always a:', opts: ['Rectangle', 'Rhombus', 'Trapezium', 'Kite only'], ans: 1, exp: 'AB + CD = AD + BC and opposite sides equal ⇒ 2AB = 2BC ⇒ AB = BC ⇒ Rhombus!' },
      { q: 'The common point of a tangent and a circle is called:', opts: ['Chord', 'Secant', 'Point of contact', 'Centre'], ans: 2, exp: 'By definition, it is the point of contact.' }
    ]
  },

  // ==================== CHAPTER 11 ====================
  {
    id: 11, part: 2, color: '#16a34a', vizType: 'sector',
    title: 'Areas Related to Circles',
    subtitle: 'Arc Length, Minor & Major Sector, and Minor & Major Segment',
    formulas: [
      { name: 'Circle Circumference & Area', expr: 'C = 2 × π × r   |   Area = π × r²', note: 'Use π = 22/7 unless π = 3.14 is specifically stated!' },
      { name: 'Length of an Arc (angle θ)', expr: 'l = (θ / 360) × 2 × π × r', note: 'Part of the outer boundary of a pizza slice.' },
      { name: 'Area of Minor Sector', expr: 'Area = (θ / 360) × π × r²   =   (1 / 2) × l × r', note: 'Neat bonus formula: Sector Area = ½ × (Arc Length) × r!' },
      { name: 'Area of Major Sector', expr: 'Major Sector = πr² − Minor Sector = [ (360 − θ) / 360 ] × πr²', note: 'Reflex angle is (360° − θ).' },
      { name: 'Area of Minor Segment', expr: 'Segment Area = [ (θ / 360) × πr² ] − Area(ΔOAB)', note: 'Subtract the central isosceles triangle from the sector!' },
      { name: 'Quick Triangle Area Formulas for ΔOAB', expr: 'θ=90°: (1/2)r²  |  θ=60°: (√3/4)r²  |  θ=120°: (√3/4)r²', note: 'Amazing exam fact: ΔOAB has the EXACT SAME area (√3/4)r² for both 60° and 120°!' },
      { name: 'Quadrant & Clock Minute Hand', expr: 'Quadrant Area = (1/4)πr²  |  Minute hand moves 6° per minute (30° in 5 min)', note: 'Used in Exercise 11.1 Q2, Q3, and Q8 (tied horse).' }
    ],
    theorems: [
      {
        name: 'Unitary Method Derivation of Sector Area & Segment Area',
        totalMarks: '2–3 Marks',
        statement: 'Sector Area = (θ/360) × πr², Arc Length = (θ/360) × 2πr, and Minor Segment = Minor Sector − Area(ΔOAB).',
        intuition: 'A full circle is 360°. So a slice with central angle θ is simply the fraction (θ / 360) of the whole pizza! Cut off the straight chord triangle ΔOAB and the curved crust piece left over is the segment.',
        proofSteps: [
          { title: 'For 360° angle → full area πr²', marks: '½ Mark', math: 'For 1° angle → area = πr² / 360', tip: 'Pure unitary method!' },
          { title: 'For θ° angle → multiply by θ', marks: '1 Mark', math: 'Area of sector = (θ / 360) × πr²   |   Arc length = (θ / 360) × 2πr', tip: 'Exact same unitary logic gives arc length.' },
          { title: 'Segment = Sector − Triangle', marks: '½ Mark', math: 'Area(Major Segment) = πr² − Area(Minor Segment)', tip: 'Always double-check whether the question asks for Minor or Major!' }
        ],
        mistake: 'Using π = 22/7 when the question specifically prints "(Use π = 3.14)" gives slightly different decimals and can lose ½ mark!'
      }
    ],
    solved: [
      {
        q: 'Exercise 11.1 Q5: In a circle of radius 21 cm, an arc subtends 60° at centre. Find (i) arc length, (ii) sector area, (iii) segment area.',
        totalMarks: '4 Marks (Classic Complete Question!)',
        trick: 'Since r = 21 is a multiple of 7, π = 22/7 cancels super cleanly! And θ = 60° means ΔOAB is equilateral → Area = (√3/4)r²!',
        steps: [
          { title: '(i) Length of arc', marks: '1 Mark', math: 'l = (60/360) × 2 × (22/7) × 21 = (1/6) × 2 × 66 = 22 cm', tip: 'Cancel 21 ÷ 7 = 3 first!' },
          { title: '(ii) Area of sector', marks: '1 Mark', math: 'Sector = (60/360) × (22/7) × 21 × 21 = (1/6) × 22 × 3 × 21 = 231 cm²', tip: 'Quick check: ½ × l × r = ½ × 22 × 21 = 231 cm² ✓!' },
          { title: '(iii) Area of equilateral ΔOAB', marks: '1 Mark', math: 'Area(ΔOAB) = (√3 / 4) × 21² = (441√3) / 4 cm²', tip: 'OA = OB = 21 and ∠AOB = 60° ⇒ equilateral triangle!' },
          { title: 'Area of minor segment', marks: '1 Mark', math: 'Segment = [ 231 − (441√3 / 4) ] cm²', tip: 'Leave in exact √3 form unless √3 = 1.73 is given!' }
        ]
      },
      {
        q: 'Exercise 11.1 Q3: Length of the minute hand of a clock is 14 cm. Find the area swept in 5 minutes.',
        totalMarks: '2 Marks',
        trick: '5 minutes = 30°! Radius r = 14 cm (multiple of 7)!',
        steps: [
          { title: 'Find angle swept in 5 minutes', marks: '½ Mark', math: 'In 60 min → 360°  ⇒  In 5 min → (360 / 60) × 5 = 30°', tip: 'Always show how you got 30° for the ½ mark!' },
          { title: 'Apply sector area formula', marks: '1½ Marks', math: 'Area = (30 / 360) × (22 / 7) × 14 × 14 = (1/12) × 22 × 2 × 14 = 154 / 3 cm²', tip: 'Write cm² units at the end!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Area of a quadrant of a circle whose circumference is 22 cm (π = 22/7):', opts: ['77/2 cm²', '77/4 cm²', '77/8 cm²', '154/8 cm²'], ans: 2, exp: '2 × (22/7) × r = 22 ⇒ r = 7/2 cm. Quadrant = (1/4)(22/7)(7/2)(7/2) = 77/8 cm².' },
      { q: 'An umbrella has 8 equally spaced ribs of radius 45 cm. Angle between two consecutive ribs is:', opts: ['30°', '45°', '60°', '90°'], ans: 1, exp: '360° ÷ 8 = 45°.' },
      { q: 'A chord of radius 10 cm subtends 90° at centre. Minor segment area (π = 3.14) is:', opts: ['28.5 cm²', '78.5 cm²', '50 cm²', '31.4 cm²'], ans: 0, exp: 'Sector = (1/4)(3.14)(100) = 78.5. Triangle = (1/2)(10)(10) = 50. Segment = 78.5 − 50 = 28.5 cm².' },
      { q: 'If arc length is l and radius is r, then area of the sector is:', opts: ['l × r', '(1/2) × l × r', '2 × l × r', 'l² / r'], ans: 1, exp: '(θ/360)πr² = ½ × [(θ/360)2πr] × r = ½ × l × r!' },
      { q: 'Area of sector of angle p° and radius R is:', opts: ['(p/180)×2πR', '(p/180)×πR²', '(p/360)×2πR', '(p/720)×2πR²'], ans: 3, exp: 'Cancel 2 with 720 → (p/360) × πR²!' }
    ]
  },

  // ==================== CHAPTER 12 ====================
  {
    id: 12, part: 2, color: '#ea580c', vizType: 'solids',
    title: 'Surface Areas and Volumes',
    subtitle: 'Combined Solids — Cube, Cuboid, Cylinder, Cone, Sphere & Hemisphere',
    formulas: [
      { name: 'Cube (edge a)', expr: 'LSA = 4a²  |  TSA = 6a²  |  Volume = a³', note: 'Joining 2 cubes end-to-end creates a cuboid (2a × a × a).' },
      { name: 'Cuboid (l, b, h)', expr: 'LSA = 2h(l + b)  |  TSA = 2(lb + bh + hl)  |  Vol = l × b × h', note: 'LSA = area of 4 walls.' },
      { name: 'Right Circular Cylinder (r, h)', expr: 'CSA = 2πrh  |  TSA = 2πr(h + r)  |  Vol = πr²h', note: 'Hollow open cylinder has only CSA = 2πrh.' },
      { name: 'Right Circular Cone (r, h, l)', expr: 'l = √(r² + h²)  |  CSA = πrl  |  TSA = πr(l + r)  |  Vol = (1/3)πr²h', note: 'Always remember l is SLANT height, h is VERTICAL height!' },
      { name: 'Sphere (radius r)', expr: 'Surface Area = 4πr²   |   Volume = (4 / 3) × πr³', note: 'Same formula for CSA and TSA.' },
      { name: 'Hemisphere (radius r)', expr: 'CSA = 2πr²  |  TSA = 3πr²  |  Volume = (2 / 3) × πr³', note: 'Height of a hemisphere = its radius r!' },
      { name: 'Combined Solid Shortcuts', expr: 'Capsule SA = 2πrh + 4πr²  |  Cube + Dome SA = 6a² + πr²  |  Scooped Cavity SA = ADD inner CSA!', note: 'Cavity adds MORE paintable surface area even though it REDUCES volume!' }
    ],
    theorems: [
      {
        name: 'Golden Rules of Combined Solids (Surface Area vs Volume)',
        totalMarks: '3–5 Marks (Guaranteed Long Calculation Question!)',
        statement: 'For Surface Area: add ONLY surfaces you can touch/paint (joined hidden faces vanish; hollowed cavities ADD their inner surface!). For Volume: ADD volumes when joined, SUBTRACT when hollowed out.',
        intuition: 'Imagine dipping the combined toy into a bucket of paint — every wet area counts toward TSA! Even if you scoop out a conical hole from a cylinder, paint goes INSIDE the cone wall, so its CSA gets ADDED to surface area (while its volume is subtracted)!',
        proofSteps: [
          { title: 'Draw rough sketch & list r, h, l clearly', marks: '½ Mark', math: 'Convert diameter → radius (r = d/2) & unify units (cm/m)!', tip: 'Using diameter instead of radius is the #1 mark-loser in Ch 12!' },
          { title: 'Write combined formula in words + symbols', marks: '1 Mark', math: 'e.g., TSA = CSA(cylinder) + 2 × CSA(hemisphere) = 2πrh + 4πr²', tip: 'Even if arithmetic slips later, a correct formula locks in 1 full mark!' },
          { title: 'Factor out common terms BEFORE putting π!', marks: '1 Mark', math: '2πrh + 4πr² = 2πr(h + 2r)  →  substitute π only ONCE!', tip: 'Factoring cuts calculation time in HALF and prevents rounding errors!' },
          { title: 'Final value with square (cm²) or cube (cm³) units', marks: '½ Mark', math: 'Surface Area → cm² / m²   |   Volume → cm³ / m³ (1000 cm³ = 1 L)', tip: 'Missing units costs ½ mark in board exams!' }
        ],
        mistake: 'Adding TSA + TSA when two solids are glued together! Glued flat bases disappear — only add exposed surfaces.'
      }
    ],
    solved: [
      {
        q: 'Exercise 12.1 Q6: A medicine capsule is a cylinder with two hemispheres at its ends. Total length = 14 mm, diameter = 5 mm. Find its surface area.',
        totalMarks: '3 Marks',
        trick: 'Subtract BOTH hemisphere radii (2.5 + 2.5 = 5 mm) from 14 mm to get cylinder length h = 9 mm!',
        steps: [
          { title: 'Find radius r and cylinder height h', marks: '½ Mark', math: 'r = 5 / 2 = 2.5 mm  |  h = 14 − (2.5 + 2.5) = 9 mm', tip: 'Each hemisphere has length equal to radius r!' },
          { title: 'Write & factorise Surface Area formula', marks: '1 Mark', math: 'SA = CSA(cyl) + 2 × CSA(hemi) = 2πrh + 4πr² = 2πr(h + 2r)', tip: 'Notice h + 2r = 9 + 5 = 14 mm (cancels nicely with 7!).' },
          { title: 'Substitute & calculate', marks: '1½ Marks', math: 'SA = 2 × (22/7) × 2.5 × (9 + 5) = 2 × (22/7) × 2.5 × 14 = 220 mm²', tip: '14 ÷ 7 = 2 and 2 × 2.5 = 5 ⇒ 22 × 10 = 220 mm²! Super clean!' }
        ]
      },
      {
        q: 'Exercise 12.1 Q4: A cubical block of side 7 cm is surmounted by a hemisphere. What is the greatest diameter possible? Find TSA of the solid.',
        totalMarks: '3 Marks',
        trick: 'TSA = 6a² − πr² (covered base) + 2πr² (dome) = 6a² + πr²!',
        steps: [
          { title: 'Greatest diameter & radius', marks: '½ Mark', math: 'Greatest diameter = side of cube = 7 cm  ⇒  r = 7/2 = 3.5 cm', tip: 'A bigger hemisphere would hang off the cube edges.' },
          { title: 'Write simplified TSA formula', marks: '1 Mark', math: 'TSA = 6a² − πr² + 2πr² = 6a² + πr²', tip: 'Subtract circular footprint, add curved dome → net +πr²!' },
          { title: 'Compute final answer', marks: '1½ Marks', math: 'TSA = 6(7²) + (22/7)(7/2)(7/2) = 294 + 38.5 = 332.5 cm²', tip: 'Answer: 332.5 cm²!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Two cubes each of volume 64 cm³ are joined end to end. Surface area of resulting cuboid is:', opts: ['128 cm²', '160 cm²', '192 cm²', '256 cm²'], ans: 1, exp: 'a = 4 cm ⇒ Cuboid 8×4×4 ⇒ 2(32 + 16 + 32) = 160 cm².' },
      { q: 'Volume of a cone of radius 1 cm and height 1 cm standing on a hemisphere of radius 1 cm is:', opts: ['π cm³', '2π cm³', '(2/3)π cm³', '(4/3)π cm³'], ans: 0, exp: '(1/3)π(1)²(1) + (2/3)π(1)³ = π cm³.' },
      { q: 'A conical cavity of height 2.4 cm and diameter 1.4 cm is hollowed out of a same-size cylinder. Slant height l is:', opts: ['2.5 cm', '3.1 cm', '2.0 cm', '1.8 cm'], ans: 0, exp: 'r = 0.7 cm, h = 2.4 cm ⇒ l = √(0.7² + 2.4²) = √(0.49 + 5.76) = √6.25 = 2.5 cm!' },
      { q: 'A tent is a cylinder (r = 2 m, h = 2.1 m) topped by a cone (l = 2.8 m). Canvas area (excluding floor) is:', opts: ['44 m²', '48 m²', '36 m²', '52 m²'], ans: 0, exp: 'πr(2h + l) = (22/7)(2)(4.2 + 2.8) = (44/7)(7) = 44 m²!' },
      { q: 'If a hemisphere is scooped out from one face of a cube of edge l (diameter = l), remaining surface area is:', opts: ['(1/4)l²(π + 24)', '6l² − πl²', '6l² + πl²', '(1/2)l²(π + 12)'], ans: 0, exp: '6l² − π(l/2)² + 2π(l/2)² = 6l² + (πl²)/4 = (1/4)l²(π + 24).' }
    ]
  },

  // ==================== CHAPTER 13 ====================
  {
    id: 13, part: 2, color: '#7c3aed', vizType: 'statsBars',
    title: 'Statistics',
    subtitle: 'Mean (3 Methods), Mode, Median of Grouped Data & Empirical Formula',
    formulas: [
      { name: 'Class Mark (Mid-point xᵢ)', expr: 'xᵢ = (Lower Limit + Upper Limit) / 2', note: 'Always find xᵢ first for Mean problems!' },
      { name: 'Mean — Direct Method', expr: 'x̄ = (Σfᵢxᵢ) / (Σfᵢ)', note: 'Best when fᵢ and xᵢ are small numbers.' },
      { name: 'Mean — Assumed Mean Method', expr: 'x̄ = a + [ (Σfᵢdᵢ) / (Σfᵢ) ]   where dᵢ = xᵢ − a', note: 'Pick middle xᵢ as a so half of dᵢ’s are negative and half positive (they cancel!).' },
      { name: 'Mean — Step-Deviation Method', expr: 'x̄ = a + [ (Σfᵢuᵢ) / (Σfᵢ) ] × h   where uᵢ = (xᵢ − a) / h', note: 'Fastest for big numbers with equal class size h!' },
      { name: 'Mode of Grouped Data', expr: 'Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h', note: 'f₁ = highest frequency (modal class), f₀ = before, f₂ = after.' },
      { name: 'Median of Grouped Data', expr: 'Median = l + [ ( (n/2) − cf ) / f ] × h', note: 'Locate class whose cumulative freq is just > n/2! cf = cumulative freq of PRECEDING class.' },
      { name: 'Empirical Relationship (1-Mark Exam Gold!)', expr: '3 × Median = Mode + (2 × Mean)', note: 'Memorize: "3 Medians = 1 Mode + 2 Means"!' }
    ],
    theorems: [
      {
        name: 'Board Exam Table & Formula Rubric (Mean / Median / Mode)',
        totalMarks: '3 Marks (100% Guaranteed Board Exam Question!)',
        statement: 'Statistics is the easiest guaranteed 3-mark scorer in Class X! Build the right columns, pick the right class, write the formula cleanly, and check that your answer lies INSIDE the modal/median class.',
        intuition: 'Mean is the balance point (average). Mode is the tallest peak (most popular). Median is the 50-50 middle cut (half below, half above). For grouped data, the formula simply tells you how far past the lower limit l to walk inside the winning interval!',
        proofSteps: [
          { title: 'Construct clean table (xᵢ & fᵢxᵢ OR cf column)', marks: '1 Mark', math: 'Check Σfᵢ = n matches the total stated in the question!', tip: 'For Median, double-check the last cf equals total n!' },
          { title: 'Identify modal/median class & write formula', marks: '1 Mark', math: 'List l, h, f₁, f₀, f₂ (Mode)  OR  n/2, l, cf, f, h (Median)', tip: 'Writing the exact formula + identified values earns 1 full mark even before computing.' },
          { title: 'Substitute, compute & sanity-check range', marks: '1 Mark', math: 'Confirm Mode/Median falls strictly between lower limit l and upper limit (l + h)!', tip: 'If your median for class 60–70 comes out 78, you immediately catch a mistake!' }
        ],
        mistake: 'In Median, using the cumulative frequency OF the median class instead of the PRECEDING class (cf) is the #1 error! Always pick the cf ONE ROW ABOVE the median class.'
      }
    ],
    solved: [
      {
        q: 'Exercise 13.1 Q3: Mean daily pocket allowance is ₹18. Classes 11–13(7), 13–15(6), 15–17(9), 17–19(13), 19–21(f), 21–23(5), 23–25(4). Find missing frequency f.',
        totalMarks: '3 Marks (Very Popular Board Question!)',
        trick: 'Keep f separate in Σfᵢ = 44 + f and Σfᵢxᵢ = 752 + 20f, then solve a tiny 1-line equation!',
        steps: [
          { title: 'Find class marks xᵢ & products fᵢxᵢ', marks: '1 Mark', math: 'xᵢ: 12, 14, 16, 18, 20, 22, 24  |  fᵢxᵢ: 84, 84, 144, 234, 20f, 110, 96', tip: 'Never mix 20f with the pure numbers!' },
          { title: 'Sum both columns', marks: '½ Mark', math: 'Σfᵢ = 44 + f   |   Σfᵢxᵢ = 752 + 20f', tip: 'Check addition twice!' },
          { title: 'Apply Mean formula x̄ = Σfᵢxᵢ / Σfᵢ', marks: '1½ Marks', math: '18 = (752 + 20f) / (44 + f)  ⇒  792 + 18f = 752 + 20f  ⇒  2f = 40  ⇒  f = 20', tip: 'Missing frequency f = 20!' }
        ]
      },
      {
        q: 'Textbook Section 13.4: Marks 0–10(5), 10–20(3), 20–30(4), 30–40(3), 40–50(3), 50–60(4), 60–70(7), 70–80(9), 80–90(7), 90–100(8). Find Median.',
        totalMarks: '3 Marks',
        trick: 'Build cf column → find n/2 = 26.5 → first cf greater than 26.5 is 29 (class 60–70)!',
        steps: [
          { title: 'Compute cf & locate Median Class', marks: '1 Mark', math: 'cf: 5, 8, 12, 15, 18, 22, 29, 38, 45, 53  |  n/2 = 26.5 ⇒ Median class = 60 − 70', tip: 'cf just above 26.5 is 29.' },
          { title: 'Read formula parameters cleanly', marks: '½ Mark', math: 'l = 60,  n/2 = 26.5,  cf = 22 (row ABOVE!),  f = 7,  h = 10', tip: 'Notice cf = 22, NOT 29!' },
          { title: 'Plug into Median Formula', marks: '1½ Marks', math: 'Median = 60 + [ (26.5 − 22) / 7 ] × 10 = 60 + (45 / 7) = 66.43', tip: '66.43 lies neatly inside 60–70 ✓!' }
        ]
      }
    ],
    mcqs: [
      { q: 'The empirical relationship between Mean, Median, and Mode is:', opts: ['3 Median = Mode + 2 Mean', '3 Mean = Mode + 2 Median', 'Mode = 3 Mean − 2 Median', 'Mean = 3 Median − 2 Mode'], ans: 0, exp: 'Always: 3 Median = Mode + 2 Mean!' },
      { q: 'For non-continuous classes 118–126, 127–135, the continuous class limits become:', opts: ['117–126, 126–135', '117.5–126.5, 126.5–135.5', '118–127, 127–136', '118.5–126.5, 127.5–135.5'], ans: 1, exp: 'Subtract 0.5 from lower limit and add 0.5 to upper limit!' },
      { q: 'If Mode = 24 and Mean = 18, then Median is:', opts: ['20', '21', '22', '19'], ans: 0, exp: '3 Median = 24 + 2(18) = 60 ⇒ Median = 20.' },
      { q: 'In the Step-Deviation method, uᵢ equals:', opts: ['(xᵢ + a) / h', '(xᵢ − a) × h', '(xᵢ − a) / h', '(a − xᵢ) / h'], ans: 2, exp: 'uᵢ = (xᵢ − a) / h where a is assumed mean and h is class size.' },
      { q: 'Which measure of central tendency is best for finding the most popular shoe size?', opts: ['Mean', 'Median', 'Mode', 'Range'], ans: 2, exp: 'Mode gives the most frequently occurring item!' }
    ]
  },

  // ==================== CHAPTER 14 ====================
  {
    id: 14, part: 2, color: '#e11d48', vizType: 'probability',
    title: 'Probability',
    subtitle: 'Theoretical Probability, Complementary Events, Coins, Dice & 52 Cards',
    formulas: [
      { name: 'Theoretical Probability P(E)', expr: 'P(E) = n(E) / n(S) = (Favourable Outcomes) / (Total Possible Outcomes)', note: 'Assumes all outcomes are equally likely.' },
      { name: 'Complementary Event Rule', expr: 'P(E) + P(Ē) = 1   ⇒   P(not E) = 1 − P(E)', note: 'Fastest way to solve "not red", "at least one head", or "same birthday"!' },
      { name: 'Valid Probability Range', expr: '0 ≤ P(E) ≤ 1', note: 'Impossible event = 0  |  Sure (Certain) event = 1  |  Never < 0 or > 1!' },
      { name: 'Coins Sample Spaces', expr: '1 Coin: 2 (H, T)  |  2 Coins: 4 (HH, HT, TH, TT)  |  3 Coins: 8 (2³)', note: 'General rule: n coins tossed = 2ⁿ total outcomes!' },
      { name: 'Dice Sample Spaces', expr: '1 Die: 6 outcomes  |  2 Dice: 6 × 6 = 36 ordered pairs', note: '(1, 4) and (4, 1) are DIFFERENT outcomes! Sum 7 is most likely (6/36 = 1/6).' },
      { name: '52-Card Deck Map (Memorize!)', expr: '52 = 26 Red (13♥, 13♦) + 26 Black (13♠, 13♣)  |  12 Face Cards (4K, 4Q, 4J)  |  4 Aces', note: 'Note: Ace is NOT counted as a face card! Only King, Queen, Jack are face cards.' }
    ],
    theorems: [
      {
        name: 'Core Axioms of Classical Probability (Laplace)',
        totalMarks: '1–2 Marks (Sure-Shot Exam Theory)',
        statement: '(1) 0 ≤ P(E) ≤ 1.  (2) P(Sure Event) = 1, P(Impossible Event) = 0.  (3) Sum of probabilities of all elementary events = 1.  (4) P(E) + P(not E) = 1.',
        intuition: 'Probability is simply a fraction of the whole pie! You can never have fewer than 0 favourable pieces (0%) or more pieces than exist in the whole pie (100% = 1). And if you add up every single mutually exclusive slice, you always get 1 whole pie!',
        proofSteps: [
          { title: 'List total outcomes n(S)', marks: '½ Mark', math: 'Always explicitly write n(S) = total equally likely outcomes', tip: 'For 2 dice write 36; for 3 coins list all 8 triples!' },
          { title: 'List favourable outcomes n(E)', marks: '½ Mark', math: 'Write out the favourable set E clearly inside { } braces', tip: 'Writing the set prevents silly counting mistakes.' },
          { title: 'Divide & reduce to lowest fraction', marks: '1 Mark', math: 'P(E) = n(E) / n(S)  (ALWAYS simplify e.g., 12/52 → 3/13!)', tip: 'Unreduced fractions can cost ½ mark!' }
        ],
        mistake: 'Counting Aces as Face Cards (there are 12 face cards, NOT 16!) or thinking two coins have 3 equally likely outcomes instead of 4 (HH, HT, TH, TT).'
      }
    ],
    solved: [
      {
        q: 'Exercise 14.1 Q14: One card is drawn from a well-shuffled deck of 52 cards. Find P of (i) red king, (ii) face card, (iii) red face card, (iv) spade.',
        totalMarks: '4 Marks (1 Mark per sub-part)',
        trick: 'Keep the 52-card breakdown in mind: 4 suits × 13 cards, 2 red suits (♥, ♦) and 2 black suits (♠, ♣)!',
        steps: [
          { title: '(i) King of red colour', marks: '1 Mark', math: '2 red kings (♥K, ♦K)  ⇒  P = 2 / 52 = 1 / 26', tip: 'Always reduce 2/52 to 1/26!' },
          { title: '(ii) A face card (K, Q, J)', marks: '1 Mark', math: '3 face cards × 4 suits = 12  ⇒  P = 12 / 52 = 3 / 13', tip: 'Remember: Aces are NOT face cards!' },
          { title: '(iii) A red face card', marks: '1 Mark', math: '3 face cards × 2 red suits = 6  ⇒  P = 6 / 52 = 3 / 26', tip: 'Half of all face cards are red.' },
          { title: '(iv) A spade', marks: '1 Mark', math: '13 spades out of 52  ⇒  P = 13 / 52 = 1 / 4', tip: 'Each suit is exactly ¼ of the deck!' }
        ]
      },
      {
        q: 'Exercise 14.1 Q23: A coin is tossed 3 times. Hanif wins if all tosses are the same (HHH or TTT), and loses otherwise. Find P(Hanif loses).',
        totalMarks: '2 Marks',
        trick: 'Use Complement Rule: P(loses) = 1 − P(wins)!',
        steps: [
          { title: 'List all 8 outcomes of 3 coins', marks: '½ Mark', math: 'S = { HHH, TTT, HHT, HTH, HTT, THH, THT, TTH }  ⇒  n(S) = 8', tip: 'Listing all 8 guarantees zero mistakes.' },
          { title: 'Find P(Hanif wins)', marks: '½ Mark', math: 'Winning outcomes = { HHH, TTT } = 2  ⇒  P(wins) = 2 / 8 = 1 / 4', tip: 'Only 2 out of 8 match all three!' },
          { title: 'Subtract from 1 for P(loses)', marks: '1 Mark', math: 'P(loses) = 1 − (1 / 4) = 3 / 4', tip: 'Final answer: 3/4!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Which of the following CANNOT be the probability of an event?', opts: ['2/3', '−1.5', '15%', '0.7'], ans: 1, exp: 'Probability can never be negative (0 ≤ P(E) ≤ 1).' },
      { q: 'A die is thrown once. Probability of getting a PRIME number is:', opts: ['1/6', '1/3', '1/2', '2/3'], ans: 2, exp: 'Primes on a die are {2, 3, 5} (1 is NOT prime!) ⇒ 3/6 = 1/2.' },
      { q: 'Two dice are thrown together. Probability of getting a sum of 8 is:', opts: ['5/36', '6/36', '4/36', '1/6'], ans: 0, exp: 'Pairs: (2,6), (3,5), (4,4), (5,3), (6,2) → 5/36.' },
      { q: 'A die is thrown twice. Probability that 5 will come up AT LEAST ONCE is:', opts: ['11/36', '12/36', '25/36', '10/36'], ans: 0, exp: 'Not 5 either time = 5 × 5 = 25 ⇒ At least one 5 = 1 − 25/36 = 11/36!' },
      { q: 'If P(not having same birthday) = 0.992, then P(having same birthday) is:', opts: ['0.08', '0.008', '0.992', '0.002'], ans: 1, exp: '1 − 0.992 = 0.008.' }
    ]
  }
);
