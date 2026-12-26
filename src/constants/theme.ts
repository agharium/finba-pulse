/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';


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

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
