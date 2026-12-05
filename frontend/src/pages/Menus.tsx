import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { MENUS } from '../data';
import { KIND_LABEL } from '../labels';
import MenuCard from '../components/MenuCard';
import Section from '../components/Section';
import PageHeader from './PageHeader';
import { HERBS } from '../components/botanical';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd } from '../seo';

const FILTERS = ['All', 'Meal prep', 'Private dinner', 'Event', 'Brunch'] as const;

/** What each filter is called on screen. */
const FILTER_LABEL: Record<(typeof FILTERS)[number], string> = {
  All: 'Everything',
  'Meal prep': KIND_LABEL['Meal prep'],
  'Private dinner': 'Private dinners',
  Event: 'Events',
  Brunch: 'Brunch',
};

export default function MenusPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

  const menus = useMemo(
    () => (filter === 'All' ? MENUS : MENUS.filter((m) => m.kind === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        {...PAGE_SEO.menus}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Plans & menus', path: '/menus' },
          ]),
        ]}
      />
      <PageHeader
        marks={HERBS}
        eyebrow="Plans & menus"
        title="Pick your week"
        intro="Three dinners a week or five, cooked in your kitchen and built around how you eat. Weekly plans are priced for you after a conversation rather than sold as packages. Private dinners and events are further down."
      />

      <Section>
        <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap" useFlexGap>
          {FILTERS.map((option) => (
            <Chip
              key={option}
              label={FILTER_LABEL[option]}
              onClick={() => setFilter(option)}
              variant={filter === option ? 'filled' : 'outlined'}
              color={filter === option ? 'primary' : 'default'}
              sx={{ px: 1.5, py: 2.2, cursor: 'pointer' }}
            />
          ))}
        </Stack>

        {filter === 'All' && (
          <Typography
            variant="body2"
            sx={{ textAlign: 'center', color: 'text.secondary', mt: 4, mx: 'auto', maxWidth: 560 }}
          >
            Weekly plans are priced for you rather than per guest — tell Alex how many
            of you there are and what you want covered, and she'll quote it.
          </Typography>
        )}

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {menus.map((menu) => (
            <MenuCard key={menu.slug} menu={menu} />
          ))}
        </Box>

        {menus.length === 0 && (
          <Typography sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
            Nothing under that heading yet — try another.
          </Typography>
        )}
      </Section>
    </>
  );
}
