import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import { ACCESSIBILITY, LEGAL_FACTS, PRIVACY, TERMS, type LegalSection } from '../legal';
import PageHeader from './PageHeader';
import Seo from '../components/Seo';
import { PAGE_SEO } from '../seo';

interface Group {
  id: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

const GROUPS: Group[] = [
  { id: 'privacy', title: 'Privacy', intro: PRIVACY.intro, sections: PRIVACY.sections },
  { id: 'terms', title: 'Terms of use', intro: TERMS.intro, sections: TERMS.sections },
  {
    id: 'accessibility',
    title: 'Accessibility',
    intro: ACCESSIBILITY.intro,
    sections: ACCESSIBILITY.sections,
  },
];

function Section({ section }: { section: LegalSection }) {
  return (
    <Box component="section">
      <Typography variant="h5" component="h3" sx={{ mb: 1.5 }}>
        {section.heading}
      </Typography>
      <Stack spacing={2}>
        {section.paragraphs.map((text) => (
          <Typography key={text.slice(0, 32)}>{text}</Typography>
        ))}
      </Stack>
      {section.bullets && (
        <Box component="ul" sx={{ pl: 3, mt: 2, mb: 0 }}>
          {section.bullets.map((item) => (
            <Typography component="li" key={item} sx={{ mb: 1 }}>
              {item}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}

/**
 * One page for all three. A business this size does not need three separate
 * legal pages, and three links in the footer looked like more paperwork than
 * the site actually has.
 */
export default function LegalPage() {
  return (
    <>
      <Seo {...PAGE_SEO.legal} />
      <PageHeader
        eyebrow="Legal"
        title="Privacy & terms"
        intro="This website collects nothing about you. Here is that in full, along with the terms of use and what has been done to make the site usable for everyone."
      />

      <Container maxWidth="md" sx={{ py: { xs: 6, md: 9 } }}>
        {/* A short table of contents, since three topics now share a page. */}
        <Stack
          direction="row"
          spacing={3}
          flexWrap="wrap"
          useFlexGap
          sx={{ mb: { xs: 5, md: 7 }, pb: 3, borderBottom: `1px solid ${PALETTE.ruleSoft}` }}
        >
          {GROUPS.map((group) => (
            <Typography
              key={group.id}
              component="a"
              href={`#${group.id}`}
              variant="caption"
              sx={{
                textDecoration: 'none',
                borderBottom: `1px solid ${PALETTE.rule}`,
                pb: 0.5,
                '&:hover': { color: 'text.primary', borderBottomColor: 'text.primary' },
              }}
            >
              {group.title}
            </Typography>
          ))}
        </Stack>

        <Stack spacing={{ xs: 7, md: 9 }}>
          {GROUPS.map((group) => (
            <Box key={group.id} id={group.id} sx={{ scrollMarginTop: 100 }}>
              <Typography variant="h2" component="h2" sx={{ mb: 2.5 }}>
                {group.title}
              </Typography>
              <Typography sx={{ mb: 4, color: 'text.secondary' }}>{group.intro}</Typography>
              <Stack spacing={{ xs: 4, md: 5 }}>
                {group.sections.map((section) => (
                  <Section key={section.heading} section={section} />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>

        <Typography
          variant="body2"
          sx={{ mt: 7, pt: 3, borderTop: `1px solid ${PALETTE.ruleSoft}`, color: 'text.secondary' }}
        >
          Effective {LEGAL_FACTS.effectiveDate}.
        </Typography>
      </Container>
    </>
  );
}
