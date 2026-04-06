export { Colors } from './colors';
export { Typography } from './typography';

// Spacing constants (4px base unit)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32
} as const;

// Border radius
export const BorderRadius = {
  card: 16,
  button: 12,
  small: 8,
  full: 9999
} as const;

// Animation durations
export const AnimationDuration = {
  fast: 150,
  normal: 250,
  slow: 400,
  slower: 600
} as const;
