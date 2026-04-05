export const COLORS = {
  background: '#0A0A0F',
  backgroundMid: '#0D0D1A',
  backgroundBottom: '#322657',
  scanline: 'rgba(0, 0, 0, 0.18)',
  neonGreen: '#39FF14',
  neonPurple: '#BF00FF',
  neonCyan: '#00FFFF',
  neonYellow: '#FFE900',
  textPrimary: '#EAEAEA',
  textDim: '#666680',
  buttonFace: '#0A1A0A',
  buttonBorder: '#39FF14',
  cardBorder: '#BF00FF',
  glowGreen: 'rgba(57, 255, 20, 0.5)',
  glowPurple: 'rgba(191, 0, 255, 0.5)',
  glowCyan: 'rgba(0, 255, 255, 0.4)',
  // Turtle character accents
  leo: '#3B82F6',
  don: '#A855F7',
  raph: '#EF4444',
  mike: '#F97316',
} as const;

export const FONTS = {
  pixel: 'PressStart2P_400Regular',
} as const;

// Card aspect ratio: Magic cards are 63mm × 88mm
export const CARD_RATIO = 63 / 88;
