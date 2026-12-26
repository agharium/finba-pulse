export const Colors = {
  light: {
    background: '#F7F7F8',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E4E4E7',

    text: '#18181B',
    textSecondary: '#71717A',
    border: '#E4E4E7',

    primary: '#047857',
    onPrimary: '#FFFFFF',

    income: '#15803D',
    expense: '#DC2626',
    pending: '#B45309',
    info: '#2563EB',
  },
  dark: {
    background: '#09090B',
    backgroundElement: '#18181B',
    backgroundSelected: '#27272A',

    text: '#FAFAFA',
    textSecondary: '#A1A1AA',
    border: '#27272A',

    primary: '#34D399',
    onPrimary: '#052E16',

    income: '#4ADE80',
    expense: '#F87171',
    pending: '#FBBF24',
    info: '#60A5FA',
  },
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;
