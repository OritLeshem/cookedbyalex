import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import type { Menu } from '../data';
import { KIND_LABEL } from '../labels';
import Frame from './Frame';

export default function MenuCard({ menu, compact = false }: { menu: Menu; compact?: boolean }) {
  const courses = compact ? menu.courses.slice(0, 3) : menu.courses;

  return (
    <Frame
      component={RouterLink}
      to={`/menus/${menu.slug}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        /* No padding: the photograph runs to the card's edges. The text below
         * carries its own, so only the image touches the sides. */
        p: 0,
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        /*
         * Hover brightens the card and sets it off the page, rather than
         * lifting it — moving a card under the cursor nudges whatever the
         * reader was about to click. White is used deliberately: every
         * parchment tone is also a section background somewhere, so tinting
         * towards one would make a hovered card sink into the page instead of
         * standing out from it.
         */
        transition: 'background-color .2s ease, box-shadow .2s ease',
        '&:hover': {
          backgroundColor: '#FFFFFF',
          boxShadow: '0 2px 18px -8px rgba(21, 19, 15, 0.28)',
        },
      }}
    >
      {menu.imageUrl && (
        <Box
          component="img"
          src={menu.imageUrl}
          alt={menu.imageAlt}
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            aspectRatio: '3 / 2',
            objectFit: 'cover',
            backgroundColor: PALETTE.parchmentDeep,
            mb: 3,
          }}
        />
      )}

      <Box sx={{ px: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip label={KIND_LABEL[menu.kind]} size="small" variant="outlined" />
        <Chip label={menu.season} size="small" variant="outlined" sx={{ opacity: 0.7 }} />
      </Stack>

      <Typography variant="h3" component="h3" sx={{ mb: 1.5 }}>
        {menu.title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        {menu.blurb}
      </Typography>

      <Box sx={{ borderTop: `1px solid ${PALETTE.ruleSoft}`, pt: 2.5, flexGrow: 1 }}>
        <Stack spacing={1.75}>
          {courses.map((course) => (
            <Box key={`${course.course}-${course.name}`}>
              <Typography
                component="span"
                sx={{
                  display: 'block',
                  fontSize: '0.64rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'text.secondary',
                  mb: 0.3,
                }}
              >
                {course.course}
              </Typography>
              <Typography sx={{ fontStyle: 'italic', lineHeight: 1.4 }}>{course.name}</Typography>
            </Box>
          ))}
          {compact && menu.courses.length > courses.length && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              + {menu.courses.length - courses.length} more
            </Typography>
          )}
        </Stack>
      </Box>

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="baseline"
        sx={{ mt: 3.5, pt: 2.5, borderTop: `1px solid ${PALETTE.ruleSoft}` }}
      >
        <Typography sx={{ fontSize: '1.05rem' }}>
          {menu.priceFrom ? (
            <>
              from <strong style={{ fontWeight: 600 }}>${menu.priceFrom}</strong> {menu.priceUnit}
            </>
          ) : (
            'Priced for you'
          )}
        </Typography>
        <Typography variant="caption">
          {menu.minGuests > 1 ? `Min ${menu.minGuests}` : 'View'}
        </Typography>
      </Stack>
      </Box>
    </Frame>
  );
}
