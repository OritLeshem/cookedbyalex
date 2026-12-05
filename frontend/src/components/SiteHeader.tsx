import { useState } from 'react';
import { Link as RouterLink, NavLink, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { BRAND, PALETTE } from '../brand';
import { fonts } from '../theme';

const NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Menus', to: '/menus' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 24 });
  const compact = scrolled || pathname !== '/';

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: compact ? 'rgba(247,243,234,0.94)' : 'transparent',
          backdropFilter: compact ? 'saturate(180%) blur(8px)' : 'none',
          borderBottom: compact ? `1px solid ${PALETTE.ruleSoft}` : '1px solid transparent',
          color: 'text.primary',
          transition: 'background-color .3s ease, border-color .3s ease',
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 82 }, gap: 2 }}>
            <Box component={RouterLink} to="/" sx={{ textDecoration: 'none', flexShrink: 0 }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: fonts.SCRIPT,
                  fontSize: { xs: '1.6rem', md: '1.95rem' },
                  color: 'text.primary',
                  lineHeight: 1,
                }}
              >
                {BRAND.name}
              </Typography>
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {NAV.map((item) => (
                <Box
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  sx={{
                    textDecoration: 'none',
                    color: 'text.primary',
                    fontFamily: fonts.BODY,
                    fontSize: '0.82rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    pb: 0.5,
                    borderBottom: '1px solid transparent',
                    transition: 'border-color .2s ease, opacity .2s ease',
                    opacity: 0.85,
                    '&:hover': { opacity: 1, borderBottomColor: PALETTE.rule },
                    '&.active': { opacity: 1, borderBottomColor: 'text.primary' },
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>

            <Button
              component={RouterLink}
              to="/contact"
              variant="outlined"
              sx={{ display: { xs: 'none', md: 'inline-flex' }, ml: 4, py: 1, px: 2.5, minHeight: 42 }}
            >
              Talk to Alex
            </Button>

            <IconButton
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              sx={{ display: { md: 'none' }, color: 'text.primary' }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 280, backgroundColor: PALETTE.parchment, p: 3 } }}
      >
        <Stack direction="row" justifyContent="flex-end">
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </IconButton>
        </Stack>
        <Stack spacing={3} sx={{ mt: 3 }}>
          {[...NAV, { label: 'Contact', to: '/contact' }].map((item) => (
            <Box
              key={item.to}
              component={NavLink}
              to={item.to}
              onClick={() => setOpen(false)}
              sx={{
                textDecoration: 'none',
                color: 'text.primary',
                fontFamily: fonts.DISPLAY,
                fontSize: '1.5rem',
                '&.active': { fontStyle: 'italic' },
              }}
            >
              {item.label}
            </Box>
          ))}
        </Stack>
      </Drawer>
    </>
  );
}
