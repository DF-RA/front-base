/**
 * Tokens de color base del design system.
 *
 * Centralizamos aquí los valores crudos; el tema (`theme.ts`) los consume y los
 * mapea a la paleta de MUI. Ajusta estos tokens para re-marcar la app entera.
 */

export const colors = {
  primary: {
    light: '#5b8def',
    main: '#2563eb',
    dark: '#1d4ed8',
    contrast: '#ffffff',
  },
  secondary: {
    light: '#a78bfa',
    main: '#7c3aed',
    dark: '#5b21b6',
    contrast: '#ffffff',
  },
  neutral: {
    900: '#111827',
    800: '#1f2937',
    700: '#374151',
    500: '#6b7280',
    300: '#d1d5db',
    100: '#f3f4f6',
    50: '#f9fafb',
  },
  success: '#16a34a',
  info: '#0ea5e9',
  warning: '#d97706',
  error: '#dc2626',
} as const;
