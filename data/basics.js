// Interactive Maths Basics Lab — Step-by-Step Generators & Reference Data

window.MATHS_BASICS = {
  // 0. Step-by-step Column Addition Generator (Matches drawAdditionSVG)
  generateAdditionSteps(a, b) {
    a = Math.max(0, Math.min(99999, Math.floor(Number(a) || 478)));
    b = Math.max(0, Math.min(99999, Math.floor(Number(b) || 365)));
    const sum = a + b;
    const len = Math.max(String(a).length, String(b).length);
    const sa = String(a).padStart(len, '0');
    const sb = String(b).padStart(len, '0');
    const placeNames = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten-Thousands'];
    const steps = [];

    steps.push({
      title: 'Line Up Digits by Place Value (Right to Left)',
      math: `${a} + ${b} = ?`,
      explain: `Always align the Ones under Ones, Tens under Tens, and Hundreds under Hundreds. Always start adding from the RIGHTMOST column (Ones) and move left.`
    });

    let carry = 0;
    for (let idx = 0; idx < len; idx++) {
      const pos = len - 1 - idx;
      const da = Number(sa[pos]);
      const db = Number(sb[pos]);
      const colSum = da + db + carry;
      const writeDigit = colSum % 10;
      const nextCarry = Math.floor(colSum / 10);
      const pName = placeNames[idx] || `10^${idx}`;

      const eqStr = carry > 0
        ? `${da} + ${db} + ${carry} (carry) = ${colSum}`
        : `${da} + ${db} = ${colSum}`;

      let explain = '';
      if (nextCarry > 0) {
        explain = `In the ${pName} column, ${carry > 0 ? `${da} + ${db} plus the carried ${carry}` : `${da} + ${db}`} equals ${colSum}. Since ${colSum} is 10 or more, write down ${writeDigit} in the answer row and carry +${nextCarry} into the green circle above the ${placeNames[idx + 1] || 'next'} column!`;
      } else {
        explain = `In the ${pName} column, ${carry > 0 ? `${da} + ${db} plus the carried ${carry}` : `${da} + ${db}`} equals ${colSum}. Write ${writeDigit} directly in the answer row (no carry needed).`;
      }

      steps.push({
        title: `Add the ${pName} Column`,
        math: nextCarry > 0 ? `${eqStr}   |   Write ${writeDigit}, Carry +${nextCarry}` : `${eqStr}   |   Write ${writeDigit}`,
        explain
      });
      carry = nextCarry;
    }

    if (carry > 0) {
      steps.push({
        title: `Bring Down the Final Carry (+${carry})`,
        math: `Final leftmost digit = ${carry}`,
        explain: `There are no more columns left, so write the leftover carry ${carry} straight down at the front of the answer.`
      });
    }

    steps.push({
      title: 'Final Verified Sum',
      math: `${a} + ${b} = ${sum}`,
      explain: `Read the blue answer row from left to right: ${a} + ${b} = ${sum}. Quick reverse check: ${sum} − ${b} = ${a}.`
    });

    return { a, b, sum, steps };
  },

  // 1. Step-by-step Column Multiplication Generator (Matches drawMultiplicationSVG)
  generateMultiplicationSteps(a, b) {
    a = Math.max(1, Math.min(9999, Math.floor(Number(a) || 24)));
    b = Math.max(1, Math.min(999, Math.floor(Number(b) || 13)));
    const bDigits = String(b).split('').reverse().map(Number);
    const steps = [];

    steps.push({
      title: 'Split the Bottom Number by Place Value',
      math: `${a} × ${b}`,
      explain: `Instead of multiplying by ${b} all at once, break ${b} into its digits from right to left (Ones, Tens, Hundreds). Multiply ${a} by each piece separately, then add the rows together!`
    });

    const partials = [];
    const placeNames = ['Ones', 'Tens', 'Hundreds'];
    bDigits.forEach((digit, idx) => {
      const placeVal = Math.pow(10, idx);
      const raw = a * digit;
      const shifted = raw * placeVal;
      partials.push(shifted);
      steps.push({
        title: `Multiply ${a} by the ${placeNames[idx] || ('10^' + idx)} Digit (${digit})`,
        math: idx === 0
          ? `${a} × ${digit} = ${raw}`
          : `${a} × (${digit} × ${placeVal}) = ${raw} × ${placeVal} = ${shifted}`,
        explain: idx === 0
          ? `Multiply ${a} × ${digit} = ${raw}. Write ${raw} on the first row under the line (look at the green row in the drawing above).`
          : `First multiply ${a} × ${digit} = ${raw}. Because ${digit} sits in the ${placeNames[idx].toLowerCase()} place (meaning ${digit * placeVal}), place ${idx} placeholder zero${idx > 1 ? 's' : ''} on the right to get ${shifted}.`
      });
    });

    const total = a * b;
    if (partials.length > 1) {
      steps.push({
        title: 'Add All Partial Product Rows',
        math: `${partials.join(' + ')} = ${total}`,
        explain: `Add the colored partial rows vertically from right to left, carrying over just like column addition, to get ${total}.`
      });
    }

    steps.push({
      title: 'Final Product & Quick Check',
      math: `${a} × ${b} = ${total}`,
      explain: `Final answer is ${total}. Quick check: ${total} ÷ ${b} = ${a}.`
    });

    return { a, b, total, partials, steps };
  },

  // 2. Step-by-step Long Division Generator (Matches drawDivisionSVG)
  generateDivisionSteps(dividend, divisor) {
    dividend = Math.max(1, Math.min(99999, Math.floor(Number(dividend) || 156)));
    divisor = Math.max(1, Math.min(999, Math.floor(Number(divisor) || 12)));
    const digits = String(dividend).split('').map(Number);
    const steps = [];

    steps.push({
      title: 'Set Up the Bracket & Remember D-M-S-B',
      math: `${dividend} ÷ ${divisor} = ?`,
      explain: `Put Dividend (${dividend}) INSIDE the bracket and Divisor (${divisor}) OUTSIDE on the left. Repeat 4 tiny moves from left to right: Divide → Multiply → Subtract → Bring Down.`
    });

    let current = 0;
    let started = false;

    for (let i = 0; i < digits.length; i++) {
      current = current * 10 + digits[i];
      if (current < divisor && !started && i < digits.length - 1) {
        steps.push({
          title: `Check Leading Digit (${current} is Smaller than ${divisor})`,
          math: `${current} < ${divisor}   |   Combine with next digit → ${current * 10 + digits[i + 1]}`,
          explain: `${divisor} cannot fit into ${current} even once, so combine ${current} with the next digit (${digits[i + 1]}) to work with ${current * 10 + digits[i + 1]}.`
        });
        continue;
      }
      started = true;
      const q = Math.floor(current / divisor);
      const prod = q * divisor;
      const rem = current - prod;

      steps.push({
        title: `Divide ${current} by ${divisor} (D → M → S${i < digits.length - 1 ? ' → B' : ''})`,
        math: `${divisor} × ${q} = ${prod}   |   ${current} − ${prod} = ${rem}`,
        explain: `1) Divide: ${divisor} fits into ${current} exactly ${q} time(s) — write ${q} on top (green quotient). 2) Multiply: ${divisor} × ${q} = ${prod}. 3) Subtract: ${current} − ${prod} = ${rem}.${i < digits.length - 1 ? ` 4) Bring Down the next digit ${digits[i + 1]} (shown in blue) to make ${rem * 10 + digits[i + 1]}.` : ` No more digits left, so ${rem} is the Remainder!`}`
      });
      current = rem;
    }

    const quotient = Math.floor(dividend / divisor);
    const remainder = dividend % divisor;

    steps.push({
      title: 'Verify Using Euclid Division Check',
      math: `${dividend} = (${divisor} × ${quotient}) + ${remainder}`,
      explain: `Quotient = ${quotient}, Remainder = ${remainder}. Always verify: (Divisor × Quotient) + Remainder = (${divisor} × ${quotient}) + ${remainder} = ${dividend}!`
    });

    return { dividend, divisor, quotient, remainder, steps };
  },

  // 3. Step-by-step HCF & LCM Generator (Matches drawHcfLcmSVG)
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
        title: `Draw Prime Division Ladder for ${a}`,
        math: `${a} = ${fa.join(' × ')}   |   ${a} = ${fmt(mapA)}`,
        explain: `Look at the left ladder drawing: keep dividing ${a} by the smallest prime (2, 3, 5, 7...) until you reach 1. Collect all green primes on the left side.`
      },
      {
        title: `Draw Prime Division Ladder for ${b}`,
        math: `${b} = ${fb.join(' × ')}   |   ${b} = ${fmt(mapB)}`,
        explain: `Repeat the exact same ladder for ${b} (middle drawing) to break it into its prime building blocks.`
      },
      {
        title: 'HCF = Multiply ONLY the Overlapping Middle of the Venn Diagram',
        math: hcfParts.length ? `HCF(${a}, ${b}) = ${hcfParts.join(' × ')} = ${hcf}` : `HCF(${a}, ${b}) = 1`,
        explain: hcfParts.length
          ? `Pick ONLY prime factors shared by BOTH ${a} and ${b}, using the SMALLEST power of each. That gives the biggest number that divides both evenly.`
          : `The two circles have no shared prime factors in the middle — ${a} and ${b} are coprime, so HCF = 1!`
      },
      {
        title: 'LCM = Multiply EVERY Prime Inside the Venn Diagram',
        math: `LCM(${a}, ${b}) = ${lcmParts.join(' × ')} = ${lcm}`,
        explain: `Multiply all primes across both circles (left + middle + right) — equivalently, take the GREATEST power of every prime involved.`
      },
      {
        title: 'Board-Exam Verification Rule (HCF × LCM = a × b)',
        math: `HCF × LCM = ${hcf} × ${lcm} = ${hcf * lcm}   |   ${a} × ${b} = ${a * b}`,
        explain: `LHS and RHS both equal ${a * b}! Always write this 1-line check in your Class X exam to guarantee full marks.`
      }
    ];

    return { a, b, hcf, lcm, steps };
  },

  // 4. BODMAS & Sign Rules Reference (Notice outer bold -> inner light brackets!)
  bodmasRules: [
    {
      letter: 'B',
      name: 'Brackets (Innermost Light → Outermost Bold)',
      detail: 'Always simplify inside the innermost light ( ) first, then medium { }, and finally the outermost bold [ ]!',
      example: '2 × [ 3 + { 4 × (5 − 2) } ] = 2 × [ 3 + { 4 × 3 } ]   |   = 2 × [ 3 + 12 ] = 2 × 15 = 30'
    },
    {
      letter: 'O',
      name: 'Orders (Powers & Square Roots)',
      detail: 'After brackets, evaluate squares, cubes, and roots before multiplying or adding.',
      example: '3 + 2³ × √9 = 3 + 8 × 3   |   = 3 + 24 = 27'
    },
    {
      letter: 'D',
      name: 'Division (Left to Right)',
      detail: 'Division and Multiplication share equal priority — work strictly from left to right.',
      example: '24 ÷ 6 × 2 = (24 ÷ 6) × 2   |   = 4 × 2 = 8'
    },
    {
      letter: 'M',
      name: 'Multiplication (Before + and −)',
      detail: 'Always multiply before adding or subtracting unless brackets say otherwise.',
      example: '5 + 4 × 3 = 5 + 12 = 17'
    },
    {
      letter: 'A',
      name: 'Addition (Left to Right)',
      detail: 'Addition and Subtraction share equal priority — solve from left to right.',
      example: '12 − 5 + 3 = (12 − 5) + 3   |   = 7 + 3 = 10'
    },
    {
      letter: 'S',
      name: 'Subtraction (Watch Double Negatives!)',
      detail: 'Subtracting a negative turns into addition: −(−3) becomes +3.',
      example: '10 − (4 − 7) = 10 − (−3)   |   = 10 + 3 = 13'
    }
  ],

  signRules: [
    { title: 'Multiply / Divide Same (+)', rule: '(+) × (+) = (+)', note: 'Same signs always give POSITIVE', ex: '(+4) × (+3) = +12' },
    { title: 'Multiply / Divide Same (−)', rule: '(−) × (−) = (+)', note: 'Two minus signs cancel to POSITIVE', ex: '(−4) × (−3) = +12' },
    { title: 'Multiply / Divide Mixed', rule: '(+) × (−) = (−)', note: 'Different signs always give NEGATIVE', ex: '(+4) × (−3) = −12' },
    { title: 'Divide Mixed Signs', rule: '(−) ÷ (+) = (−)', note: 'Different signs always give NEGATIVE', ex: '(−12) ÷ (+3) = −4' },
    { title: 'Add Same Signs', rule: '(−a) + (−b) = −(a + b)', note: 'Add the sizes and keep their common sign', ex: '(−5) + (−3) = −8' },
    { title: 'Add Opposite Signs', rule: '(+a) + (−b) = bigger sign × |a − b|', note: 'Subtract smaller from bigger, keep bigger sign', ex: '(+5) + (−9) = −4' }
  ],

  // 5. Fractions Guide
  fractionOps: [
    {
      name: 'Addition of Fractions',
      formula: '(a / b) + (c / d) = [ (a × d) + (b × c) ] / (b × d)',
      steps: [
        { title: 'Check Denominators', math: '(2 / 3) + (1 / 4)', explain: 'Denominators 3 and 4 are different — you can NEVER add 2+1 over 3+4! Find common denominator 3 × 4 = 12.' },
        { title: 'Cross-Multiply Numerators', math: '[ (2 × 4) + (1 × 3) ] / (3 × 4)', explain: 'Multiply diagonally inside the inner ( ) brackets first, then add inside the outer [ ] brackets.' },
        { title: 'Simplify Final Fraction', math: '(8 + 3) / 12 = 11 / 12', explain: '11 and 12 share no common factor other than 1, so 11/12 is the final answer!' }
      ]
    },
    {
      name: 'Subtraction of Fractions',
      formula: '(a / b) − (c / d) = [ (a × d) − (b × c) ] / (b × d)',
      steps: [
        { title: 'Find LCM of Denominators', math: '(5 / 6) − (1 / 4)', explain: 'LCM of 6 and 4 is 12, so convert both fractions to denominator 12.' },
        { title: 'Convert Both Fractions', math: '(10 / 12) − (3 / 12)', explain: 'Multiply 5/6 top & bottom by 2 (→ 10/12) and 1/4 top & bottom by 3 (→ 3/12).' },
        { title: 'Subtract Numerators Only', math: '(10 − 3) / 12 = 7 / 12', explain: 'Keep the common denominator 12 untouched → final answer is 7/12.' }
      ]
    },
    {
      name: 'Multiplication of Fractions',
      formula: '(a / b) × (c / d) = (a × c) / (b × d)',
      steps: [
        { title: 'No Common Denominator Needed!', math: '(3 / 5) × (10 / 9)', explain: 'For multiplication, simply multiply Top × Top and Bottom × Bottom.' },
        { title: 'Multiply Straight Across', math: '(3 × 10) / (5 × 9) = 30 / 45', explain: 'Now divide top and bottom by their HCF(30, 45) = 15.' },
        { title: 'Reduce to Lowest Terms', math: '30 / 45 = 2 / 3', explain: 'Tip: You can also cancel 3 with 9 and 5 with 10 BEFORE multiplying!' }
      ]
    },
    {
      name: 'Division of Fractions (Keep · Change · Flip)',
      formula: '(a / b) ÷ (c / d) = (a / b) × (d / c)',
      steps: [
        { title: 'Spot the Division Sign', math: '(3 / 4) ÷ (9 / 8)', explain: 'Never divide fractions directly — use Keep-Change-Flip!' },
        { title: 'Keep First · Change ÷ to × · Flip Second', math: '(3 / 4) × (8 / 9) = 24 / 36', explain: 'Keep 3/4, change ÷ into ×, flip 9/8 upside down into 8/9, then multiply straight across.' },
        { title: 'Divide Top & Bottom by 12', math: '24 / 36 = 2 / 3', explain: 'Final reduced answer is 2/3!' }
      ]
    }
  ]
};
