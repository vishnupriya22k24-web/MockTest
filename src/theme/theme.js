export const theme = {
  colors: {
    background: {
      primary: '#F7F8FF',
      secondary: '#EEF5FF',
      lavender: '#F2ECFF',
      turquoise: '#E5FBF8',
      yellow: '#FFF7D6',
      orange: '#FFF0E4',
    },
    primary: {
      main: '#7C5CFC',
      light: '#A78BFA',
      dark: '#5B3FD6',
      pastel: '#E8E0FF',
    },
    secondary: {
      main: '#46B7E9',
      light: '#A8E3F6',
      dark: '#2387B5',
      pastel: '#DCF4FC',
    },
    accent: {
      yellow: '#FFD166',
      turquoise: '#43D3C6',
      orange: '#FF9F43',
      purple: '#7C5CFC',
      blue: '#46B7E9',
    },
    card: {
      default: '#FFFFFF',
      purple: '#F2ECFF',
      blue: '#EAF6FF',
      yellow: '#FFF7D6',
      turquoise: '#E5FBF8',
      orange: '#FFF0E4',
    },
    text: {
      primary: '#2D2850',
      secondary: '#625F78',
      muted: '#8B879F',
      inverse: '#FFFFFF',
    },
    success: {
      main: '#3DBA78',
      light: '#DCF7E9',
      dark: '#25865A',
    },
    warning: {
      main: '#F5A623',
      light: '#FFF1CF',
      dark: '#B86E00',
    },
    error: {
      main: '#EF6461',
      light: '#FFE3E2',
      dark: '#C43E3B',
    },
    programming: {
      background: '#24243A',
      foreground: '#F8F8FF',
      keyword: '#C79CFF',
      string: '#FFD166',
      number: '#43D3C6',
      comment: '#A9A5C1',
      function: '#72C7F7',
      operator: '#FF9F43',
      lineNumber: '#77738F',
    },
  },

  spacing: {
    none: 0,
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  borderRadius: {
    none: 0,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    pill: 999,
    round: '50%',
  },

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    displaySm: 30,
    displayMd: 36,
    displayLg: 48,
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  shadows: {
    none: 'none',
    sm: '0 2px 8px rgba(45, 40, 80, 0.08)',
    md: '0 6px 18px rgba(45, 40, 80, 0.12)',
    lg: '0 12px 32px rgba(45, 40, 80, 0.16)',
    card: '0 8px 24px rgba(124, 92, 252, 0.12)',
    button: '0 4px 12px rgba(124, 92, 252, 0.22)',
  },

  transitions: {
    fast: '120ms ease',
    normal: '200ms ease',
    slow: '300ms ease',
  },
};

export default theme;
