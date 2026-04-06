// untuk warna dan tema darkmode/lightmode

export const COLORS = {
  primary: '#6F4E37',
  secondary: '#C4A484',
  accent: '#E6D5C3',

  background: '#F8F5F2',
  white: '#FFFFFF',
  dark: '#2B1D16',
  gray: '#8C7B75',
  lightGray: '#EDE7E3',

  success: '#4CAF50',
  danger: '#E53935',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 36,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 4,
};

export const LIGHT_THEME = {
  mode: 'light' as const,
  colors: {
    ...COLORS,

    
    card: COLORS.white,
    text: COLORS.dark,
    textSecondary: COLORS.gray,
    border: COLORS.lightGray,
    tabBar: COLORS.white,
    drawerBg: COLORS.white,
    activeBg: '#F3E8DC',
    headerBg: COLORS.primary,
    headerText: COLORS.white,
    iconInactive: '#6B7280',
  },
};

export const DARK_THEME = {
  mode: 'dark' as const,
  colors: {
    ...COLORS,

    // dark mode
    background: '#1C1410',
    white: '#2A1E18',
    dark: '#F8F5F2',
    gray: '#B9A79A',
    lightGray: '#3A2B24',

    
    card: '#2A1E18',
    text: '#F8F5F2',
    textSecondary: '#CBB8AA',
    border: '#3A2B24',
    tabBar: '#241A15',
    drawerBg: '#241A15',
    activeBg: '#3A2A22',
    headerBg: '#4A3426',
    headerText: '#F8F5F2',
    iconInactive: '#B9A79A',
  },
};