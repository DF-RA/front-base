'use client';

import { createTheme } from '@mui/material/styles';
import { colors } from './palette';

/**
 * Tema base de la aplicación. Neutro y listo para re-marcar: cambia los tokens
 * en `palette.ts` o ajusta aquí tipografía, forma y overrides de componentes.
 */
export const appTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      light: colors.primary.light,
      main: colors.primary.main,
      dark: colors.primary.dark,
      contrastText: colors.primary.contrast,
    },
    secondary: {
      light: colors.secondary.light,
      main: colors.secondary.main,
      dark: colors.secondary.dark,
      contrastText: colors.secondary.contrast,
    },
    background: {
      default: colors.neutral[50],
      paper: '#ffffff',
    },
    text: {
      primary: colors.neutral[900],
      secondary: colors.neutral[500],
    },
    success: { main: colors.success },
    info: { main: colors.info },
    warning: { main: colors.warning },
    error: { main: colors.error },
  },

  shape: {
    borderRadius: 8,
  },

  typography: {
    fontFamily: 'var(--font-body, "Roboto", "Helvetica", "Arial", sans-serif)',
    button: { textTransform: 'none', fontWeight: 600 },
  },

  components: {
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
    },
  },
});
