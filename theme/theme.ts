'use client';

import { createTheme } from '@mui/material/styles';

// Restrained palette: one deep-indigo accent, everything else neutral slate.
// `secondary` and `info` are deliberately neutral so legacy page code that
// reaches for them renders quietly instead of adding extra hues.
const light = {
  accent: '#2E3A87',
  accentLight: '#4A57A6',
  accentDark: '#1F2866',
  neutral: '#4B5367',
  neutralLight: '#6B7385',
  neutralDark: '#343A4A',
};

const dark = {
  accent: '#A9B4F2',
  accentLight: '#C5CCF6',
  accentDark: '#8593E6',
  neutral: '#A1A7B6',
  neutralLight: '#C0C5D0',
  neutralDark: '#808798',
};

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: light.accent,
          light: light.accentLight,
          dark: light.accentDark,
          contrastText: '#FFFFFF',
        },
        secondary: {
          main: light.neutral,
          light: light.neutralLight,
          dark: light.neutralDark,
          contrastText: '#FFFFFF',
        },
        info: {
          main: light.neutral,
          light: light.neutralLight,
          dark: light.neutralDark,
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#F6F7F9',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#161A2E',
          secondary: '#4B5367',
        },
        divider: '#E1E4EA',
      },
    },
    dark: {
      palette: {
        primary: {
          main: dark.accent,
          light: dark.accentLight,
          dark: dark.accentDark,
          contrastText: '#121630',
        },
        secondary: {
          main: dark.neutral,
          light: dark.neutralLight,
          dark: dark.neutralDark,
          contrastText: '#10131C',
        },
        info: {
          main: dark.neutral,
          light: dark.neutralLight,
          dark: dark.neutralDark,
          contrastText: '#10131C',
        },
        background: {
          default: '#10131C',
          paper: '#161A25',
        },
        text: {
          primary: '#E7E9EE',
          secondary: '#A1A7B6',
        },
        divider: '#262B38',
      },
    },
  },

  typography: {
    fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif',
    h1: {
      fontSize: 'clamp(2.5rem, 1.75rem + 3.5vw, 4rem)',
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.05,
    },
    h2: {
      fontSize: 'clamp(2rem, 1.5rem + 2vw, 3rem)',
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.1,
    },
    h3: {
      fontSize: 'clamp(1.625rem, 1.375rem + 1vw, 2.25rem)',
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h4: {
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 600,
      letterSpacing: '-0.015em',
    },
    h5: {
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: 'var(--font-geist), Geist, var(--font-inter), sans-serif',
      fontWeight: 600,
    },
    body1: {
      lineHeight: 1.7,
    },
    body2: {
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: '100vh',
        },
        'h1, h2, h3, h4, h5, h6': {
          overflowWrap: 'break-word',
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          transition:
            'transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
        },
      },
    },
  },
});

export default theme;