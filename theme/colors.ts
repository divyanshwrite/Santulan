export const Colors = {
  background: '#F5F0E8',
  primary: '#C4622D',
  primaryLight: '#D4774E',
  primaryDark: '#A34D22',
  accent: '#7D9B76',
  accentLight: '#8EAD87',
  accentDark: '#6A7F63',
  text: '#2C2C2C',
  textLight: '#8A8A8A',
  card: '#EDE8DF',
  cardDark: '#E0D9CF',
  subah: '#E8824A',
  subahLight: '#F09764',
  subahDark: '#D66D30',
  raat: '#5C4A3A',
  raatLight: '#705F51',
  raatDark: '#463829',
  white: '#FDFAF5',

  // Semantic colors
  success: '#7D9B76',
  warning: '#E8824A',
  error: '#C4622D',
  info: '#5C8AB9'
} as const;

export type ColorKeys = keyof typeof Colors;
