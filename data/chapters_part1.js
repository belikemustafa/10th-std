// Class X Mathematics — Part I (Chapters 1 to 7)
// Rich Formulas, Deeply Explained Theorems + Board Exam Mark Splits, Solved Problems + Marks, and 5 MCQs per chapter

window.CLASS_X_CHAPTERS = window.CLASS_X_CHAPTERS || [];

window.CLASS_X_CHAPTERS.push(
  // ==================== CHAPTER 1 ====================
  {
    id: 1, part: 1, color: '#0284c7', vizType: 'factorTree',
    title: 'Real Numbers',
    subtitle: 'Fundamental Theorem of Arithmetic, HCF & LCM, and Proving Irrationality',
    formulas: [
      { name: 'Fundamental Theorem of Arithmetic', expr: 'Composite Number = p₁^a × p₂^b × p₃^c × ...', note: 'Every composite number splits into a unique product of primes (ignoring order).' },
      { name: 'HCF by Prime Factorisation', expr: 'HCF = Product of SMALLEST powers of COMMON primes', note: 'Include only prime factors that appear in ALL numbers.' },
      { name: 'LCM by Prime Factorisation', expr: 'LCM = Product of GREATEST powers of ALL primes', note: 'Include every prime factor appearing in ANY of the numbers.' },
      { name: 'Golden HCF–LCM Identity (2 Numbers)', expr: 'HCF(a, b) × LCM(a, b) = a × b', note: 'Valid ONLY for 2 positive integers! Rearranged: LCM = (a × b) ÷ HCF.' },
      { name: 'Three-Number HCF–LCM Warning', expr: 'HCF(a, b, c) × LCM(a, b, c) ≠ a × b × c', note: 'Textbook Ex 4: 6, 72, 120 have HCF=6, LCM=360 → 6×360 = 2160 ≠ 51840.' },
      { name: 'Zero-Ending Digit Rule', expr: 'Ends with 0  ⇔  Divisible by 10  ⇔  Prime DNA has BOTH 2 and 5', note: '4ⁿ = 2^(2n) and 6ⁿ = (2 × 3)ⁿ lack prime 5, so they NEVER end in 0.' },
      { name: 'Rational & Irrational Combinations', expr: 'Rational ± Irrational = Irrational  |  (Non-zero Rational) × or ÷ Irrational = Irrational', note: 'Examples: 5 − √3, 3 + 2√5, 3√2, 1/√2 are all irrational.' }
    ],
    theorems: [
      {
        name: 'Theorem 1.1 — Fundamental Theorem of Arithmetic',
        totalMarks: '2 Marks (Statement + Example)',
        statement: 'Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.',
        intuition: 'Think of prime numbers as atoms and composite numbers as molecules. Just like water is always H₂O, 32760 is ALWAYS 2³ × 3² × 5 × 7 × 13 — no other set of primes can ever multiply to 32760.',
        proofSteps: [
          { title: 'Write exact statement', marks: '1 Mark', math: 'Composite number = unique product of prime powers (ignoring order)', tip: 'Examiner looks for the two key words: "product of primes" and "unique".' },
          { title: 'Show a clear factorisation example', marks: '1 Mark', math: '32760 = 2 × 2 × 2 × 3 × 3 × 5 × 7 × 13 = 2³ × 3² × 5 × 7 × 13', tip: 'Writing primes in ascending order guarantees complete uniqueness.' }
        ],
        mistake: 'Students often forget to write "apart from the order in which the prime factors occur" and lose ½ mark!'
      },
      {
        name: 'Theorem 1.2 & Theorem 1.3 — Proving √2 (or √3, √5) is Irrational',
        totalMarks: '3 Marks (Guaranteed Board Question!)',
        statement: 'Theorem 1.2: If prime p divides a², then p divides a (a > 0).  Theorem 1.3: √2 is irrational.',
        intuition: 'Squaring a number only doubles the powers of its existing prime factors — it can NEVER invent a brand-new prime! So if 2 is inside a², 2 MUST already be inside a. In Proof by Contradiction, we pretend √2 = a/b is reduced (no common factors) and catch both a and b sharing factor 2!',
        proofSteps: [
          { title: 'Assume the opposite (Coprime fraction)', marks: '½ Mark', math: 'Let √2 = a / b, where a, b are coprime integers and b ≠ 0', tip: 'MUST mention "coprime" (HCF of a, b = 1) to earn this ½ mark!' },
          { title: 'Square both sides & apply Theorem 1.2 to a', marks: '1 Mark', math: '2b² = a²  ⇒  2 divides a²  ⇒  2 divides a  ⇒  a = 2c', tip: 'Write "by Theorem 1.2" explicitly when concluding 2 divides a.' },
          { title: 'Substitute a = 2c & apply Theorem 1.2 to b', marks: '1 Mark', math: '2b² = (2c)² = 4c²  ⇒  b² = 2c²  ⇒  2 divides b²  ⇒  2 divides b', tip: 'Now BOTH a and b are shown to be divisible by 2.' },
          { title: 'State Contradiction & Conclusion', marks: '½ Mark', math: '2 is a common factor of a & b (contradicts coprime!)  ⇒  √2 is irrational', tip: 'Never skip the final sentence linking the contradiction back to the wrong assumption.' }
        ],
        mistake: 'Forgetting to write "a and b are coprime (no common factor other than 1)" invalidates the contradiction and costs 1 full mark!'
      }
    ],
    solved: [
      {
        q: 'Textbook Ex 3: Find HCF of 96 and 404 by prime factorisation. Hence, find their LCM.',
        totalMarks: '2 Marks',
        trick: 'Find HCF first from prime powers, then use LCM = (a × b) ÷ HCF to avoid huge multiplication!',
        steps: [
          { title: 'Prime factorise both numbers', marks: '½ Mark', math: '96 = 2⁵ × 3¹   |   404 = 2² × 101¹', tip: '101 is prime — stop dividing once you reach 101.' },
          { title: 'Find HCF (smallest power of common prime)', marks: '½ Mark', math: 'HCF(96, 404) = 2² = 4', tip: 'Only prime 2 is common; smallest power is 2².' },
          { title: 'Apply HCF × LCM = a × b', marks: '½ Mark', math: 'LCM(96, 404) = (96 × 404) ÷ 4', tip: 'Always write the formula before substituting!' },
          { title: 'Cancel 404 ÷ 4 first & multiply', marks: '½ Mark', math: 'LCM = 96 × 101 = 9696', tip: 'Cancelling first makes 96 × 101 effortless!' }
        ]
      },
      {
        q: 'Exercise 1.1 Q6: Explain why (7 × 11 × 13) + 13 is a composite number.',
        totalMarks: '2 Marks',
        trick: 'NEVER multiply it out! Just factor out the common number 13!',
        steps: [
          { title: 'Take 13 common from both terms', marks: '1 Mark', math: '(7 × 11 × 13) + 13 = 13 × [ (7 × 11) + 1 ]', tip: 'Remember: 13 = 13 × 1, so +1 stays inside the bracket!' },
          { title: 'Simplify inside the bracket', marks: '½ Mark', math: '= 13 × (77 + 1) = 13 × 78 = 13 × 2 × 3 × 13', tip: 'Now it is clearly a product of primes.' },
          { title: 'State conclusion clearly', marks: '½ Mark', math: 'Has more than 2 factors (1, 13, 78, ...)  ⇒  Composite number', tip: 'State the definition of a composite number to lock in the final ½ mark.' }
        ]
      },
      {
        q: 'Exercise 1.2 Q2: Prove that 3 + 2√5 is irrational (given √5 is irrational).',
        totalMarks: '3 Marks',
        trick: 'Isolate √5 alone on the LHS so the RHS becomes a clean rational fraction!',
        steps: [
          { title: 'Assume the opposite', marks: '½ Mark', math: 'Let 3 + 2√5 = a / b  (a, b integers, b ≠ 0)', tip: 'State that a, b are integers and b ≠ 0.' },
          { title: 'Rearrange to isolate √5', marks: '1 Mark', math: '2√5 = (a / b) − 3 = (a − 3b) / b  ⇒  √5 = (a − 3b) / (2b)', tip: 'Move +3 as −3, combine over b, then divide by 2.' },
          { title: 'Show RHS is rational', marks: '1 Mark', math: 'Since a, b, 2, 3 are integers, (a − 3b) / (2b) is rational  ⇒  √5 is rational', tip: 'This is the key deduction step.' },
          { title: 'Conclude via Contradiction', marks: '½ Mark', math: 'Contradicts the fact that √5 is irrational  ⇒  3 + 2√5 is irrational', tip: 'Full 3/3 marks!' }
        ]
      }
    ],
    mcqs: [
      { q: 'If HCF(306, 657) = 9, find LCM(306, 657):', opts: ['22338', '22383', '23238', '20104'], ans: 0, exp: 'LCM = (306 × 657) ÷ 9 = 34 × 657 = 22338.' },
      { q: 'Prime factorisation of 3825 is:', opts: ['3² × 5² × 17', '3 × 5² × 17', '3² × 5 × 17', '3² × 5³ × 7'], ans: 0, exp: '3825 = 3 × 1275 = 3² × 425 = 3² × 5 × 85 = 3² × 5² × 17.' },
      { q: 'Sonia takes 18 min and Ravi takes 12 min to drive one round of a circular field. When will they meet again at the start?', opts: ['6 min', '24 min', '36 min', '72 min'], ans: 2, exp: 'They meet at LCM(18, 12). 18 = 2 × 3², 12 = 2² × 3 ⇒ LCM = 2² × 3² = 36 min.' },
      { q: 'If a = x³y² and b = xy³ (x, y are primes), then HCF(a, b) is:', opts: ['xy', 'xy²', 'x³y³', 'x²y²'], ans: 1, exp: 'Smallest power of x is x¹ and smallest power of y is y² ⇒ HCF = xy².' },
      { q: 'Which of the following numbers can end with the digit 0 for some natural number n?', opts: ['4ⁿ', '6ⁿ', '12ⁿ', '10ⁿ'], ans: 3, exp: 'Only 10ⁿ = (2 × 5)ⁿ contains both prime factors 2 and 5!' }
    ]
  },

  // ==================== CHAPTER 2 ====================
  {
    id: 2, part: 1, color: '#db2777', vizType: 'parabola',
    title: 'Polynomials',
    subtitle: 'Degree, Geometrical Meaning of Zeroes & Zeroes–Coefficients Relations',
    formulas: [
      { name: 'Standard Polynomial Forms', expr: 'Linear: ax + b  |  Quadratic: ax² + bx + c  |  Cubic: ax³ + bx² + cx + d  (a ≠ 0)', note: 'Degree = highest power of variable x (must be a non-negative integer).' },
      { name: 'Zero of Linear Polynomial', expr: 'k = −b / a = −(Constant term) / (Coefficient of x)', note: 'Graph is a straight line cutting the x-axis at exactly 1 point (−b/a, 0).' },
      { name: 'Quadratic Sum & Product of Zeroes', expr: 'α + β = −b / a   and   α × β = c / a', note: 'For p(x) = ax² + bx + c. Graph is a U-shaped parabola (opens UP if a > 0, DOWN if a < 0).' },
      { name: 'Form Quadratic from Sum (S) & Product (P)', expr: 'p(x) = k × [ x² − (α + β)x + (α × β) ]', note: 'If S or P is a fraction, choose k = denominator to clear fractions!' },
      { name: 'Cubic Zeroes Relations (α, β, γ)', expr: 'α + β + γ = −b/a  |  αβ + βγ + γα = c/a  |  αβγ = −d/a', note: 'Signs alternate: −b/a, +c/a, −d/a!' },
      { name: 'Useful Symmetric Identities for Exams', expr: 'α² + β² = (α + β)² − 2αβ   |   (1/α) + (1/β) = (α + β) / (αβ)', note: 'Converts tricky expressions directly into (α + β) and (αβ)!' }
    ],
    theorems: [
      {
        name: 'Geometrical Meaning of Zeroes of a Polynomial',
        totalMarks: '1–2 Marks (Graph Reading)',
        statement: 'The zeroes of a polynomial p(x) are the x-coordinates of the points where the graph of y = p(x) intersects or touches the x-axis. A polynomial of degree n has AT MOST n zeroes.',
        intuition: 'Zeroes mean y = 0, and every point on the horizontal x-axis has y = 0! So counting how many distinct points the curve hits the x-axis instantly tells you how many real zeroes exist.',
        proofSteps: [
          { title: 'Case 1: Parabola cuts x-axis at 2 points', marks: '½ Mark', math: '2 distinct real zeroes (e.g. x² − 3x − 4 cuts at −1 and 4)', tip: 'Even if it opens downwards, 2 crossings = 2 zeroes.' },
          { title: 'Case 2: Parabola just touches x-axis at 1 point', marks: '½ Mark', math: '1 zero (two equal/coincident zeroes, e.g. x² − 4x + 4)', tip: 'The vertex sits right on the x-axis.' },
          { title: 'Case 3: Parabola floats above or below x-axis', marks: '½ Mark', math: '0 real zeroes (never touches x-axis)', tip: 'Count ONLY x-axis touches — NEVER count y-axis crossings!' }
        ],
        mistake: 'Students accidentally count where the graph crosses the vertical y-axis! ONLY intersections with the horizontal x-axis are zeroes.'
      },
      {
        name: 'Derivation: Relationship Between Zeroes & Coefficients',
        totalMarks: '2–3 Marks',
        statement: 'If α and β are zeroes of ax² + bx + c (a ≠ 0), then α + β = −b/a and αβ = c/a.',
        intuition: 'If α and β make the polynomial zero, then (x − α) and (x − β) MUST be its factors! Multiplying them out reveals how a, b, c are built from α and β.',
        proofSteps: [
          { title: 'Write in factored form', marks: '½ Mark', math: 'ax² + bx + c = k(x − α)(x − β)', tip: 'k is a non-zero real constant.' },
          { title: 'Expand the brackets', marks: '1 Mark', math: '= k[ x² − (α + β)x + αβ ] = kx² − k(α + β)x + kαβ', tip: 'Watch the minus sign before (α + β)!' },
          { title: 'Compare coefficients of x², x, and constant', marks: '1 Mark', math: 'a = k,  b = −k(α + β),  c = kαβ  ⇒  α + β = −b/a,  αβ = c/a', tip: 'Divide b and c by a (= k) to finish!' }
        ],
        mistake: 'Forgetting the negative sign in α + β = −b/a (writing +b/a instead) is the #1 error in Chapter 2!'
      }
    ],
    solved: [
      {
        q: 'Exercise 2.2 Q1(iii): Find the zeroes of 6x² − 3 − 7x and verify the relation with coefficients.',
        totalMarks: '3 Marks',
        trick: 'FIRST rearrange into standard descending order: 6x² − 7x − 3 (so b = −7, c = −3)!',
        steps: [
          { title: 'Arrange in standard form ax² + bx + c', marks: '½ Mark', math: 'p(x) = 6x² − 7x − 3   (a = 6, b = −7, c = −3)', tip: 'Skipping this step causes students to swap b and c!' },
          { title: 'Split middle term (a × c = −18, sum = −7)', marks: '1 Mark', math: '6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3) = (3x + 1)(2x − 3)', tip: '(−9) × (+2) = −18 and (−9) + (+2) = −7.' },
          { title: 'Find the zeroes α and β', marks: '½ Mark', math: '3x + 1 = 0 ⇒ x = −1/3   |   2x − 3 = 0 ⇒ x = 3/2', tip: 'So α = −1/3 and β = 3/2.' },
          { title: 'Verify Sum & Product', marks: '1 Mark', math: 'α + β = (−1/3) + (3/2) = 7/6 = −(−7)/6  |  αβ = (−1/3) × (3/2) = −1/2 = −3/6', tip: 'Both relations verified! ½ mark for sum, ½ mark for product.' }
        ]
      },
      {
        q: 'Exercise 2.2 Q2(i): Find a quadratic polynomial whose sum and product of zeroes are 1/4 and −1.',
        totalMarks: '2 Marks',
        trick: 'Plug into k[ x² − Sx + P ] and set k = 4 to remove the fraction cleanly!',
        steps: [
          { title: 'Write the formula with S and P', marks: '½ Mark', math: 'p(x) = k × [ x² − (α + β)x + αβ ]', tip: 'Given α + β = 1/4 and αβ = −1.' },
          { title: 'Substitute S and P', marks: '1 Mark', math: 'p(x) = k × [ x² − (1/4)x + (−1) ] = k × [ x² − (1/4)x − 1 ]', tip: 'Watch the signs!' },
          { title: 'Choose k = 4 for integer coefficients', marks: '½ Mark', math: 'p(x) = 4x² − x − 4', tip: 'Final clean textbook answer: 4x² − x − 4!' }
        ]
      }
    ],
    mcqs: [
      { q: 'If the graph of y = p(x) is a straight line parallel to the x-axis (above it), the number of zeroes is:', opts: ['0', '1', '2', 'Infinite'], ans: 0, exp: 'A line parallel to the x-axis never intersects the x-axis ⇒ 0 zeroes!' },
      { q: 'The zeroes of the polynomial x² − 3 are:', opts: ['3 and −3', '√3 and −√3', '3 and 0', '√3 and √3'], ans: 1, exp: 'x² − 3 = (x − √3)(x + √3) = 0 ⇒ x = √3, −√3.' },
      { q: 'If one zero of x² + 3x + k is 2, then the value of k is:', opts: ['10', '−10', '5', '−5'], ans: 1, exp: 'Put x = 2: (2)² + 3(2) + k = 0 ⇒ 4 + 6 + k = 0 ⇒ k = −10.' },
      { q: 'Sum of zeroes of 4u² + 8u is:', opts: ['2', '−2', '0', '8'], ans: 1, exp: 'a = 4, b = 8, c = 0 ⇒ α + β = −b/a = −8/4 = −2.' },
      { q: 'A quadratic polynomial with zeroes −2 and 5 is:', opts: ['x² − 3x − 10', 'x² + 3x − 10', 'x² − 3x + 10', 'x² + 3x + 10'], ans: 0, exp: 'S = −2 + 5 = 3, P = (−2)(5) = −10 ⇒ x² − 3x − 10.' }
    ]
  },

  // ==================== CHAPTER 3 ====================
  {
    id: 3, part: 1, color: '#0891b2', vizType: 'linearLines',
    title: 'Pair of Linear Equations',
    subtitle: 'Graphical Ratios, Consistency, Substitution & Elimination Methods',
    formulas: [
      { name: 'General Form of a Pair', expr: 'a₁x + b₁y + c₁ = 0   and   a₂x + b₂y + c₂ = 0', note: 'Bring constants to the SAME side before comparing ratios!' },
      { name: 'Case 1: Intersecting Lines', expr: '(a₁ / a₂) ≠ (b₁ / b₂)', note: 'Exactly 1 unique solution · Consistent pair.' },
      { name: 'Case 2: Coincident Lines', expr: '(a₁ / a₂) = (b₁ / b₂) = (c₁ / c₂)', note: 'Infinitely many solutions · Dependent & Consistent pair.' },
      { name: 'Case 3: Parallel Lines', expr: '(a₁ / a₂) = (b₁ / b₂) ≠ (c₁ / c₂)', note: 'No solution · Inconsistent pair.' },
      { name: 'Two-Digit Number Representation', expr: 'Number = (10 × x) + y   |   Reversed = (10 × y) + x', note: 'x = tens digit, y = units digit. Sum of both = 11(x + y)!' },
      { name: 'Fixed + Variable Charge Formula', expr: 'Total Cost = Fixed Charge (x) + [ Rate (y) × Quantity ]', note: 'Used in Taxi fare, Library fee, and Hostel charge word problems!' }
    ],
    theorems: [
      {
        name: 'Ratio Comparison Criterion (Table 3.1)',
        totalMarks: '1–2 Marks (Very Frequent MCQ / 2M Q)',
        statement: 'The ratios a₁/a₂, b₁/b₂, and c₁/c₂ completely determine whether two lines intersect, coincide, or stay parallel.',
        intuition: 'a₁/b₁ controls the slope (steepness) of Line 1. If a₁/a₂ ≠ b₁/b₂, the two lines have DIFFERENT slopes, so they MUST cross somewhere! If slopes match (a₁/a₂ = b₁/b₂), they either sit on top of each other (same c ratio) or run side-by-side forever (different c ratio).',
        proofSteps: [
          { title: 'Rewrite in standard form', marks: '½ Mark', math: 'a₁x + b₁y + c₁ = 0  and  a₂x + b₂y + c₂ = 0', tip: 'Watch signs when moving RHS constants to LHS!' },
          { title: 'Compute the three ratios', marks: '1 Mark', math: 'Find (a₁/a₂), (b₁/b₂), and (c₁/c₂) in lowest terms', tip: 'Simplify each fraction completely before comparing.' },
          { title: 'State both Graphical & Algebraic verdict', marks: '½ Mark', math: 'Intersecting (Unique/Consistent) | Parallel (None/Inconsistent) | Coincident (∞/Dependent)', tip: 'Write the exact term asked in the question.' }
        ],
        mistake: 'Comparing c₁ on the LHS with c₂ on the RHS flips the sign of c₁/c₂ and gives the wrong conclusion!'
      }
    ],
    solved: [
      {
        q: 'Exercise 3.3 Q1(i): Solve x + y = 5 and 2x − 3y = 4 by Elimination Method.',
        totalMarks: '2 Marks',
        trick: 'Spot +y and −3y (opposite signs) → Multiply Eq(1) by 3 and ADD!',
        steps: [
          { title: 'Match y-coefficients', marks: '½ Mark', math: '3 × (x + y = 5)  ⇒  3x + 3y = 15   ...Eq(3)', tip: 'Multiply EVERY term (including 5) by 3.' },
          { title: 'Add Eq(3) and Eq(2) to eliminate y', marks: '½ Mark', math: '(3x + 3y) + (2x − 3y) = 15 + 4  ⇒  5x = 19  ⇒  x = 19/5', tip: '+3y and −3y cancel cleanly to 0.' },
          { title: 'Substitute x = 19/5 in Eq(1)', marks: '½ Mark', math: '(19/5) + y = 5  ⇒  y = 5 − (19/5) = (25 − 19)/5 = 6/5', tip: 'Write 5 as 25/5 for fast subtraction.' },
          { title: 'Box the final solution', marks: '½ Mark', math: 'x = 19/5,   y = 6/5', tip: 'Mental check: 19/5 + 6/5 = 25/5 = 5 ✓.' }
        ]
      },
      {
        q: 'Exercise 3.2 Q3(iv): Taxi charges have a fixed charge + per km charge. 10 km costs ₹105 and 15 km costs ₹155. Find fixed charge, charge/km, and cost for 25 km.',
        totalMarks: '3 Marks',
        trick: 'Subtract Eq(1) from Eq(2) — the fixed charge x cancels in 1 second!',
        steps: [
          { title: 'Define variables & form equations', marks: '1 Mark', math: 'x + 10y = 105 ...(1)   |   x + 15y = 155 ...(2)', tip: '½ mark for defining x (fixed) and y (per km), ½ mark for both equations.' },
          { title: 'Subtract Eq(1) from Eq(2)', marks: '1 Mark', math: '(x + 15y) − (x + 10y) = 155 − 105  ⇒  5y = 50  ⇒  y = ₹10/km', tip: 'Substitute y = 10 into Eq(1): x + 100 = 105 ⇒ x = ₹5.' },
          { title: 'Calculate cost for 25 km', marks: '1 Mark', math: 'Cost = x + 25y = 5 + (25 × 10) = ₹255', tip: 'Always include ₹ units in your final answer!' }
        ]
      },
      {
        q: 'Exercise 3.1 Q1(i) (Graphical Question): 10 students took a quiz. Girls are 4 more than boys. Solve graphically.',
        totalMarks: '4 Marks (Board Graph Question!)',
        trick: 'Make clean 2-point tables with whole numbers (set x=0, y=0) for fast plotting!',
        steps: [
          { title: 'Form equations & build tables', marks: '1 Mark', math: 'x + y = 10: (0,10), (10,0), (7,3)  |  x − y = 4: (4,0), (0,−4), (7,3)', tip: 'x = girls, y = boys.' },
          { title: 'Draw axes with scale & plot both lines', marks: '2 Marks', math: 'Plot points accurately, draw straight lines with arrows & write equation on each line', tip: 'Writing the scale (1 cm = 1 unit) and equation labels protects ½ mark!' },
          { title: 'Read intersection point & state answer', marks: '1 Mark', math: 'Lines intersect at (7, 3)  ⇒  Girls = 7, Boys = 3', tip: 'Check: 7 + 3 = 10 and 7 − 3 = 4 ✓!' }
        ]
      }
    ],
    mcqs: [
      { q: 'The pair 2x + 3y = 8 and 4x + 6y = 7 represents:', opts: ['Intersecting lines', 'Coincident lines', 'Parallel lines', 'Perpendicular lines'], ans: 2, exp: '2/4 = 3/6 = 1/2 ≠ 8/7 ⇒ Parallel lines (no solution).' },
      { q: 'For what value of k will kx + 3y = 5 and 2x + 6y = 10 have infinitely many solutions?', opts: ['k = 1', 'k = 2', 'k = 3', 'k = 6'], ans: 0, exp: 'k/2 = 3/6 = 5/10 = 1/2 ⇒ k = 1.' },
      { q: 'If 2x + 3y = 11 and 2x − 4y = −24, find m such that y = mx + 3:', opts: ['m = 1', 'm = −1', 'm = 2', 'm = −2'], ans: 1, exp: 'Subtract: 7y = 35 ⇒ y = 5, x = −2. Put in 5 = m(−2) + 3 ⇒ −2m = 2 ⇒ m = −1.' },
      { q: 'Sum of digits of a 2-digit number is 9. Nine times this number equals twice the reversed number. The number is:', opts: ['81', '18', '27', '72'], ans: 1, exp: '9(10x + y) = 2(10y + x) ⇒ 88x = 11y ⇒ y = 8x. With x + y = 9 ⇒ x = 1, y = 8 ⇒ 18.' },
      { q: 'The pair x = 4 and y = −3 graphically represents two lines that are:', opts: ['Parallel', 'Coincident', 'Intersecting at (4, −3)', 'Intersecting at (−3, 4)'], ans: 2, exp: 'Vertical line x = 4 and horizontal line y = −3 cross at (4, −3).' }
    ]
  },

  // ==================== CHAPTER 4 ====================
  {
    id: 4, part: 1, color: '#d97706', vizType: 'discriminant',
    title: 'Quadratic Equations',
    subtitle: 'Standard Form, Factorisation, Quadratic Formula & Nature of Roots',
    formulas: [
      { name: 'Standard Quadratic Equation', expr: 'ax² + bx + c = 0   (a ≠ 0)', note: 'Degree MUST be 2 after full simplification!' },
      { name: 'Quadratic Formula (Sridharacharya)', expr: 'x = [ −b ± √(b² − 4ac) ] / (2a)', note: 'Always works when D ≥ 0 — lifesaver when factorisation feels hard!' },
      { name: 'Discriminant (D or Δ)', expr: 'D = b² − 4ac', note: 'Decides the nature of roots instantly.' },
      { name: 'Two Distinct Real Roots', expr: 'D = b² − 4ac > 0', note: 'Two different real values of x.' },
      { name: 'Two Equal Real Roots', expr: 'D = b² − 4ac = 0   ⇒   x = −b / (2a),  −b / (2a)', note: 'Used in "Find k for equal roots" board questions!' },
      { name: 'No Real Roots', expr: 'D = b² − 4ac < 0', note: 'Stop immediately — no real square root of a negative number!' }
    ],
    theorems: [
      {
        name: 'Nature of Roots via Discriminant (D = b² − 4ac)',
        totalMarks: '2 Marks (Guaranteed Board Question)',
        statement: 'For ax² + bx + c = 0: (i) D > 0 ⇒ 2 distinct real roots, (ii) D = 0 ⇒ 2 equal real roots, (iii) D < 0 ⇒ no real roots.',
        intuition: 'Look inside √(b² − 4ac) in the Quadratic Formula! If the inside is positive, +√D and −√D give TWO different answers. If it is 0, ±0 gives ONE repeated answer (−b/2a). If negative, √(negative) does not exist in real numbers!',
        proofSteps: [
          { title: 'Identify a, b, c with signs', marks: '½ Mark', math: 'Compare with ax² + bx + c = 0 (keep minus signs!)', tip: 'In 2x² − 4x + 3 = 0, b is −4, NOT +4.' },
          { title: 'Calculate D = b² − 4ac', marks: '1 Mark', math: 'D = (−4)² − 4(2)(3) = 16 − 24 = −8', tip: 'Always put negative b inside brackets: (−4)² = +16.' },
          { title: 'Compare D with 0 & state nature', marks: '½ Mark', math: 'Since D < 0, the equation has NO real roots', tip: 'State the exact wording: "two distinct real roots", "two equal real roots", or "no real roots".' }
        ],
        mistake: 'Writing −4² = −16 instead of (−4)² = +16 ruins the discriminant every time! Always wrap negative b in pink brackets ( ).'
      }
    ],
    solved: [
      {
        q: 'Exercise 4.3 Q2(ii): Find the value of k so that kx(x − 2) + 6 = 0 has two equal roots.',
        totalMarks: '2 Marks',
        trick: 'Expand the bracket FIRST to identify a, b, c, then set b² − 4ac = 0!',
        steps: [
          { title: 'Expand into standard form', marks: '½ Mark', math: 'kx² − 2kx + 6 = 0   ⇒   a = k,  b = −2k,  c = 6', tip: 'Note k ≠ 0 (otherwise it stops being quadratic!).' },
          { title: 'Set Discriminant D = 0', marks: '½ Mark', math: 'b² − 4ac = 0  ⇒  (−2k)² − 4(k)(6) = 0', tip: 'Write the condition "For equal roots, b² − 4ac = 0".' },
          { title: 'Factorise & solve for k', marks: '1 Mark', math: '4k² − 24k = 0  ⇒  4k(k − 6) = 0  ⇒  k = 0 (reject) or k = 6', tip: 'Rejecting k = 0 (since a ≠ 0) earns the full final mark!' }
        ]
      },
      {
        q: 'Exercise 4.2 Q5: Altitude of a right triangle is 7 cm less than its base. Hypotenuse is 13 cm. Find the other two sides.',
        totalMarks: '3 Marks',
        trick: 'Let base = x, altitude = x − 7, apply Pythagoras x² + (x − 7)² = 13²!',
        steps: [
          { title: 'Set up Pythagoras equation', marks: '1 Mark', math: 'x² + (x − 7)² = 13²  ⇒  x² + x² − 14x + 49 = 169', tip: 'Use (a − b)² = a² − 2ab + b² carefully.' },
          { title: 'Simplify & divide by 2', marks: '½ Mark', math: '2x² − 14x − 120 = 0  ⇒  x² − 7x − 60 = 0', tip: 'Dividing by 2 makes factorising super easy!' },
          { title: 'Factorise middle term (−12 and +5)', marks: '1 Mark', math: '(x − 12)(x + 5) = 0  ⇒  x = 12  or  x = −5 (rejected)', tip: 'Side length cannot be negative!' },
          { title: 'Write both sides with units', marks: '½ Mark', math: 'Base = 12 cm,   Altitude = 12 − 7 = 5 cm', tip: 'Check: 5² + 12² = 25 + 144 = 169 = 13² ✓!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Which of the following is NOT a quadratic equation?', opts: ['(x + 1)² = 2(x − 3)', 'x² − 2x = (−2)(3 − x)', '(x − 2)(x + 1) = (x − 1)(x + 3)', '(x + 2)³ = x³ − 4'], ans: 2, exp: 'In (C), x² cancels from both sides leaving a linear equation!' },
      { q: 'The roots of 100x² − 20x + 1 = 0 are:', opts: ['1/10, 1/10', '10, 10', '−1/10, 1/10', '1/5, 1/5'], ans: 0, exp: '(10x − 1)² = 0 ⇒ x = 1/10, 1/10 (two equal roots).' },
      { q: 'Find the discriminant of 3x² − 2x + (1/3) = 0:', opts: ['4', '−4', '0', '8'], ans: 2, exp: 'D = (−2)² − 4(3)(1/3) = 4 − 4 = 0.' },
      { q: 'Two consecutive positive integers whose product is 306 are:', opts: ['16, 17', '17, 18', '18, 19', '15, 16'], ans: 1, exp: 'x(x + 1) = 306 ⇒ 17 × 18 = 306.' },
      { q: 'If D > 0 for ax² + bx + c = 0, the roots are:', opts: ['Equal & real', 'Distinct & real', 'Not real', 'Always integers'], ans: 1, exp: 'D > 0 always yields two distinct real roots.' }
    ]
  },

  // ==================== CHAPTER 5 ====================
  {
    id: 5, part: 1, color: '#059669', vizType: 'apBars',
    title: 'Arithmetic Progressions',
    subtitle: 'Common Difference, nth Term, Term from End & Sum of First n Terms',
    formulas: [
      { name: 'Common Difference (d)', expr: 'd = a₂ − a₁ = a₃ − a₂ = aₖ₊₁ − aₖ', note: 'Always subtract PREVIOUS from NEXT! d can be positive, negative, or 0.' },
      { name: 'nth Term (General Term)', expr: 'aₙ = a + (n − 1) × d', note: 'Four variables (aₙ, a, n, d) — given any 3, find the 4th!' },
      { name: 'nth Term from the LAST Term (l)', expr: 'aₙ(from end) = l − (n − 1) × d', note: 'Awesome shortcut! Reverse the AP: first term becomes l and difference becomes −d.' },
      { name: 'Sum of First n Terms (Standard)', expr: 'Sₙ = (n / 2) × [ 2a + (n − 1) × d ]', note: 'Use when a, d, and n are known.' },
      { name: 'Sum Using First & Last Term', expr: 'Sₙ = (n / 2) × (a + l)', note: 'Fastest formula when first term a and last term l are given!' },
      { name: 'Sum of First n Positive Integers', expr: '1 + 2 + 3 + ... + n = [ n × (n + 1) ] / 2', note: 'Gauss’s famous shortcut (e.g., 1 to 100 = 5050).' },
      { name: 'Find nth Term from Sum Formula Sₙ', expr: 'aₙ = Sₙ − Sₙ₋₁   (and a₁ = S₁)', note: 'Frequently asked 2–3 mark board question!' }
    ],
    theorems: [
      {
        name: 'Gauss Pairing Proof for Sum Sₙ of an AP',
        totalMarks: '3 Marks (Classic Conceptual Derivation)',
        statement: 'The sum of the first n terms of an AP with first term a and common difference d is Sₙ = (n/2) × [ 2a + (n − 1)d ].',
        intuition: 'Write the AP forwards and backwards right underneath it! Every vertical pair adds up to the EXACT same number: [ 2a + (n − 1)d ]. Since there are n identical pairs, 2S = n × [ 2a + (n − 1)d ], so divide by 2!',
        proofSteps: [
          { title: 'Write S forwards & backwards', marks: '1 Mark', math: 'S = a + (a + d) + ... + [a + (n − 1)d]  &  S = [a + (n − 1)d] + ... + a', tip: 'Align first term with last term!' },
          { title: 'Add both equations term-by-term', marks: '1 Mark', math: '2S = [2a + (n − 1)d] + [2a + (n − 1)d] + ... (n times) = n[2a + (n − 1)d]', tip: 'Each of the n pairs sums to 2a + (n − 1)d.' },
          { title: 'Divide by 2', marks: '1 Mark', math: 'Sₙ = (n / 2) × [ 2a + (n − 1)d ] = (n / 2) × (a + l)', tip: 'Since l = a + (n − 1)d, you get both forms!' }
        ],
        mistake: 'Confusing n (number of terms) with aₙ (value of the nth term)! Remember: n MUST always be a positive whole number (1, 2, 3...).'
      }
    ],
    solved: [
      {
        q: 'Exercise 5.2 Q7: Find the 31st term of an AP whose 11th term is 38 and 16th term is 73.',
        totalMarks: '3 Marks',
        trick: 'Write a₁₁ = a + 10d and a₁₆ = a + 15d, then subtract to find d in 1 step!',
        steps: [
          { title: 'Form two equations using aₙ = a + (n − 1)d', marks: '1 Mark', math: 'a + 10d = 38 ...(1)   |   a + 15d = 73 ...(2)', tip: 'Always state the formula aₙ = a + (n − 1)d first!' },
          { title: 'Subtract Eq(1) from Eq(2) to find d', marks: '½ Mark', math: '(15d − 10d) = 73 − 38  ⇒  5d = 35  ⇒  d = 7', tip: 'a cancels out immediately.' },
          { title: 'Find first term a', marks: '½ Mark', math: 'a + 10(7) = 38  ⇒  a = 38 − 70 = −32', tip: 'Watch the negative sign!' },
          { title: 'Compute 31st term a₃₁', marks: '1 Mark', math: 'a₃₁ = a + 30d = −32 + (30 × 7) = −32 + 210 = 178', tip: 'Final answer: 178!' }
        ]
      },
      {
        q: 'Exercise 5.3 Q4: How many terms of the AP: 9, 17, 25, ... must be taken to give a sum of 636?',
        totalMarks: '3 Marks',
        trick: 'Plug a = 9, d = 8, Sₙ = 636 into Sₙ formula → solve the quadratic for positive integer n!',
        steps: [
          { title: 'Identify a, d, Sₙ & write formula', marks: '½ Mark', math: 'a = 9,  d = 8,  Sₙ = 636   |   Sₙ = (n/2) × [ 2a + (n − 1)d ]', tip: 'Always list given values clearly.' },
          { title: 'Substitute & form quadratic equation', marks: '1 Mark', math: '636 = (n/2) × [ 18 + 8(n − 1) ] = n(5 + 4n)  ⇒  4n² + 5n − 636 = 0', tip: 'Divide [18 + 8n − 8] = [10 + 8n] by 2 to get (5 + 4n)!' },
          { title: 'Solve quadratic equation', marks: '1 Mark', math: '(n − 12)(4n + 53) = 0  ⇒  n = 12  or  n = −53/4', tip: 'Use Quadratic Formula if splitting feels big!' },
          { title: 'Reject negative/fractional n', marks: '½ Mark', math: 'Since n must be a positive integer, n = 12 terms', tip: 'Stating WHY you rejected −53/4 secures the last ½ mark.' }
        ]
      }
    ],
    mcqs: [
      { q: 'The 20th term from the LAST term of the AP: 3, 8, 13, ..., 253 is:', opts: ['158', '163', '153', '148'], ans: 0, exp: 'Reverse AP: l = 253, −d = −5 ⇒ 253 + 19(−5) = 253 − 95 = 158.' },
      { q: 'How many three-digit numbers are divisible by 7?', opts: ['127', '128', '129', '130'], ans: 1, exp: 'AP: 105, 112, ..., 994. 994 = 105 + (n − 1)7 ⇒ 889/7 = 127 ⇒ n = 128.' },
      { q: 'If the sum of first n terms is Sₙ = 4n − n², what is the 1st term a₁?', opts: ['3', '4', '1', '5'], ans: 0, exp: 'a₁ = S₁ = 4(1) − (1)² = 4 − 1 = 3.' },
      { q: 'Find the sum of all odd numbers between 0 and 50:', opts: ['600', '625', '650', '525'], ans: 1, exp: '25 odd numbers (1 to 49). Sum of first n odd numbers = n² = 25² = 625!' },
      { q: 'If 2, □, 26 are in AP, the missing term is:', opts: ['12', '14', '15', '16'], ans: 1, exp: 'Arithmetic mean = (2 + 26) / 2 = 28 / 2 = 14.' }
    ]
  },

  // ==================== CHAPTER 6 ====================
  {
    id: 6, part: 1, color: '#7c3aed', vizType: 'bptTriangle',
    title: 'Triangles',
    subtitle: 'Similar Figures, BPT (Thales Theorem) & AAA, SSS, SAS Similarity Criteria',
    formulas: [
      { name: 'Basic Proportionality Theorem (BPT)', expr: 'In ΔABC, if DE ∥ BC  ⇒  (AD / DB) = (AE / EC)', note: 'Corollaries: (AD / AB) = (AE / AC)  and  (DB / AB) = (EC / AC).' },
      { name: 'Converse of BPT', expr: 'If (AD / DB) = (AE / EC)  ⇒  DE ∥ BC', note: 'Used to prove two lines are parallel!' },
      { name: 'Definition of Similar Triangles', expr: 'ΔABC ~ ΔDEF  ⇔  ∠A=∠D, ∠B=∠E, ∠C=∠F  AND  AB/DE = BC/EF = CA/FD', note: 'Vertex order matters! Always match equal angles in exact order.' },
      { name: 'AA / AAA Similarity Criterion', expr: 'Two pairs of equal angles  ⇒  Triangles are Similar', note: 'The most commonly used similarity shortcut in board proofs!' },
      { name: 'SSS & SAS Similarity Criteria', expr: 'SSS: AB/DE = BC/EF = CA/FD  |  SAS: AB/DE = AC/DF & included ∠A = ∠D', note: 'In SAS, the equal angle MUST lie BETWEEN the two proportional sides!' },
      { name: 'Ratio of Medians of Similar Triangles', expr: 'If ΔABC ~ ΔPQR  ⇒  (AB / PQ) = (Median AD / Median PM)', note: 'Corresponding medians, altitudes, and angle bisectors have the same ratio as sides.' }
    ],
    theorems: [
      {
        name: 'Theorem 6.1 — Basic Proportionality Theorem (Thales Theorem)',
        totalMarks: '4 Marks (MOST IMPORTANT BOARD THEOREM!)',
        statement: 'If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.',
        intuition: 'Two triangles sharing the same height have areas proportional to their bases! And two triangles trapped between the same parallel lines (DE ∥ BC) on the same base DE have EQUAL area — that single bridge links the left ratio AD/DB to the right ratio AE/EC!',
        proofSteps: [
          { title: 'Given, To Prove & Neat Diagram', marks: '1 Mark', math: 'Given: ΔABC with DE ∥ BC.  To Prove: AD / DB = AE / EC', tip: 'Draw ΔABC cleanly with DE ∥ BC. ½ mark for diagram + ½ mark for Given/To Prove.' },
          { title: 'Construction (Crucial Step!)', marks: '½ Mark', math: 'Join BE and CD.  Draw DM ⊥ AC and EN ⊥ AB', tip: 'Show dotted lines for BE, CD and perpendicular right-angle symbols at M and N.' },
          { title: 'Area Ratios on Side AB & Side AC', marks: '1½ Marks', math: 'ar(ADE)/ar(BDE) = [½×AD×EN]/[½×DB×EN] = AD/DB  |  ar(ADE)/ar(DEC) = AE/EC', tip: 'Common altitudes EN and DM cancel out cleanly!' },
          { title: 'Equal Areas Between Parallels → Conclusion', marks: '1 Mark', math: 'ar(BDE) = ar(DEC) (same base DE, between DE ∥ BC)  ⇒  AD / DB = AE / EC', tip: 'Stating "same base DE and between same parallels DE and BC" wins the full 4/4 marks!' }
        ],
        mistake: 'Skipping the Construction step or forgetting the reason why ar(ΔBDE) = ar(ΔDEC) costs 1 full mark!'
      },
      {
        name: 'Theorem 6.3 — AAA (AA) Similarity Criterion',
        totalMarks: '4 Marks (Frequent Board Theorem!)',
        statement: 'If in two triangles, corresponding angles are equal, then their corresponding sides are in the same ratio and hence the two triangles are similar.',
        intuition: 'Cut a copy of the smaller triangle inside the larger triangle (DP = AB, DQ = AC). Because angles match, the cut line PQ becomes parallel to the base EF, and BPT immediately proves the sides are proportional!',
        proofSteps: [
          { title: 'Given, To Prove & Diagram', marks: '1 Mark', math: 'Given: ∠A=∠D, ∠B=∠E, ∠C=∠F.  To Prove: AB/DE = BC/EF = AC/DF', tip: 'Draw ΔABC smaller than ΔDEF.' },
          { title: 'Construction & SAS Congruence', marks: '1 Mark', math: 'Cut DP = AB, DQ = AC; join PQ  ⇒  ΔABC ≅ ΔDPQ (SAS)', tip: 'Gives ∠B = ∠P = ∠E (corresponding angles).' },
          { title: 'Prove PQ ∥ EF & Apply BPT', marks: '1½ Marks', math: '∠P = ∠E ⇒ PQ ∥ EF  ⇒  DP/DE = DQ/DF  ⇒  AB/DE = AC/DF', tip: 'Substitute DP = AB and DQ = AC.' },
          { title: 'Extend to third side & conclude', marks: '½ Mark', math: 'Similarly AB/DE = BC/EF  ⇒  AB/DE = BC/EF = AC/DF ⇒ ΔABC ~ ΔDEF', tip: 'Clean 4/4 marks!' }
        ],
        mistake: 'Writing ΔABC ~ ΔDEF without matching corresponding vertices properly loses marks.'
      }
    ],
    solved: [
      {
        q: 'Textbook Ex 7: A girl of height 90 cm walks away from a 3.6 m lamp-post at 1.2 m/s. Find the length of her shadow after 4 seconds.',
        totalMarks: '3 Marks',
        trick: 'Convert 90 cm → 0.9 m first! Both stand at 90° and share the shadow-tip angle → AA similarity!',
        steps: [
          { title: 'Convert units & find distance walked', marks: '½ Mark', math: 'Height CD = 90 cm = 0.9 m  |  Distance BD = 1.2 × 4 = 4.8 m', tip: 'Mixing cm and m is the #1 mistake in this problem!' },
          { title: 'Prove ΔABE ~ ΔCDE (AA Similarity)', marks: '1 Mark', math: '∠B = ∠D = 90° (vertical)  and  ∠E = ∠E (common)  ⇒  ΔABE ~ ΔCDE', tip: 'Always write the similarity proof before taking side ratios!' },
          { title: 'Set up side proportion (let shadow DE = x)', marks: '½ Mark', math: '(BE / DE) = (AB / CD)  ⇒  (4.8 + x) / x = 3.6 / 0.9 = 4', tip: 'Remember BE = BD + DE = 4.8 + x!' },
          { title: 'Solve for x', marks: '1 Mark', math: '4.8 + x = 4x  ⇒  3x = 4.8  ⇒  x = 1.6 m', tip: 'Shadow length after 4 seconds = 1.6 m!' }
        ]
      },
      {
        q: 'Exercise 6.3 Q13: D is a point on side BC of ΔABC such that ∠ADC = ∠BAC. Show that CA² = CB × CD.',
        totalMarks: '2 Marks',
        trick: 'Spot CA² = CB × CD ⇒ rewrite as CA/CB = CD/CA ⇒ prove ΔABC ~ ΔDAC!',
        steps: [
          { title: 'Compare ΔABC and ΔDAC', marks: '1 Mark', math: '∠BAC = ∠ADC (given)  and  ∠C = ∠C (common angle)', tip: 'Two equal angles are enough!' },
          { title: 'Conclude AA Similarity & write ratio', marks: '½ Mark', math: 'ΔABC ~ ΔDAC (AA)  ⇒  (CA / CD) = (CB / CA)', tip: 'Match vertices carefully: A↔D, B↔A, C↔C!' },
          { title: 'Cross-multiply to finish', marks: '½ Mark', math: 'CA × CA = CB × CD  ⇒  CA² = CB × CD', tip: 'Hence proved!' }
        ]
      }
    ],
    mcqs: [
      { q: 'All equilateral triangles are always:', opts: ['Congruent', 'Similar', 'Right-angled', 'Scalene'], ans: 1, exp: 'All angles are 60° ⇒ always similar by AAA!' },
      { q: 'In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm, AE = 1 cm, then EC =', opts: ['1.5 cm', '2 cm', '3 cm', '2.5 cm'], ans: 1, exp: 'AD/DB = AE/EC ⇒ 1.5/3 = 1/EC ⇒ EC = 2 cm.' },
      { q: 'In ΔODC ~ ΔOBA, ∠BOC = 125° and ∠CDO = 70°. Find ∠OAB:', opts: ['55°', '70°', '125°', '65°'], ans: 0, exp: '∠DOC = 180° − 125° = 55° ⇒ ∠DCO = 180° − 70° − 55° = 55° = ∠OAB.' },
      { q: 'A 6 m pole casts a 4 m shadow; at the same time a tower casts a 28 m shadow. Tower height is:', opts: ['36 m', '42 m', '48 m', '24 m'], ans: 1, exp: 'h / 6 = 28 / 4 = 7 ⇒ h = 42 m.' },
      { q: 'Diagonals of a trapezium ABCD (AB ∥ DC) intersect at O. Which ratio holds?', opts: ['AO/BO = CO/DO', 'AO/CO = BO/AB', 'AO/DO = BO/CO', 'AB/CD = AO/BO'], ans: 0, exp: 'ΔAOB ~ ΔCOD (AA) ⇒ AO/CO = BO/DO ⇒ AO/BO = CO/DO.' }
    ]
  },

  // ==================== CHAPTER 7 ====================
  {
    id: 7, part: 1, color: '#0ea5e9', vizType: 'coordPlane',
    title: 'Coordinate Geometry',
    subtitle: 'Distance Formula, Section Formula, Mid-Point & Collinearity',
    formulas: [
      { name: 'Distance Formula', expr: 'PQ = √[ (x₂ − x₁)² + (y₂ − y₁)² ]', note: 'Also equals √[ (x₁ − x₂)² + (y₁ − y₂)² ] because squaring removes negatives.' },
      { name: 'Distance from Origin O(0, 0)', expr: 'OP = √(x² + y²)', note: 'Direct 1-mark formula.' },
      { name: 'Section Formula (Internal m₁ : m₂)', expr: 'P(x, y) = ( [m₁x₂ + m₂x₁] / [m₁ + m₂] , [m₁y₂ + m₂y₁] / [m₁ + m₂] )', note: 'Multiply m₁ with FAR endpoint B(x₂, y₂) and m₂ with A(x₁, y₁)!' },
      { name: 'k : 1 Ratio Shortcut', expr: 'P(x, y) = ( [kx₂ + x₁] / [k + 1] , [ky₂ + y₁] / [k + 1] )', note: 'Use whenever the question asks "In what ratio...?" — only 1 unknown k!' },
      { name: 'Mid-Point Formula (1 : 1)', expr: 'M(x, y) = ( [x₁ + x₂] / 2 , [y₁ + y₂] / 2 )', note: 'Average of x’s and average of y’s.' },
      { name: 'Axis Points & Equidistant Tricks', expr: 'Point on x-axis = (x, 0)  |  Point on y-axis = (0, y)  |  PA = PB ⇒ PA² = PB²', note: 'Squaring PA = PB eliminates square roots immediately!' }
    ],
    theorems: [
      {
        name: 'Derivation of Distance Formula & Section Formula',
        totalMarks: '2–3 Marks',
        statement: 'Distance PQ = √[(x₂ − x₁)² + (y₂ − y₁)²] comes from Pythagoras Theorem; Section Formula comes from AA similarity of two right triangles.',
        intuition: 'Any tilted segment on a grid is the hypotenuse of a right triangle with horizontal leg |x₂ − x₁| and vertical leg |y₂ − y₁|! And dividing that hypotenuse in ratio m₁ : m₂ splits both horizontal and vertical legs in the exact same ratio m₁ : m₂!',
        proofSteps: [
          { title: 'Distance: Horizontal & vertical legs', marks: '1 Mark', math: 'Base = x₂ − x₁,   Height = y₂ − y₁', tip: 'Draw perpendiculars to the x-axis.' },
          { title: 'Apply Pythagoras Theorem', marks: '1 Mark', math: 'PQ² = (x₂ − x₁)² + (y₂ − y₁)²  ⇒  PQ = √[ (x₂ − x₁)² + (y₂ − y₁)² ]', tip: 'Take only positive root since distance ≥ 0.' }
        ],
        mistake: 'Forgetting double negatives like [ 4 − (−2) ]² = (4 + 2)² = 36! Always wrap negative coordinates in brackets.'
      }
    ],
    solved: [
      {
        q: 'Exercise 7.1 Q7: Find the point on the x-axis which is equidistant from (2, −5) and (−2, 9).',
        totalMarks: '3 Marks',
        trick: 'A point on the x-axis ALWAYS has y = 0 → call it P(x, 0) and set PA² = PB²!',
        steps: [
          { title: 'Assume point on x-axis', marks: '½ Mark', math: 'Let P(x, 0) be equidistant from A(2, −5) and B(−2, 9)', tip: 'y-coordinate is 0 on x-axis!' },
          { title: 'Apply PA² = PB²', marks: '1 Mark', math: '(x − 2)² + (0 − (−5))² = (x − (−2))² + (0 − 9)²', tip: 'Using squares skips the square root sign!' },
          { title: 'Expand & cancel x² from both sides', marks: '1 Mark', math: 'x² − 4x + 4 + 25 = x² + 4x + 4 + 81  ⇒  −8x = 56  ⇒  x = −7', tip: 'x² and +4 cancel cleanly on both sides!' },
          { title: 'Write coordinates cleanly', marks: '½ Mark', math: 'Required point on x-axis is (−7, 0)', tip: 'Writing the full coordinate pair (−7, 0) instead of just x = −7 earns the final ½ mark!' }
        ]
      },
      {
        q: 'Exercise 7.2 Q4: Find the ratio in which the segment joining (−3, 10) and (6, −8) is divided by (−1, 6).',
        totalMarks: '2 Marks',
        trick: 'Assume ratio k : 1 — you only need to solve the x-coordinate equation!',
        steps: [
          { title: 'Apply k : 1 Section Formula to x', marks: '1 Mark', math: '−1 = [ k(6) + 1(−3) ] / (k + 1)', tip: 'Write the formula first for guaranteed ½ mark.' },
          { title: 'Cross-multiply & solve for k', marks: '1 Mark', math: '−k − 1 = 6k − 3  ⇒  7k = 2  ⇒  k = 2/7  ⇒  Ratio = 2 : 7', tip: 'Quick check on y: [2(−8) + 7(10)]/9 = 54/9 = 6 ✓!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Distance between (2, 3) and (4, 1) is:', opts: ['2', '2√2', '4', '√2'], ans: 1, exp: '√[(4 − 2)² + (1 − 3)²] = √(4 + 4) = √8 = 2√2.' },
      { q: 'Distance of (−5, 12) from the origin is:', opts: ['7', '17', '13', '169'], ans: 2, exp: '√[(−5)² + 12²] = √(25 + 144) = √169 = 13.' },
      { q: 'Ratio in which x-axis divides the join of A(1, −5) and B(−4, 5) is:', opts: ['1 : 1', '1 : 2', '2 : 1', '5 : 4'], ans: 0, exp: 'On x-axis y = 0 ⇒ (5k − 5)/(k + 1) = 0 ⇒ k = 1 ⇒ 1 : 1.' },
      { q: 'If AB is a diameter of a circle with centre (2, −3) and B(1, 4), then A is:', opts: ['(3, −10)', '(3, 10)', '(−3, 10)', '(1.5, 0.5)'], ans: 0, exp: 'Centre is midpoint: (x + 1)/2 = 2 ⇒ x = 3; (y + 4)/2 = −3 ⇒ y = −10 → (3, −10).' },
      { q: 'Area of a rhombus with diagonals d₁ and d₂ is:', opts: ['d₁ × d₂', '(1/2) × d₁ × d₂', '2 × (d₁ + d₂)', 'd₁² + d₂²'], ans: 1, exp: 'Area of rhombus = ½ × product of its diagonals.' }
    ]
  }
);
