import { createTheme } from '@mui/material/styles';
import { PALETTE } from '../brand';

const SCRIPT = '"Yellowtail", "Snell Roundhand", cursive';
const DISPLAY = '"Cormorant Garamond", "Didot", Georgia, serif';
const BODY = '"EB Garamond", Georgia, "Times New Roman", serif';

export const fonts = { SCRIPT, DISPLAY, BODY };

/**
 * A faint paper grain, so large cream areas read as card stock rather than flat #fff.
 * Inlined as a data URI to keep the page self-contained.
 */
const PAPER_GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")";

export const theme = createTheme({
  cssVariables: true,
  shape: { borderRadius: 0 },
  palette: {
    mode: 'light',
    primary: { main: PALETTE.ink, contrastText: PALETTE.parchment },
    secondary: { main: PALETTE.muted },
    background: { default: PALETTE.parchment, paper: PALETTE.paper },
    text: { primary: PALETTE.ink, secondary: PALETTE.muted },
    divider: PALETTE.rule,
  },
  typography: {
    fontFamily: BODY,
    htmlFontSize: 16,
    h1: {
      fontFamily: DISPLAY,
      fontWeight: 300,
      fontSize: 'clamp(2.6rem, 6vw, 4.4rem)',
      lineHeight: 1.05,
      letterSpacing: '0.005em',
    },
    h2: {
      fontFamily: DISPLAY,
      fontWeight: 300,
      fontSize: 'clamp(2rem, 4vw, 3rem)',
      lineHeight: 1.15,
    },
    h3: {
      fontFamily: DISPLAY,
      fontWeight: 400,
      fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
      lineHeight: 1.2,
    },
    h4: { fontFamily: DISPLAY, fontWeight: 500, fontSize: '1.35rem', lineHeight: 1.3 },
    h5: { fontFamily: DISPLAY, fontWeight: 500, fontSize: '1.15rem' },
    h6: {
      fontFamily: BODY,
      fontWeight: 600,
      fontSize: '0.78rem',
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
    },
    subtitle1: { fontFamily: DISPLAY, fontWeight: 300, fontSize: '1.3rem', lineHeight: 1.6 },
    body1: { fontSize: '1.06rem', lineHeight: 1.75 },
    body2: { fontSize: '0.97rem', lineHeight: 1.7, color: PALETTE.inkSoft },
    caption: {
      fontSize: '0.72rem',
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: PALETTE.muted,
    },
    button: {
      fontFamily: BODY,
      fontSize: '0.8rem',
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      fontWeight: 500,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: PALETTE.parchment,
          backgroundImage: PAPER_GRAIN,
          WebkitFontSmoothing: 'antialiased',
        },
        '::selection': { background: PALETTE.ink, color: PALETTE.parchment },
        // Keyboard users must always be able to see where they are.
        ':focus-visible': {
          outline: `2px solid ${PALETTE.ink}`,
          outlineOffset: '3px',
        },
        // Respect the system setting for people who get motion sick.
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
        // Target for the skip link.
        '#main:focus': { outline: 'none' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { padding: '0.85rem 2rem', minHeight: 48 },
        contained: {
          backgroundColor: PALETTE.ink,
          '&:hover': { backgroundColor: PALETTE.inkSoft },
        },
        outlined: {
          borderColor: PALETTE.ink,
          '&:hover': { borderColor: PALETTE.ink, backgroundColor: 'rgba(21,19,15,0.05)' },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.5)',
          '& fieldset': { borderColor: PALETTE.field },
          '&:hover fieldset': { borderColor: PALETTE.muted },
        },
        input: { fontFamily: BODY },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { fontFamily: BODY } } },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: BODY,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontSize: '0.68rem',
          borderRadius: 0,
          borderColor: PALETTE.rule,
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'none' },
      styleOverrides: { root: { color: 'inherit' } },
    },
    MuiContainer: { defaultProps: { maxWidth: 'lg' } },
  },
});
