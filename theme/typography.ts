export const Typography = {
  // Font family
  fontFamily: {
    // TEMPORARY: Using system fonts until Plus Jakarta Sans is added
    // Change to 'PlusJakartaSans' after adding fonts to assets/fonts/
    primary: 'System' // or 'PlusJakartaSans' when fonts are added
  },

  // Font sizes
  fontSize: {
    // Headings
    heading1: 32,
    heading2: 28,
    heading3: 24,
    heading4: 20,
    heading5: 18,

    // Body
    bodyLarge: 18,
    body: 16,
    bodySmall: 14,

    // Labels/Captions
    label: 14,
    caption: 12,
    tiny: 10
  },

  // Font weights
  fontWeight: {
    bold: '700',
    semiBold: '600',
    medium: '500',
    regular: '400'
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8
  }
} as const;

export type FontWeightKeys = keyof typeof Typography.fontWeight;
export type FontSizeKeys = keyof typeof Typography.fontSize;
