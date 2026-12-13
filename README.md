# Class X Maths Studio (`10th-std`)

An interactive, static web study companion for **Class X (10th Standard) Mathematics** featuring color-coded formulas, board-exam theorem proofs with mark breakdowns, step-by-step solved problems, interactive SVG visualizers, multiplication tables, a notebook-style arithmetic basics lab, and 70 practice MCQs.

**Live App:** [https://10std.pages.dev](https://10std.pages.dev)

---

## Features

- **All 14 Class X Chapters (Part I & Part II)**
  - **Part I (Ch 1–7):** Real Numbers, Polynomials, Pair of Linear Equations, Quadratic Equations, Arithmetic Progressions, Triangles, Coordinate Geometry
  - **Part II (Ch 8–14):** Introduction to Trigonometry, Applications of Trigonometry, Circles, Areas Related to Circles, Surface Areas and Volumes, Statistics, Probability
  - Each chapter includes **Formulas**, **Theorems** (statement, SVG diagram, intuition, step-by-step board proof with mark distribution, and common mistakes), **Steps** (interactive textbook problems with `Next Step →` / `Show All Steps` reveal), **MCQs**, and a collapsible **Visual Lab** with interactive chapter-specific visualizers (factor trees, parabolas, linear intersections, AP bars, BPT triangles, coordinate plane, trig triangles, circle tangents, sectors, solids, statistics bars, and probability).
- **Color-Coded Math Engine & Bracket Hierarchy**
  - Visually distinguishes `+`, `−`, `×`, `÷ /`, renders `=` as an `LHS | RHS` pill, and styles nested brackets (`[`, `{`, `(`) from boldest outermost to lightest innermost depth.
- **Multiplication Tables**
  - **Table Cards** (`1–12` by default, expandable to `1–20`, `1–25`, `1–30`, or any custom single table `1–100`), **Interactive Grid** with cross-highlighting on hover/tap, and **Speed Practice** multiple-choice drills.
- **Basics Drawing Lab**
  - Dynamic SVG notebook drawings and step-by-step breakdowns for **Addition** (carry-overs), **Multiplication** (partial products), **Long Division** (DMSB bracket), **HCF & LCM** (prime ladders + Venn diagram), **BODMAS & Golden Sign Rules**, **Fractions**, and **Squares (`1–20`), Cubes (`1–15`) & Primes (`1–100`)**.
- **MCQ Practice Arena & XP**
  - All **70 board-style MCQs** across the 14 chapters with chapter filtering, shuffle mode, live progress bar, single-line step-by-step explanations, XP/streak tracking, and confetti feedback.
- **Built-in Calculator & 5 Themes**
  - Modal **Simple Calculator** (`+`, `−`, `×`, `÷`, `√`, with desktop keyboard support for `0–9`, `.`, `+`, `-`, `*`, `/`, `Enter`/`=`, `Backspace`, `Escape`).
  - Five `localStorage`-persisted themes under **Tools**: **Light Paper**, **Pitch Black**, **Studio Grey**, **Warm Sepia**, and **Chalkboard**, plus an animated top scroll progress bar and floating scroll-to-top ring button.

---

## Mobile & Phone Compatibility

- **Responsive Phone Layouts (360px–430px+):** Collapses the chapter sidebar into a mobile chapter selector (`<= 960px`), switches top navigation pills to a fixed bottom tab bar (`<= 768px`), stacks multi-column grids cleanly, and adapts table rows and headers for narrow screens (`<= 420px` and `<= 390px`).
- **Safe-Area & Touch Ergonomics:** Uses `viewport-fit=cover` with `env(safe-area-inset-*)` padding across the sticky header, bottom navigation bar, calculator modal, and floating scroll button, paired with `min-height: 44px` touch targets and `touch-action: manipulation`.
- **Virtual-Keyboard & Viewport Stability:**
  - Configured with `interactive-widget=overlays-content` so opening the mobile keyboard does not resize or shift the layout viewport.
  - Locks `--stable-vh` in JS against width changes only, avoiding vertical jumps and restoring scroll position cleanly when inputs blur (`body.kb-open` also hides the bottom nav and scroll-to-top button while typing).
  - Enforces `font-size: 16px` on mobile/coarse-pointer inputs, textareas, and selects to prevent iOS Safari auto-zoom.

---

## Tech Stack & Structure

- **Frontend:** Vanilla HTML5, CSS3 (CSS custom properties, Grid/Flexbox), and modular Vanilla JavaScript (inline SVG generators, no build step or external JS dependencies).
- **Hosting:** Static deployment on [Cloudflare Pages](https://10std.pages.dev).

```text
10th-std/
├── index.html             # App shell, navigation, calculator modal, script mounts
├── styles.css             # 5 themes, math colorizer styles, responsive & mobile CSS
├── app.js                 # Navigation, math colorizer, visualizers, tables, basics & MCQ engine
└── data/
    ├── chapters_part1.js  # Chapters 1–7 (formulas, theorems, solved problems, MCQs)
    ├── chapters_part2.js  # Chapters 8–14 (formulas, theorems, solved problems, MCQs)
    ├── diagrams.js        # SVG diagram renderers for theorems, problems & basics lab
    └── basics.js          # Step generators for arithmetic, HCF/LCM, BODMAS & fractions
```

---

## Run Locally

No build tools or package installation required:

```bash
git clone https://github.com/belikemustafa/10th-std.git
cd 10th-std
```

Open `index.html` directly in a browser, or serve it with any static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.