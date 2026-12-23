export const PRODUCT = {
  name: 'Nocte Eau de Parfum',
  size: '100 ml',
};

// Each variant drives the 3D materials (glass, liquid, cap, label) and the price.
export const VARIANTS = [
  {
    id: 'obsidian',
    name: 'Obsidian',
    price: 185,
    swatch: '#2a211b',
    glass: '#1a1512',
    liquid: '#7a4a24',
    cap: '#c9a86a',
    label: '#14110f',
    accent: '#c9a86a',
  },
  {
    id: 'ivory',
    name: 'Ivory',
    price: 195,
    swatch: '#efe6d6',
    glass: '#e9e0cf',
    liquid: '#e8c98f',
    cap: '#d8d4cc',
    label: '#f3eee4',
    accent: '#3b3026',
  },
  {
    id: 'rose',
    name: 'Rose Noir',
    price: 215,
    swatch: '#7a2c3c',
    glass: '#3a1b24',
    liquid: '#c2566b',
    cap: '#b8956a',
    label: '#2a1418',
    accent: '#e7b7a4',
  },
];

export const SPECS = [
  { label: 'Volume', value: '100 ml' },
  { label: 'Concentration', value: 'Eau de Parfum' },
  { label: 'Top notes', value: 'Bergamot, pink pepper' },
  { label: 'Heart notes', value: 'Rose, iris' },
  { label: 'Base notes', value: 'Oud, vanilla' },
  { label: 'Longevity', value: '8 to 10 hours' },
];

// Scroll sections. The first panel is the hero; the last is the CTA.
export const STEPS = [
  {
    id: 'hero',
    eyebrow: 'Eau de Parfum · Limited edition',
    title: 'Scent, sculpted in light.',
    body: 'A weighted glass flacon, shaped to catch the light as it turns.',
  },
  {
    id: 'silhouette',
    eyebrow: '01 · Silhouette',
    title: 'One continuous curve, turned by hand.',
    body: 'Each flacon is finished in a single pass, so the glass reads as one form from every angle.',
    notes: 'Hand-finished · 100 ml',
  },
  {
    id: 'internal',
    eyebrow: '02 · Internal view',
    title: 'Every part, locked in place.',
    body: 'The cap, collar and label separate on scroll to show how each piece seats against the glass and the liquid below.',
    notes: 'Cap · Collar · Label · Liquid',
  },
  {
    id: 'final',
    eyebrow: '03 · Make it yours',
    title: 'Choose your finish.',
    body: 'Three finishes, one formula. Pick one and watch the bottle change in real time.',
  },
];

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export const getVariant = (id) => VARIANTS.find((v) => v.id === id) ?? VARIANTS[0];
