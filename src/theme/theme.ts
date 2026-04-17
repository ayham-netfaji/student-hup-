export const Theme = {
  colors: {
    background: '#0B0E11',
    backgroundGradient: ['#0B0E11', '#15191C'],
    primary: '#00E5FF',
    secondary: '#BB86FC',
    text: '#E2E8F0',
    textMuted: '#94A3B8',
    glass: 'rgba(255, 255, 255, 0.05)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    error: '#FF5252',
    success: '#4CAF50',
    card: '#1E293B',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    full: 9999,
  },
};

export type ThemeType = typeof Theme;
