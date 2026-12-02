// Complete Class X Mathematics (Part I & Part II) — All 14 Chapters
// Includes Formulas, Theorems, Colorful Textbook Step-by-Step Solutions, and MCQs

window.CLASS_X_CHAPTERS = [
  // ================= PART I =================
  {
    id: 1, part: 1, color: '#6366f1', icon: '🧬',
    title: 'Real Numbers',
    subtitle: 'Fundamental Theorem of Arithmetic, HCF & LCM, and Irrationality Proofs',
    formulas: [
      { name: 'Fundamental Theorem of Arithmetic', expr: 'Composite Number = p₁^a × p₂^b × p₃^c × ...', note: 'Every composite number can be factorised as a unique product of prime numbers (ignoring order).' },
      { name: 'HCF by Prime Factorisation', expr: 'HCF = Product of SMALLEST powers of COMMON primes', note: 'Only include primes present in ALL given numbers.' },
      { name: 'LCM by Prime Factorisation', expr: 'LCM = Product of GREATEST powers of ALL primes', note: 'Include every prime factor that appears in any of the numbers.' },
      { name: 'Golden HCF–LCM Identity (2 Numbers)', expr: 'HCF(a, b) × LCM(a, b) = a × b', note: '⚠️ Valid ONLY for 2 positive integers (NOT for 3 numbers!).' }
    ],
    theorems: [
      { name: 'Theorem 1.1 (FTA)', statement: 'Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.' },
      { name: 'Theorem 1.2 (Prime Divisibility)', statement: 'Let p be a prime number. If p divides a², then p divides a, where a is a positive integer.' },
      { name: 'Theorem 1.3 (Irrationality of √2)', statement: '√2 (and in general √p for any prime p) is irrational. Proved using Proof by Contradiction.' }
    ],
    solved: [
      {
        q: 'Textbook Ex 3: Find HCF and LCM of 96 and 404 by prime factorisation.',
        trick: 'Find HCF first, then use LCM = (a × b) ÷ HCF to save time!',
        steps: [
          { title: 'Prime factorise 96', math: '96 = 2 × 2 × 2 × 2 × 2 × 3 = 2⁵ × 3¹', tip: 'Divide repeatedly by 2 until odd (3).' },
          { title: 'Prime factorise 404', math: '404 = 2 × 2 × 101 = 2² × 101¹', tip: '101 is a prime number!' },
          { title: 'Pick smallest power of common prime (2)', math: 'HCF(96, 404) = 2² = 4', tip: 'Only 2 is common to both 96 and 404.' },
          { title: 'Use Golden Identity for LCM', math: 'LCM(96, 404) = (96 × 404) ÷ 4 = 96 × 101 = 9696', tip: 'Divide 404 ÷ 4 = 101 first to keep multiplication super easy!' }
        ]
      },
      {
        q: 'Exercise 1.2 Q2: Prove that 3 + 2√5 is irrational.',
        trick: 'Isolate √5 on one side and show it equals a rational fraction → Contradiction!',
        steps: [
          { title: 'Assume the opposite', math: '3 + 2√5 = a / b  (a, b are integers, b ≠ 0)', tip: 'Always start Proof by Contradiction by assuming the number is rational.' },
          { title: 'Move 3 to the right side', math: '2√5 = (a / b) − 3 = (a − 3b) / b', tip: 'Notice how +3 becomes −3 on the other side.' },
          { title: 'Divide both sides by 2', math: '√5 = (a − 3b) / (2b)', tip: 'Now √5 is isolated completely!' },
          { title: 'Spot the Contradiction', math: '(a − 3b) / (2b) is Rational  ⇒  √5 is Rational (FALSE!)', tip: 'Since √5 is known to be irrational, our assumption is wrong. Hence 3 + 2√5 is irrational!' }
        ]
      }
    ],
    mcqs: [
      { q: 'If HCF(306, 657) = 9, what is LCM(306, 657)?', opts: ['22338', '22383', '23238', '20104'], ans: 0, exp: 'LCM = (306 × 657) ÷ 9 = 34 × 657 = 22338.' },
      { q: 'For any natural number n, 6ⁿ ends with which digit?', opts: ['0', '5', '6', '2'], ans: 2, exp: '6¹ = 6, 6² = 36, 6³ = 216... Since 6ⁿ = (2 × 3)ⁿ lacks prime 5, it never ends in 0; it always ends in 6!' },
      { q: 'The HCF of 6, 72, and 120 is:', opts: ['2', '6', '12', '360'], ans: 1, exp: '6 = 2×3, 72 = 2³×3², 120 = 2³×3×5. Smallest common powers: 2¹ × 3¹ = 6.' }
    ]
  },

  {
    id: 2, part: 1, color: '#ec4899', icon: '🎢',
    title: 'Polynomials',
    subtitle: 'Degree, Geometrical Meaning of Zeroes, and Zeroes–Coefficients Relations',
    formulas: [
      { name: 'Zero of Linear Polynomial ax + b', expr: 'x = −b / a = −(Constant term) / (Coefficient of x)', note: 'A linear polynomial has exactly 1 zero (graph cuts x-axis once).' },
      { name: 'Quadratic Polynomial Zeroes (α, β)', expr: 'α + β = −b / a   and   α × β = c / a', note: 'For p(x) = ax² + bx + c (a ≠ 0). Graph is a parabola!' },
      { name: 'Form Quadratic from Sum (S) & Product (P)', expr: 'p(x) = k [ x² − (α + β)x + (α × β) ] = k [ x² − Sx + P ]', note: 'Take k = 1 (or denominator LCM) for a clean polynomial.' },
      { name: 'Cubic Polynomial Zeroes (α, β, γ)', expr: 'α + β + γ = −b/a  |  αβ + βγ + γα = c/a  |  αβγ = −d/a', note: 'For p(x) = ax³ + bx² + cx + d. At most 3 zeroes.' }
    ],
    theorems: [
      { name: 'Geometrical Meaning of Zeroes', statement: 'The zeroes of a polynomial p(x) are precisely the x-coordinates of the points where the graph of y = p(x) intersects the x-axis.' },
      { name: 'Maximum Number of Zeroes', statement: 'A polynomial p(x) of degree n has AT MOST n zeroes (Linear ≤ 1, Quadratic ≤ 2, Cubic ≤ 3).' }
    ],
    solved: [
      {
        q: 'Exercise 2.2 Q1(i): Find zeroes of x² − 2x − 8 and verify the relation with coefficients.',
        trick: 'Find two numbers that MULTIPLY to (a × c = −8) and ADD to (b = −2)!',
        steps: [
          { title: 'Split the middle term (−2x)', math: 'x² − 4x + 2x − 8 = 0', tip: '(−4) × (+2) = −8 and (−4) + (+2) = −2!' },
          { title: 'Group and factorise', math: 'x(x − 4) + 2(x − 4) = (x − 4)(x + 2)', tip: 'Both brackets (x − 4) must match!' },
          { title: 'Equate each bracket to 0', math: 'x − 4 = 0 ⇒ x = 4   |   x + 2 = 0 ⇒ x = −2', tip: 'So α = 4 and β = −2.' },
          { title: 'Verify Sum & Product', math: 'α + β = 4 + (−2) = 2 = −(−2)/1   |   α × β = 4 × (−2) = −8 = −8/1', tip: 'Both match −b/a and c/a perfectly! ✓' }
        ]
      }
    ],
    mcqs: [
      { q: 'If the graph of y = p(x) cuts the x-axis at 3 distinct points, how many zeroes does p(x) have?', opts: ['1', '2', '3', '0'], ans: 2, exp: 'Each intersection with the x-axis gives 1 real zero → 3 zeroes.' },
      { q: 'What is the sum of zeroes of p(x) = 3x² − 6x + 5?', opts: ['−2', '2', '5/3', '−5/3'], ans: 1, exp: 'Sum = −b / a = −(−6) / 3 = 6 / 3 = 2.' },
      { q: 'A quadratic polynomial with sum of zeroes = −3 and product = 2 is:', opts: ['x² − 3x + 2', 'x² + 3x + 2', 'x² + 3x − 2', 'x² − 3x − 2'], ans: 1, exp: 'x² − (sum)x + product = x² − (−3)x + 2 = x² + 3x + 2.' }
    ]
  },

  {
    id: 3, part: 1, color: '#06b6d4', icon: '🔀',
    title: 'Pair of Linear Equations',
    subtitle: 'Graphical Ratios, Substitution Method & Elimination Method',
    formulas: [
      { name: 'Intersecting Lines (Unique Solution)', expr: '(a₁ / a₂) ≠ (b₁ / b₂)', note: 'Consistent pair — lines cross at 1 exact point (x, y).' },
      { name: 'Coincident Lines (Infinitely Many Solutions)', expr: '(a₁ / a₂) = (b₁ / b₂) = (c₁ / c₂)', note: 'Dependent & Consistent — both equations draw the exact same line!' },
      { name: 'Parallel Lines (No Solution)', expr: '(a₁ / a₂) = (b₁ / b₂) ≠ (c₁ / c₂)', note: 'Inconsistent pair — lines never meet (like railway tracks!).' }
    ],
    theorems: [
      { name: 'Substitution Method (3 Steps)', statement: '1) Express one variable (say x) in terms of y from Eq(1).  2) Substitute into Eq(2) to solve for y.  3) Plug y back to get x.' },
      { name: 'Elimination Method (3 Steps)', statement: '1) Multiply equations so x or y has equal coefficients.  2) Add or subtract the equations to cancel that variable.  3) Solve and substitute back.' }
    ],
    solved: [
      {
        q: 'Exercise 3.3 Q1(i): Solve x + y = 5 and 2x − 3y = 4 by Elimination Method.',
        trick: 'Look for opposite signs (+y and −3y) — multiply Eq(1) by 3 and ADD!',
        steps: [
          { title: 'Multiply Eq(1) by 3 to match y coefficients', math: '3 × (x + y = 5)  ⇒  3x + 3y = 15   ...Eq(3)', tip: 'Now Eq(3) has +3y and Eq(2) has −3y!' },
          { title: 'Add Eq(3) and Eq(2) to eliminate y', math: '(3x + 3y) + (2x − 3y) = 15 + 4  ⇒  5x = 19', tip: '+3y and −3y cancel out cleanly to 0!' },
          { title: 'Solve for x', math: 'x = 19 / 5', tip: 'Divide both sides by 5.' },
          { title: 'Substitute x = 19/5 into Eq(1)', math: '(19 / 5) + y = 5  ⇒  y = 5 − (19 / 5) = (25 − 19) / 5 = 6 / 5', tip: 'Final solution: x = 19/5, y = 6/5!' }
        ]
      }
    ],
    mcqs: [
      { q: 'The pair 2x + 3y = 8 and 4x + 6y = 7 has:', opts: ['Unique solution', 'Infinitely many solutions', 'No solution', 'Two solutions'], ans: 2, exp: 'a₁/a₂ = 2/4 = 1/2, b₁/b₂ = 3/6 = 1/2, but c₁/c₂ = 8/7 ≠ 1/2 → Parallel lines → No solution!' },
      { q: 'If x + y = 14 and x − y = 4, then (x, y) is:', opts: ['(9, 5)', '(5, 9)', '(10, 4)', '(8, 6)'], ans: 0, exp: 'Add both: 2x = 18 ⇒ x = 9. Then y = 14 − 9 = 5.' },
      { q: 'A consistent pair of linear equations can represent:', opts: ['Only parallel lines', 'Intersecting or coincident lines', 'Only intersecting lines', 'Curved parabolas'], ans: 1, exp: 'Consistent means at least one solution → Intersecting (1) or Coincident (∞).' }
    ]
  },

  {
    id: 4, part: 1, color: '#f59e0b', icon: '⚡',
    title: 'Quadratic Equations',
    subtitle: 'Factorisation, Quadratic Formula & Nature of Roots (Discriminant)',
    formulas: [
      { name: 'Standard Quadratic Equation', expr: 'ax² + bx + c = 0   (a ≠ 0)', note: 'Always move all terms to one side before identifying a, b, c.' },
      { name: 'Quadratic Formula (Sridharacharya)', expr: 'x = [ −b ± √(b² − 4ac) ] / (2a)', note: 'Works for EVERY quadratic equation when b² − 4ac ≥ 0!' },
      { name: 'Discriminant (D)', expr: 'D = b² − 4ac', note: 'Tells the nature of roots without even solving the equation!' }
    ],
    theorems: [
      { name: 'Case 1: D > 0', statement: 'b² − 4ac > 0  ⇒  TWO DISTINCT REAL ROOTS.' },
      { name: 'Case 2: D = 0', statement: 'b² − 4ac = 0  ⇒  TWO EQUAL REAL ROOTS (both equal to −b / 2a).' },
      { name: 'Case 3: D < 0', statement: 'b² − 4ac < 0  ⇒  NO REAL ROOTS (square root of negative is not real).' }
    ],
    solved: [
      {
        q: 'Textbook Ex 3: Find the roots of 2x² − 5x + 3 = 0 by factorisation.',
        trick: 'Compute a × c = 2 × 3 = +6. Split −5x into two numbers multiplying to +6: (−2) and (−3)!',
        steps: [
          { title: 'Split middle term −5x', math: '2x² − 2x − 3x + 3 = 0', tip: '(−2) + (−3) = −5 and (−2) × (−3) = +6.' },
          { title: 'Take common factors from pairs', math: '2x(x − 1) − 3(x − 1) = 0', tip: 'Watch the − sign! −3 × (−1) = +3.' },
          { title: 'Factor out common bracket (x − 1)', math: '(2x − 3)(x − 1) = 0', tip: 'Product of two brackets is 0 ⇒ at least one bracket is 0.' },
          { title: 'Solve each linear equation', math: '2x − 3 = 0 ⇒ x = 3 / 2   |   x − 1 = 0 ⇒ x = 1', tip: 'Roots are 1 and 3/2!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Find the discriminant of 2x² − 4x + 3 = 0:', opts: ['8', '−8', '40', '0'], ans: 1, exp: 'D = (−4)² − 4(2)(3) = 16 − 24 = −8 < 0 (No real roots).' },
      { q: 'If 2x² + kx + 3 = 0 has two equal real roots, then k =', opts: ['±2√6', '±6', '±√6', '±4'], ans: 0, exp: 'D = 0 ⇒ k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±√24 = ±2√6.' },
      { q: 'The roots of x² − 3x − 10 = 0 are:', opts: ['5, −2', '−5, 2', '5, 2', '−5, −2'], ans: 0, exp: '(x − 5)(x + 2) = 0 ⇒ x = 5 or x = −2.' }
    ]
  },

  {
    id: 5, part: 1, color: '#10b981', icon: '🪜',
    title: 'Arithmetic Progressions',
    subtitle: 'Common Difference, nth Term & Sum of First n Terms',
    formulas: [
      { name: 'Common Difference (d)', expr: 'd = a₂ − a₁ = a₃ − a₂ = aₙ − aₙ₋₁', note: 'Always subtract PREVIOUS term from NEXT term! d can be +, −, or 0.' },
      { name: 'nth Term (General Term)', expr: 'aₙ = a + (n − 1) × d', note: 'a = first term, n = term position, d = common difference.' },
      { name: 'Sum of First n Terms (Standard)', expr: 'Sₙ = (n / 2) × [ 2a + (n − 1) × d ]', note: 'Use when a, d, and n are known.' },
      { name: 'Sum Using First & Last Term (l)', expr: 'Sₙ = (n / 2) × (a + l)', note: 'Super fast shortcut when last term l = aₙ is given!' },
      { name: 'Sum of First n Natural Numbers', expr: '1 + 2 + 3 + ... + n = [ n × (n + 1) ] / 2', note: 'Gauss’s famous childhood shortcut!' }
    ],
    theorems: [
      { name: 'Relation Between aₙ and Sₙ', statement: 'The nth term equals the difference of two consecutive sums: aₙ = Sₙ − Sₙ₋₁.' },
      { name: 'Arithmetic Mean', statement: 'If a, b, c are in AP, then b = (a + c) / 2.' }
    ],
    solved: [
      {
        q: 'Textbook Ex 7: How many two-digit numbers are divisible by 3?',
        trick: 'Write the first (12) and last (99) two-digit multiples of 3, then plug into aₙ = a + (n − 1)d!',
        steps: [
          { title: 'List the AP', math: '12, 15, 18, ..., 99', tip: 'First term a = 12, common difference d = 3, last term aₙ = 99.' },
          { title: 'Plug into the nth term formula', math: '99 = 12 + (n − 1) × 3', tip: 'We need to solve for n.' },
          { title: 'Subtract 12 from both sides', math: '99 − 12 = (n − 1) × 3  ⇒  87 = (n − 1) × 3', tip: 'Keep (n − 1) grouped together!' },
          { title: 'Divide by 3 and add 1', math: 'n − 1 = 87 ÷ 3 = 29  ⇒  n = 29 + 1 = 30', tip: 'There are exactly 30 two-digit numbers divisible by 3!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Find the 10th term of the AP: 2, 7, 12, ...', opts: ['45', '47', '50', '52'], ans: 1, exp: 'a = 2, d = 5. a₁₀ = 2 + (10 − 1) × 5 = 2 + 45 = 47.' },
      { q: 'What is the 30th term of the AP: 10, 7, 4, ...?', opts: ['97', '77', '−77', '−87'], ans: 2, exp: 'a = 10, d = 7 − 10 = −3. a₃₀ = 10 + 29 × (−3) = 10 − 87 = −77.' },
      { q: 'The sum of the first 100 positive integers is:', opts: ['5000', '5050', '5100', '4950'], ans: 1, exp: 'S₁₀₀ = [100 × (100 + 1)] / 2 = 50 × 101 = 5050.' }
    ]
  },

  {
    id: 6, part: 1, color: '#8b5cf6', icon: '📐',
    title: 'Triangles',
    subtitle: 'Similar Figures, BPT (Thales Theorem) & Criteria for Similarity',
    formulas: [
      { name: 'Basic Proportionality Theorem (BPT)', expr: 'If DE ∥ BC in ΔABC  ⇒  (AD / DB) = (AE / EC)', note: 'Also gives (AD / AB) = (AE / AC) and (DB / AB) = (EC / AC).' },
      { name: 'Condition for Similar Triangles', expr: '∠A = ∠D, ∠B = ∠E, ∠C = ∠F  AND  AB/DE = BC/EF = CA/FD', note: 'Write vertex correspondence in exact order: ΔABC ~ ΔDEF!' }
    ],
    theorems: [
      { name: 'Theorem 6.1 (BPT / Thales)', statement: 'If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.' },
      { name: 'Theorem 6.2 (Converse of BPT)', statement: 'If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.' },
      { name: 'Theorem 6.3 (AAA / AA Similarity)', statement: 'If corresponding angles of two triangles are equal (even just 2 angles!), their sides are proportional and the triangles are similar.' },
      { name: 'Theorem 6.4 (SSS) & Theorem 6.5 (SAS)', statement: 'SSS: All 3 pairs of sides proportional ⇒ Similar.  SAS: 1 equal angle AND its two including sides proportional ⇒ Similar.' }
    ],
    solved: [
      {
        q: 'Exercise 6.2 Q1(i): In ΔABC, DE ∥ BC with AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.',
        trick: 'Parallel line inside a triangle? Immediately apply BPT: AD / DB = AE / EC!',
        steps: [
          { title: 'Write BPT ratio', math: '(AD / DB) = (AE / EC)', tip: 'Because DE ∥ BC (Theorem 6.1).' },
          { title: 'Substitute known values', math: '(1.5 / 3) = (1 / EC)', tip: 'Notice 1.5 / 3 simplifies cleanly to 1 / 2!' },
          { title: 'Cross-multiply to find EC', math: '1.5 × EC = 3 × 1  ⇒  EC = 3 ÷ 1.5 = 2 cm', tip: 'Answer: EC = 2 cm!' }
        ]
      }
    ],
    mcqs: [
      { q: 'All circles are always:', opts: ['Congruent', 'Similar', 'Equal in area', 'None'], ans: 1, exp: 'All circles have the exact same shape (though radii may differ), so they are always similar!' },
      { q: 'A 6 m vertical pole casts a 4 m shadow. At the same time, a tower casts a 28 m shadow. Height of the tower is:', opts: ['36 m', '42 m', '48 m', '24 m'], ans: 1, exp: 'By AA similarity: (Height / 6) = (28 / 4) = 7 ⇒ Height = 6 × 7 = 42 m.' },
      { q: 'In ΔABC, DE ∥ BC. If AD = 2 cm, DB = 3 cm, AE = 4 cm, then EC =', opts: ['5 cm', '6 cm', '8 cm', '4 cm'], ans: 1, exp: 'By BPT: 2/3 = 4/EC ⇒ EC = (4 × 3) ÷ 2 = 6 cm.' }
    ]
  },

  {
    id: 7, part: 1, color: '#0ea5e9', icon: '📍',
    title: 'Coordinate Geometry',
    subtitle: 'Distance Formula, Section Formula & Mid-point Formula',
    formulas: [
      { name: 'Distance Formula', expr: 'PQ = √[ (x₂ − x₁)² + (y₂ − y₁)² ]', note: 'Derived straight from Pythagoras Theorem on the x-y plane!' },
      { name: 'Distance from Origin O(0, 0)', expr: 'OP = √(x² + y²)', note: 'Shortcut when one point is (0, 0).' },
      { name: 'Section Formula (Internal m₁ : m₂)', expr: 'P(x, y) = ( [m₁x₂ + m₂x₁] / [m₁ + m₂] , [m₁y₂ + m₂y₁] / [m₁ + m₂] )', note: 'Cross-multiply ratio m₁ with B(x₂, y₂) and m₂ with A(x₁, y₁)!' },
      { name: 'Mid-point Formula (1 : 1)', expr: 'M(x, y) = ( [x₁ + x₂] / 2 , [y₁ + y₂] / 2 )', note: 'Simply average the x-coordinates and average the y-coordinates!' }
    ],
    theorems: [
      { name: 'Collinearity Check', statement: 'Three points A, B, C lie on a straight line if AB + BC = AC (sum of two smaller distances equals the largest).' },
      { name: 'Parallelogram Trick', statement: 'Diagonals of a parallelogram bisect each other ⇒ Mid-point of AC = Mid-point of BD!' }
    ],
    solved: [
      {
        q: 'Exercise 7.1 Q1(i): Find the distance between P(2, 3) and Q(4, 1).',
        trick: 'Label (x₁, y₁) = (2, 3) and (x₂, y₂) = (4, 1) so you never mix up signs!',
        steps: [
          { title: 'Write Distance Formula', math: 'PQ = √[ (x₂ − x₁)² + (y₂ − y₁)² ]', tip: 'Remember: squares of negative numbers are ALWAYS positive!' },
          { title: 'Substitute coordinates', math: 'PQ = √[ (4 − 2)² + (1 − 3)² ]', tip: '4 − 2 = 2 and 1 − 3 = −2.' },
          { title: 'Square and add', math: 'PQ = √[ (2)² + (−2)² ] = √(4 + 4) = √8', tip: '(−2)² = +4, NOT −4!' },
          { title: 'Simplify the square root', math: 'PQ = √(4 × 2) = 2√2 units', tip: 'Final answer: 2√2 units!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Distance of point P(3, 4) from the origin (0, 0) is:', opts: ['7', '5', '1', '25'], ans: 1, exp: 'OP = √(3² + 4²) = √(9 + 16) = √25 = 5 units.' },
      { q: 'Mid-point of A(2, 4) and B(6, 8) is:', opts: ['(4, 6)', '(8, 12)', '(3, 5)', '(2, 2)'], ans: 0, exp: 'M = ( (2 + 6)/2 , (4 + 8)/2 ) = (4, 6).' },
      { q: 'Point dividing (−1, 7) and (4, −3) in ratio 2 : 3 is:', opts: ['(1, 3)', '(3, 1)', '(2, 3)', '(1, −3)'], ans: 0, exp: 'x = [2(4) + 3(−1)] / 5 = 5/5 = 1; y = [2(−3) + 3(7)] / 5 = 15/5 = 3 → (1, 3).' }
    ]
  },

  // ================= PART II =================
  {
    id: 8, part: 2, color: '#f43f5e', icon: '📡',
    title: 'Introduction to Trigonometry',
    subtitle: 'Trigonometric Ratios, Specific Angles (0°–90°) & Fundamental Identities',
    formulas: [
      { name: 'SOH – CAH – TOA Ratios', expr: 'sin A = Opp / Hyp  |  cos A = Adj / Hyp  |  tan A = Opp / Adj', note: 'Reciprocals: cosec A = 1/sin A,  sec A = 1/cos A,  cot A = 1/tan A.' },
      { name: 'Quotient Relations', expr: 'tan A = sin A / cos A   and   cot A = cos A / sin A', note: 'Convert everything to sin and cos when stuck on a proof!' },
      { name: 'Identity 1 (Pythagorean Master)', expr: 'sin² A + cos² A = 1', note: 'Also: sin² A = 1 − cos² A  and  cos² A = 1 − sin² A.' },
      { name: 'Identity 2 & Identity 3', expr: '1 + tan² A = sec² A   |   1 + cot² A = cosec² A', note: 'Means sec² A − tan² A = 1  and  cosec² A − cot² A = 1!' },
      { name: 'Standard Angles Cheat-Row (sin θ)', expr: '0°: 0 | 30°: 1/2 | 45°: 1/√2 | 60°: √3/2 | 90°: 1', note: 'Memory Trick: √(0/4), √(1/4), √(2/4), √(3/4), √(4/4)! Reverse for cos θ!' }
    ],
    theorems: [
      { name: 'Angle Independence', statement: 'Trigonometric ratios depend ONLY on the angle, NOT on the size of the right triangle (proved by AA similarity).' },
      { name: 'Value Bounds', statement: 'For acute angles, sin A and cos A are always ≤ 1, while sec A and cosec A are always ≥ 1.' }
    ],
    solved: [
      {
        q: 'Exercise 8.2 Q1(i): Evaluate sin 60° cos 30° + sin 30° cos 60°.',
        trick: 'Plug exact values from the 0°–90° table and watch the fractions add cleanly!',
        steps: [
          { title: 'Recall exact values', math: 'sin 60° = √3/2, cos 30° = √3/2, sin 30° = 1/2, cos 60° = 1/2', tip: 'Notice sin 60° = cos 30° and sin 30° = cos 60°!' },
          { title: 'Substitute with brackets', math: '(√3 / 2) × (√3 / 2) + (1 / 2) × (1 / 2)', tip: 'Remember √3 × √3 = 3!' },
          { title: 'Multiply fractions', math: '(3 / 4) + (1 / 4)', tip: 'Same denominator 4 — just add numerators!' },
          { title: 'Add to finish', math: '(3 + 1) / 4 = 4 / 4 = 1', tip: 'Answer = 1!' }
        ]
      }
    ],
    mcqs: [
      { q: '9 sec² A − 9 tan² A is equal to:', opts: ['1', '9', '8', '0'], ans: 1, exp: 'Factor out 9: 9(sec² A − tan² A) = 9 × 1 = 9.' },
      { q: '(2 tan 30°) / (1 + tan² 30°) equals:', opts: ['sin 60°', 'cos 60°', 'tan 60°', 'sin 30°'], ans: 0, exp: '[2(1/√3)] / [1 + 1/3] = (2/√3) ÷ (4/3) = √3/2 = sin 60°.' },
      { q: 'sin 2A = 2 sin A is true when A =', opts: ['0°', '30°', '45°', '60°'], ans: 0, exp: 'At A = 0°: sin 0° = 0 and 2 sin 0° = 0. Both match!' }
    ]
  },

  {
    id: 9, part: 2, color: '#14b8a6', icon: '🗼',
    title: 'Applications of Trigonometry',
    subtitle: 'Heights, Distances, Angle of Elevation & Angle of Depression',
    formulas: [
      { name: 'Angle of Elevation (Looking UP)', expr: 'tan θ = Height (Opp) / Distance (Adj)', note: 'Angle between horizontal eye-level and line of sight upwards.' },
      { name: 'Angle of Depression (Looking DOWN)', expr: 'Angle of Depression = Alternate Interior Angle of Elevation', note: 'Always draw a horizontal dotted line at the observer’s eye first!' },
      { name: 'Quick Tan Values Used Most', expr: 'tan 30° = 1/√3  |  tan 45° = 1  |  tan 60° = √3', note: 'At 45°, Height = Base distance automatically!' }
    ],
    theorems: [
      { name: 'Observer Height Rule', statement: 'If an observer of height h looks at a tower, Total Tower Height = (Opposite side of eye-level triangle) + h.' }
    ],
    solved: [
      {
        q: 'Exercise 9.1 Q1: A circus artist climbs a 20 m rope tied from top of a vertical pole to the ground at 30°. Find the pole’s height.',
        trick: 'Given Hypotenuse (20 m) and need Opposite (Height) → Use sin θ!',
        steps: [
          { title: 'Identify sides for angle 30°', math: 'Hypotenuse (AC) = 20 m   |   Opposite (AB) = Height = ?', tip: 'Opposite / Hypotenuse = sin 30°.' },
          { title: 'Set up the trig equation', math: 'sin 30° = AB / AC = AB / 20', tip: 'Recall sin 30° = 1 / 2.' },
          { title: 'Solve for AB', math: '(1 / 2) = AB / 20  ⇒  AB = 20 ÷ 2 = 10 m', tip: 'Height of the pole is 10 m!' }
        ]
      }
    ],
    mcqs: [
      { q: 'If the shadow of a tower equals its height, the Sun’s angle of elevation is:', opts: ['30°', '45°', '60°', '90°'], ans: 1, exp: 'tan θ = Height / Shadow = 1 ⇒ θ = 45°.' },
      { q: 'From 15 m away from a tower’s foot, angle of elevation is 60°. Tower height is:', opts: ['15 m', '15√3 m', '15/√3 m', '30 m'], ans: 1, exp: 'tan 60° = h / 15 ⇒ √3 = h / 15 ⇒ h = 15√3 m.' },
      { q: 'An observer looks down from a balcony at a boat. The angle with horizontal is:', opts: ['Angle of elevation', 'Angle of depression', 'Right angle', 'Reflex angle'], ans: 1, exp: 'Looking below the horizontal level forms the angle of depression.' }
    ]
  },

  {
    id: 10, part: 2, color: '#eab308', icon: '⭕',
    title: 'Circles',
    subtitle: 'Tangents, Point of Contact & Equal Tangents from External Point',
    formulas: [
      { name: 'Tangent–Radius Right Triangle', expr: 'OP² + PQ² = OQ²   (∠OPQ = 90°)', note: 'Radius OP is perpendicular to tangent PQ at point of contact P!' },
      { name: 'External Point Tangents', expr: 'PT₁ = PT₂', note: 'Both tangents from an external point P have equal length.' },
      { name: 'Supplementary Angles Property', expr: '∠PTQ + ∠POQ = 180°', note: 'Angle between tangents + central angle = 180°.' }
    ],
    theorems: [
      { name: 'Theorem 10.1 (Radius ⊥ Tangent)', statement: 'The tangent at any point of a circle is perpendicular to the radius through the point of contact.' },
      { name: 'Theorem 10.2 (Equal Tangents)', statement: 'The lengths of tangents drawn from an external point to a circle are equal (proved by RHS congruence).' }
    ],
    solved: [
      {
        q: 'Exercise 10.2 Q1: Tangent from Q has length 24 cm and Q is 25 cm from centre O. Find the radius.',
        trick: 'Theorem 10.1 makes ΔOPQ a right triangle at P → Use Pythagoras!',
        steps: [
          { title: 'Apply Theorem 10.1', math: '∠OPQ = 90°  ⇒  OQ is the hypotenuse (25 cm)', tip: 'The side opposite 90° is ALWAYS the hypotenuse.' },
          { title: 'Apply Pythagoras Theorem', math: 'OP² + PQ² = OQ²  ⇒  r² + (24)² = (25)²', tip: '24² = 576 and 25² = 625.' },
          { title: 'Solve for radius r', math: 'r² = 625 − 576 = 49  ⇒  r = √49 = 7 cm', tip: 'Classic (7, 24, 25) Pythagorean triplet! Radius = 7 cm.' }
        ]
      }
    ],
    mcqs: [
      { q: 'How many tangents can be drawn from a point OUTSIDE a circle?', opts: ['0', '1', '2', 'Infinitely many'], ans: 2, exp: 'Inside = 0, On circle = 1, Outside = exactly 2 tangents.' },
      { q: 'If TP and TQ are tangents and ∠POQ = 110°, then ∠PTQ =', opts: ['60°', '70°', '80°', '90°'], ans: 1, exp: '∠PTQ + ∠POQ = 180° ⇒ ∠PTQ = 180° − 110° = 70°.' },
      { q: 'A circle can have at most how many parallel tangents?', opts: ['1', '2', '4', 'Infinite'], ans: 1, exp: 'At most 2 parallel tangents (touching opposite ends of a diameter).' }
    ]
  },

  {
    id: 11, part: 2, color: '#22c55e', icon: '🍕',
    title: 'Areas Related to Circles',
    subtitle: 'Arc Length, Area of Sector & Area of Segment',
    formulas: [
      { name: 'Length of an Arc (angle θ)', expr: 'Arc Length = (θ / 360) × 2 × π × r', note: 'Fraction (θ/360) of the full circumference 2πr.' },
      { name: 'Area of Minor Sector', expr: 'Area of Sector = (θ / 360) × π × r²', note: 'Fraction (θ/360) of the full circle area πr² (like a pizza slice!).' },
      { name: 'Area of Major Sector', expr: 'Major Sector = πr² − Minor Sector = [ (360 − θ) / 360 ] × πr²', note: 'Subtract minor sector from full circle!' },
      { name: 'Area of Minor Segment', expr: 'Area of Segment = Area of Sector − Area of ΔOAB', note: 'For θ = 90°: Area(Δ) = (1/2)r². For θ = 60°: Area(Δ) = (√3/4)r².' }
    ],
    theorems: [
      { name: 'Clock Minute-Hand Shortcut', statement: 'A clock minute hand moves 360° in 60 minutes ⇒ 6° per minute (30° in 5 minutes)!' }
    ],
    solved: [
      {
        q: 'Exercise 11.1 Q1: Find the area of a sector of a circle with radius 6 cm and angle 60° (π = 22/7).',
        trick: 'Write θ/360 first and cancel zeros & factors before multiplying!',
        steps: [
          { title: 'Write Sector Area Formula', math: 'Area = (θ / 360) × π × r²', tip: 'Given r = 6 cm, θ = 60°.' },
          { title: 'Substitute values', math: 'Area = (60 / 360) × (22 / 7) × 6 × 6', tip: '60 / 360 simplifies straight to 1 / 6!' },
          { title: 'Cancel 6 with 6', math: 'Area = (1 / 6) × (22 / 7) × 6 × 6 = (22 × 6) / 7', tip: 'Cancelling first makes arithmetic effortless!' },
          { title: 'Final value', math: 'Area = 132 / 7 cm² ≈ 18.86 cm²', tip: 'Keep fraction 132/7 cm² (exact textbook answer!).' }
        ]
      }
    ],
    mcqs: [
      { q: 'Angle swept by the minute hand of a clock in 5 minutes is:', opts: ['15°', '30°', '45°', '60°'], ans: 1, exp: '360° ÷ 60 min = 6°/min ⇒ 5 × 6° = 30°.' },
      { q: 'Area of a sector of angle p° and radius R is:', opts: ['(p/180)×2πR', '(p/180)×πR²', '(p/360)×2πR', '(p/720)×2πR²'], ans: 3, exp: '(p/720) × 2πR² simplifies to (p/360) × πR²!' },
      { q: 'If r = 21 cm and θ = 60°, the arc length is (π = 22/7):', opts: ['11 cm', '22 cm', '44 cm', '66 cm'], ans: 1, exp: '(60/360) × 2 × (22/7) × 21 = (1/6) × 2 × 66 = 22 cm.' }
    ]
  },

  {
    id: 12, part: 2, color: '#f97316', icon: '🧊',
    title: 'Surface Areas and Volumes',
    subtitle: 'Combinations of Solids — Cube, Cuboid, Cylinder, Cone, Sphere & Hemisphere',
    formulas: [
      { name: 'Cylinder (r, h)', expr: 'CSA = 2πrh  |  TSA = 2πr(h + r)  |  Vol = πr²h', note: 'CSA is the curved label around a tin can.' },
      { name: 'Cone (r, h, l = √[r² + h²])', expr: 'CSA = πrl  |  TSA = πr(l + r)  |  Vol = (1/3) × πr²h', note: 'Cone volume is exactly ONE-THIRD of a cylinder with same r, h!' },
      { name: 'Sphere (r)', expr: 'SA = 4πr²   |   Vol = (4/3) × πr³', note: 'A sphere has only curved surface — no flat faces.' },
      { name: 'Hemisphere (r)', expr: 'CSA = 2πr²  |  TSA = 3πr²  |  Vol = (2/3) × πr³', note: 'TSA adds the flat circular base (+πr²).' },
      { name: 'Cuboid (l, b, h) & Cube (a)', expr: 'Cuboid: TSA = 2(lb + bh + hl), V = lbh  |  Cube: TSA = 6a², V = a³', note: 'For combined solids: ADD exposed surfaces only; ADD volumes directly!' }
    ],
    theorems: [
      { name: 'Golden Rule of Combined Solids', statement: 'Surface Area = Sum of ONLY VISIBLE surfaces (hidden joined faces disappear!).  Volume = Direct sum (or difference for cavities) of individual volumes.' }
    ],
    solved: [
      {
        q: 'Exercise 12.1 Q1: Two cubes each of volume 64 cm³ are joined end to end. Find surface area of the resulting cuboid.',
        trick: 'First find cube edge a = ∛64 = 4 cm. Joining two cubes doubles ONLY the length!',
        steps: [
          { title: 'Find edge of one cube', math: 'a³ = 64  ⇒  a = ∛64 = 4 cm', tip: '4 × 4 × 4 = 64.' },
          { title: 'Dimensions of new cuboid', math: 'l = 4 + 4 = 8 cm,  b = 4 cm,  h = 4 cm', tip: 'Only length doubles; breadth & height stay 4 cm!' },
          { title: 'Apply Cuboid TSA Formula', math: 'TSA = 2 × [ (l × b) + (b × h) + (h × l) ]', tip: 'Plug in l = 8, b = 4, h = 4.' },
          { title: 'Calculate inside brackets first', math: 'TSA = 2 × [ (8×4) + (4×4) + (4×8) ] = 2 × [ 32 + 16 + 32 ] = 2 × 80 = 160 cm²', tip: 'Answer = 160 cm²!' }
        ]
      }
    ],
    mcqs: [
      { q: 'A cone of radius 1 cm and height 1 cm stands on a hemisphere of radius 1 cm. Total volume is:', opts: ['π cm³', '2π cm³', '(2/3)π cm³', '(4/3)π cm³'], ans: 0, exp: 'V = (1/3)π(1)²(1) + (2/3)π(1)³ = (1/3 + 2/3)π = π cm³.' },
      { q: 'TSA of a medicine capsule (cylinder + 2 hemispheres of radius r) is:', opts: ['2πrh + 2πr²', '2πrh + 4πr²', 'πr²h + 4πr²', '2πr(h + r)'], ans: 1, exp: 'CSA of cylinder (2πrh) + 2 × CSA of hemisphere (2 × 2πr²) = 2πrh + 4πr².' },
      { q: 'Slant height l of a cone with radius 3 cm and height 4 cm is:', opts: ['5 cm', '7 cm', '12 cm', '25 cm'], ans: 0, exp: 'l = √(3² + 4²) = √(9 + 16) = √25 = 5 cm.' }
    ]
  },

  {
    id: 13, part: 2, color: '#a855f7', icon: '📊',
    title: 'Statistics',
    subtitle: 'Mean (3 Methods), Mode & Median of Grouped Data',
    formulas: [
      { name: 'Class Mark (Mid-point xᵢ)', expr: 'xᵢ = (Upper limit + Lower limit) / 2', note: 'Representative value of each class interval.' },
      { name: 'Mean — Direct & Assumed Mean', expr: 'x̄ = (Σfᵢxᵢ) / (Σfᵢ)   |   x̄ = a + [ (Σfᵢdᵢ) / (Σfᵢ) ]', note: 'dᵢ = xᵢ − a (choose middle xᵢ as assumed mean a).' },
      { name: 'Mean — Step-Deviation Method', expr: 'x̄ = a + [ (Σfᵢuᵢ) / (Σfᵢ) ] × h   where uᵢ = (xᵢ − a) / h', note: 'Best when numbers are large and have a common class size h!' },
      { name: 'Mode of Grouped Data', expr: 'Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h', note: 'f₁ = modal class freq (highest), f₀ = preceding freq, f₂ = succeeding freq.' },
      { name: 'Median of Grouped Data', expr: 'Median = l + [ ( (n/2) − cf ) / f ] × h', note: 'cf = cumulative frequency of class BEFORE median class; f = median class freq.' },
      { name: 'Empirical Relationship', expr: '3 × Median = Mode + (2 × Mean)', note: 'Super useful 1-mark exam formula to find any 3rd measure!' }
    ],
    theorems: [
      { name: 'Continuous Class Rule', statement: 'Before applying Mode or Median formulas, ensure class intervals are continuous (e.g., 118–126 becomes 117.5–126.5).' }
    ],
    solved: [
      {
        q: 'Textbook Ex 5: Family sizes 1–3(7), 3–5(8), 5–7(2), 7–9(2), 9–11(1). Find the Mode.',
        trick: 'Spot the BIGGEST frequency first — that row is your Modal Class (f₁)!',
        steps: [
          { title: 'Identify the Modal Class', math: 'Max frequency = 8  ⇒  Modal class = 3 − 5', tip: 'So l = 3, h = 5 − 3 = 2.' },
          { title: 'Read f₁, f₀, and f₂', math: 'f₁ = 8,   f₀ = 7 (before),   f₂ = 2 (after)', tip: 'Think 0 → 1 → 2 in order: Before, Modal, After!' },
          { title: 'Plug into Mode Formula', math: 'Mode = 3 + [ (8 − 7) / (2×8 − 7 − 2) ] × 2', tip: 'Compute numerator (8 − 7 = 1) and denominator (16 − 9 = 7).' },
          { title: 'Simplify to finish', math: 'Mode = 3 + (1 / 7) × 2 = 3 + (2 / 7) = 3.286', tip: 'Notice 3.286 lies inside 3–5! Always check your answer is inside the modal class.' }
        ]
      }
    ],
    mcqs: [
      { q: 'Which empirical relation connects Mean, Median, and Mode?', opts: ['3 Median = Mode + 2 Mean', '3 Mean = Mode + 2 Median', '2 Median = Mode + 3 Mean', 'Mode = Mean + Median'], ans: 0, exp: 'Always remember: 3 Median = Mode + 2 Mean!' },
      { q: 'The class mark of the class interval 25 − 40 is:', opts: ['30', '32.5', '35', '15'], ans: 1, exp: 'Class mark = (25 + 40) / 2 = 65 / 2 = 32.5.' },
      { q: 'If Mean = 20 and Median = 22, then Mode =', opts: ['24', '26', '18', '28'], ans: 1, exp: 'Mode = 3(22) − 2(20) = 66 − 40 = 26.' }
    ]
  },

  {
    id: 14, part: 2, color: '#ec4899', icon: '🎲',
    title: 'Probability',
    subtitle: 'Theoretical Probability, Complementary Events, Dice, Coins & Cards',
    formulas: [
      { name: 'Theoretical Probability P(E)', expr: 'P(E) = (Favourable Outcomes) / (Total Possible Outcomes)', note: 'Assumes all outcomes are equally likely.' },
      { name: 'Complementary Event Rule', expr: 'P(E) + P(not E) = 1   ⇒   P(Ē) = 1 − P(E)', note: 'Super handy for "at least one" or "not red" questions!' },
      { name: 'Probability Bounds', expr: '0 ≤ P(E) ≤ 1', note: 'Impossible Event = 0  |  Sure (Certain) Event = 1  |  Never negative!' },
      { name: '52-Card Deck Quick Breakdown', expr: '52 Cards = 26 Red (13♥, 13♦) + 26 Black (13♠, 13♣)', note: '12 Face cards (4K, 4Q, 4J), 4 Aces. Sum of all elementary events = 1.' }
    ],
    theorems: [
      { name: 'Sum of Elementary Events', statement: 'The sum of the probabilities of all the elementary events of an experiment is always equal to 1.' }
    ],
    solved: [
      {
        q: 'Textbook Ex 13: Two dice are thrown together. Find the probability that the sum is 8.',
        trick: 'Two dice ALWAYS have 6 × 6 = 36 total ordered outcomes!',
        steps: [
          { title: 'Count Total Possible Outcomes', math: 'Total outcomes = 6 × 6 = 36', tip: '(1, 4) and (4, 1) are counted as two DIFFERENT outcomes!' },
          { title: 'List pairs whose sum is 8', math: '{ (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) }', tip: 'Count carefully: there are 5 favourable pairs!' },
          { title: 'Apply Probability Formula', math: 'P(sum = 8) = 5 / 36', tip: 'Cannot simplify further — final answer is 5/36!' }
        ]
      }
    ],
    mcqs: [
      { q: 'Which of the following CANNOT be the probability of an event?', opts: ['2/3', '−1.5', '15%', '0.7'], ans: 1, exp: 'Probability must be between 0 and 1 (inclusive). −1.5 is negative → impossible!' },
      { q: 'If P(E) = 0.05, what is P(not E)?', opts: ['0.95', '0.05', '0.5', '1.05'], ans: 0, exp: 'P(not E) = 1 − 0.05 = 0.95.' },
      { q: 'One card is drawn from 52 cards. Probability of getting a Face Card is:', opts: ['1/13', '3/13', '1/4', '4/13'], ans: 1, exp: '12 face cards out of 52 ⇒ 12/52 = 3/13.' }
    ]
  }
];
