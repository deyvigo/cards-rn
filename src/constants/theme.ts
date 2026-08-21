/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css'

import { Platform } from 'react-native'

export const Colors = {
  light: {
    text: '#201e1d',
    background: '#f5ead8',
    backgroundElement: '#ebddc5',
    backgroundSelected: '#dcd3c4',
    textSecondary: '#7d766c',
    primary: '#aebf92',
    primaryText: '#1c2214',
    secondary: '#d67f48',
    secondaryText: '#fff2eb',
    border: '#fff7e6',
    divider: '#d9cfc0',
    transparent: 'transparent',
  },
  dark: {
    text: '#f2ebdc',
    background: '#16130f',
    backgroundElement: '#211d17',
    backgroundSelected: '#2b2620',
    textSecondary: '#9c927e',
    primary: '#ccdbb2',
    primaryText: '#272e1b',
    secondary: '#ffc6a5',
    secondaryText: '#402310',
    border: '#fff7e6',
    divider: '#3a3329',
    transparent: 'transparent',
  },
} as const

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark

export const HeadingFont = 'Caprasimo_400Regular'

export const BodyFont = {
  regular: 'Figtree_400Regular',
  medium: 'Figtree_500Medium',
  semiBold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
} as const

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
})

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0
export const MaxContentWidth = 800
