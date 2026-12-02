// Interactive Maths Basics Lab — Generators & Reference Data

window.MATHS_BASICS = {
  // 1. Step-by-step Column Multiplication Generator
  generateMultiplicationSteps(a, b) {
    a = Math.max(1, Math.min(9999, Math.floor(Number(a) || 24)));
    b = Math.max(1, Math.min(999, Math.floor(Number(b) || 13)));
    const bDigits = String(b).split('').reverse().map(Number);
    const steps = [];

    steps.push({
      title: 'Step 1: Set Up the Numbers',
      math: `${a} × ${b}`,
      explain: `We will multiply ${a} by each digit of ${b} from right to left (ones, tens, hundreds...), then add all partial products!`
    });

    const partials = [];
    const placeNames = ['Ones', 'Tens', 'Hundreds'];
    bDigits.forEach((digit, idx) => {
      const placeVal = Math.pow(10, idx);
      const raw = a * digit;
      const shifted = raw * placeVal;
      partials.push(shifted);
      steps.push({
        title: `Step ${idx + 2}: Multiply by the ${placeNames[idx] || ('10^' + idx)} Digit (${digit})`,
        math: idx === 0
          ? `${a} × ${digit} = ${raw}`
          : `${a} × (${digit} × ${placeVal}) = ${raw} × ${placeVal} = ${shifted}`,
        explain: idx === 0
          ? `Multiply ${a} by ${digit} (ones place). Result = ${raw}.`
          : `Multiply ${a} by ${digit} to get ${raw}, then attach ${idx} zero${idx > 1 ? 's' : ''} (because ${digit} is in the ${placeNames[idx].toLowerCase()} place) → ${shifted}.`
      });
    });

    const total = a * b;
    if (partials.length > 1) {
      steps.push({
        title: `Step ${steps.length + 1}: Add All Partial Products`,
        math: `${partials.join(' + ')} = ${total}`,
        explain: `Add the partial results carefully aligned by place value to get the final product!`
      });
    }

    steps.push({
      title: 'Final Answer 🎉',
      math: `${a} × ${b} = ${total}`,
      explain: `Quick mental check: ${a} × ${b} equals ${total}.`
    });

    return { a, b, total, partials, steps };
  },

  // 2. Step-by-step Long Division Generator
  generateDivisionSteps(dividend, divisor) {
    dividend = Math.max(1, Math.min(99999, Math.floor(Number(dividend) || 156)));
    divisor = Math.max(1, Math.min(999, Math.floor(Number(divisor) || 12)));
    const digits = String(dividend).split('').map(Number);
    const steps = [];

    steps.push({
      title: 'Step 1: Remember DMSB (Divide → Multiply → Subtract → Bring Down)',
      math: `${dividend} ÷ ${divisor} = ?`,
      explain: `Dividend = ${dividend} (number inside), Divisor = ${divisor} (number outside). We work from left to right one digit at a time.`
    });

    let current = 0;
    let quotientDigits = [];
    let started = false;

    for (let i = 0; i < digits.length; i++) {
      current = current * 10 + digits[i];
      if (current < divisor && !started && i < digits.length - 1) {
        steps.push({
          title: `Check Digit ${digits[i]} (Too Small)`,
          math: `${current} < ${divisor}`,
          explain: `${divisor} cannot go into ${current}, so we bring down the next digit (${digits[i + 1]}) to make ${current * 10 + digits[i + 1]}.`
        });
        continue;
      }
      started = true;
      const q = Math.floor(current / divisor);
      const prod = q * divisor;
      const rem = current - prod;
      quotientDigits.push(q);

      steps.push({
        title: `Divide ${current} by ${divisor}`,
        math: `${divisor} × ${q} = ${prod}  |  ${current} − ${prod} = ${rem}`,
        explain: `How many times does ${divisor} fit into ${current}? ${q} time(s)! Multiply ${divisor} × ${q} = ${prod}, then subtract: ${current} − ${prod} = ${rem}.${i < digits.length - 1 ? ` Next, bring down ${digits[i + 1]}.` : ''}`
      });
      current = rem;
    }

    const quotient = Math.floor(dividend / divisor);
    const remainder = dividend % divisor;

    steps.push({
      title: 'Final Check (Euclid Division Rule) ✓',
      math: `${dividend} = (${divisor} × ${quotient}) + ${remainder}`,
      explain: `Quotient = ${quotient}, Remainder = ${remainder}. Always verify: Dividend = (Divisor × Quotient) + Remainder!`
    });

    return { dividend, divisor, quotient, remainder, steps };
  },

  // 3. Step-by-step HCF & LCM Generator
  primeFactors(n) {
    const res = [];
    let num = n, d = 2;
    while (d * d <= num) {
      while (num % d === 0) {
        res.push(d);
        num = Math.floor(num / d);
      }
      d++;
    }
    if (num > 1) res.push(num);
    return res;
  },

  generateHcfLcmSteps(a, b) {
    a = Math.max(2, Math.min(9999, Math.floor(Number(a) || 24)));
    b = Math.max(2, Math.min(9999, Math.floor(Number(b) || 36)));

    const fa = this.primeFactors(a);
    const fb = this.primeFactors(b);

    const mapA = new Map();
    fa.forEach(p => mapA.set(p, (mapA.get(p) || 0) + 1));
    const mapB = new Map();
    fb.forEach(p => mapB.set(p, (mapB.get(p) || 0) + 1));

    const sup = (e) => String(e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join('');
    const fmt = (m) => Array.from(m.entries()).sort((x, y) => x[0] - y[0]).map(([p, e]) => e > 1 ? `${p}${sup(e)}` : `${p}`).join(' × ');

    const allPrimes = Array.from(new Set([...mapA.keys(), ...mapB.keys()])).sort((x, y) => x - y);
    let hcf = 1, lcm = 1;
    const hcfParts = [], lcmParts = [];

    allPrimes.forEach(p => {
      const ea = mapA.get(p) || 0;
      const eb = mapB.get(p) || 0;
      const mn = Math.min(ea, eb);
      const mx = Math.max(ea, eb);
      if (mn > 0) {
        hcf *= Math.pow(p, mn);
        hcfParts.push(mn > 1 ? `${p}${sup(mn)}` : `${p}`);
      }
      lcm *= Math.pow(p, mx);
      lcmParts.push(mx > 1 ? `${p}${sup(mx)}` : `${p}`);
    });

    const steps = [
      {
        title: `Step 1: Prime Factorise First Number (${a})`,
        math: `${a} = ${fa.join(' × ')} = ${fmt(mapA)}`,
        explain: `Keep dividing ${a} by the smallest prime (2, 3, 5, 7...) until you reach 1.`
      },
      {
        title: `Step 2: Prime Factorise Second Number (${b})`,
        math: `${b} = ${fb.join(' × ')} = ${fmt(mapB)}`,
        explain: `Break ${b} into its prime building blocks in the same way.`
      },
      {
        title: 'Step 3: Find HCF (Smallest Power of COMMON Primes)',
        math: hcfParts.length ? `HCF(${a}, ${b}) = ${hcfParts.join(' × ')} = ${hcf}` : `HCF(${a}, ${b}) = 1`,
        explain: hcfParts.length
          ? `Pick ONLY primes that appear in BOTH numbers, using their SMALLEST exponent.`
          : `No common prime factors exist — ${a} and ${b} are coprime, so HCF = 1!`
      },
      {
        title: 'Step 4: Find LCM (Greatest Power of ALL Primes)',
        math: `LCM(${a}, ${b}) = ${lcmParts.join(' × ')} = ${lcm}`,
        explain: `Pick EVERY prime factor involved in either number, using its GREATEST exponent.`
      },
      {
        title: 'Step 5: Verify with the Golden Rule ✓',
        math: `HCF × LCM = ${hcf} × ${lcm} = ${hcf * lcm} = ${a} × ${b}`,
        explain: `Both sides equal ${a * b}! Your HCF and LCM are 100% verified.`
      }
    ];

    return { a, b, hcf, lcm, steps };
  },

  // 4. BODMAS & Sign Rules Reference
  bodmasRules: [
    { letter: 'B', name: 'Brackets', detail: 'Solve inside ( ) first, then { }, then [ ]!', example: '2 × [ 3 + { 4 × (5 − 2) } ] = 2 × [ 3 + { 4 × 3 } ] = 2 × [ 3 + 12 ] = 2 × 15 = 30' },
    { letter: 'O', name: 'Orders (Powers & Roots)', detail: 'Evaluate squares, cubes, and square roots next.', example: '3 + 2³ × √9 = 3 + 8 × 3 = 3 + 24 = 27' },
    { letter: 'D', name: 'Division', detail: 'Divide from left to right (same priority as Multiplication).', example: '24 ÷ 6 × 2 = (24 ÷ 6) × 2 = 4 × 2 = 8' },
    { letter: 'M', name: 'Multiplication', detail: 'Multiply before adding or subtracting.', example: '5 + 4 × 3 = 5 + 12 = 17' },
    { letter: 'A', name: 'Addition', detail: 'Add from left to right (same priority as Subtraction).', example: '12 − 5 + 3 = (12 − 5) + 3 = 7 + 3 = 10' },
    { letter: 'S', name: 'Subtraction', detail: 'Subtract carefully watching negative signs!', example: '10 − (4 − 7) = 10 − (−3) = 10 + 3 = 13' }
  ],

  signRules: [
    { title: 'Multiplying / Dividing Signs', rule: '(+) × (+) = (+)', note: 'Same signs → POSITIVE', ex: '(+4) × (+3) = +12' },
    { title: 'Multiplying / Dividing Signs', rule: '(−) × (−) = (+)', note: 'Same signs → POSITIVE', ex: '(−4) × (−3) = +12' },
    { title: 'Multiplying / Dividing Signs', rule: '(+) × (−) = (−)', note: 'Different signs → NEGATIVE', ex: '(+4) × (−3) = −12' },
    { title: 'Multiplying / Dividing Signs', rule: '(−) × (+) = (−)', note: 'Different signs → NEGATIVE', ex: '(−12) ÷ (+3) = −4' },
    { title: 'Adding Same Signs', rule: '(−a) + (−b) = −(a + b)', note: 'Add numbers, keep the common sign', ex: '(−5) + (−3) = −8' },
    { title: 'Adding Different Signs', rule: '(+a) + (−b) = sign of bigger × |a − b|', note: 'Subtract smaller from bigger, keep bigger sign', ex: '(+5) + (−9) = −4' }
  ],

  // 5. Fractions Guide
  fractionOps: [
    {
      name: 'Addition of Fractions',
      formula: '(a / b) + (c / d) = [ (a × d) + (b × c) ] / (b × d)',
      steps: [
        { title: 'Example', math: '(2 / 3) + (1 / 4)', explain: 'Different denominators (3 and 4). Find LCM of 3 and 4 = 12 (or cross-multiply).' },
        { title: 'Make Common Denominator', math: '[ (2 × 4) + (1 × 3) ] / (3 × 4)', explain: 'Multiply diagonally and add the numerators.' },
        { title: 'Simplify Result', math: '(8 + 3) / 12 = 11 / 12', explain: 'Final answer is 11/12!' }
      ]
    },
    {
      name: 'Subtraction of Fractions',
      formula: '(a / b) − (c / d) = [ (a × d) − (b × c) ] / (b × d)',
      steps: [
        { title: 'Example', math: '(5 / 6) − (1 / 4)', explain: 'LCM of 6 and 4 is 12.' },
        { title: 'Convert to Denominator 12', math: '(10 / 12) − (3 / 12)', explain: 'Multiply 5/6 by 2/2 and 1/4 by 3/3.' },
        { title: 'Subtract Numerators', math: '(10 − 3) / 12 = 7 / 12', explain: 'Keep denominator 12 → answer is 7/12.' }
      ]
    },
    {
      name: 'Multiplication of Fractions',
      formula: '(a / b) × (c / d) = (a × c) / (b × d)',
      steps: [
        { title: 'Example', math: '(3 / 5) × (10 / 9)', explain: 'Multiply top × top and bottom × bottom (or cancel common factors first!).' },
        { title: 'Multiply Straight Across', math: '(3 × 10) / (5 × 9) = 30 / 45', explain: 'Now divide top and bottom by HCF(30, 45) = 15.' },
        { title: 'Lowest Terms', math: '30 / 45 = 2 / 3', explain: 'Super easy!' }
      ]
    },
    {
      name: 'Division of Fractions (Keep-Change-Flip!)',
      formula: '(a / b) ÷ (c / d) = (a / b) × (d / c)',
      steps: [
        { title: 'Example', math: '(3 / 4) ÷ (9 / 8)', explain: 'KEEP the first fraction, CHANGE ÷ to ×, FLIP the second fraction!' },
        { title: 'Keep-Change-Flip', math: '(3 / 4) × (8 / 9) = 24 / 36', explain: 'Multiply top × top and bottom × bottom.' },
        { title: 'Simplify by 12', math: '24 / 36 = 2 / 3', explain: 'Final answer is 2/3!' }
      ]
    }
  ]
};
