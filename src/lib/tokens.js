// Design tokens — single source of truth
// All values derived from concept.json
// CJ-Sports: Carbon-fiber chassis — engineered for speed

export const palette = {
  dominant: '#050505',       // void black — the darkness before the stadium lights fire
  accent: '#E8E8E8',         // titanium white — stadium floodlight glare
  neutral: '#1A1A1A',        // carbon weave — the structural dark gray
  surface: '#0D0D0D',        // matte rubber — card and section backgrounds
  highlight: '#FFFFFF',      // pure light — used surgically for maximum impact
  textPrimary: '#F0F0F0',
  textSecondary: '#666666',
}

export const type = {
  heading: '"Space Grotesk", sans-serif',
  body: '"Inter", sans-serif',
  mono: '"JetBrains Mono", monospace',
  display: '"Space Grotesk", sans-serif',
  sizes: {
    hero: 'clamp(3rem, 8vw, 9rem)',
    h1: 'clamp(2rem, 5vw, 5rem)',
    h2: 'clamp(1.5rem, 3vw, 3rem)',
    h3: 'clamp(1.25rem, 2vw, 1.75rem)',
    body: 'clamp(0.875rem, 1.5vw, 1.125rem)',
    label: '0.75rem',
    price: 'clamp(1rem, 1.8vw, 1.5rem)',
  },
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    bold: 700,
  },
}

export const motion = {
  // Conceptually named easings — never use raw strings in components
  // Derived from concept: "explosive first stride off the starting block"
  enter: 'power3.out',
  exit: 'power2.in',
  smooth: 'power3.inOut',
  sharp: 'expo.out',
  slow: 'power1.inOut',
  explosive: 'back.out(1.4)',    // The explosive first stride — overshoot with snap-back
  snap: 'elastic.out(1, 0.5)',   // Starting pistol snap — elastic recoil energy
  duration: {
    fast: 0.4,
    standard: 0.7,
    slow: 1.2,
    atmospheric: 2.0,
    strobe: 0.1,   // Brand transition flash — camera strobe timing
  },
  stagger: {
    fast: 0.05,
    standard: 0.1,
    slow: 0.2,
    word: 0.08,     // Word-by-word manifesto reveal
  },
}

export const layout = {
  maxWidth: '1440px',
  gutter: 'clamp(1rem, 3vw, 2rem)',
  sectionPadding: 'clamp(4rem, 10vh, 8rem)',
}

export const cursor = {
  dotSize: 6,
  ringSize: 32,
  ringExpandedSize: 64,
  shopLabelSize: 80,
}
