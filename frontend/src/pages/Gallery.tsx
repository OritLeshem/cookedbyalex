import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import { GALLERY } from '../data';
import Frame from '../components/Frame';
import Section from '../components/Section';
import PageHeader from './PageHeader';
import { HERBS } from '../components/botanical';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd } from '../seo';

export default function GalleryPage() {
  return (
    <>
      <Seo
        {...PAGE_SEO.gallery}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Gallery', path: '/gallery' },
          ]),
        ]}
      />
      <PageHeader
        marks={HERBS}
        eyebrow="Gallery"
        title="What a week looks like"
        intro="Cooked in your kitchen, portioned into containers, labelled and dated — all of it done before Alex leaves."
      />

      <Section>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {GALLERY.map((item) => (
            <Frame key={item.imageUrl} sx={{ p: 0, overflow: 'hidden' }}>
              <Box
                component="img"
                src={item.imageUrl}
                alt={item.title}
                loading="lazy"
                sx={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  display: 'block',
                  backgroundColor: PALETTE.parchmentDeep,
                }}
              />
              <Box sx={{ px: 2.5, py: 2.5, textAlign: 'center' }}>
                <Typography variant="caption" component="p" sx={{ mb: 0.75 }}>
                  {item.tag}
                </Typography>
                <Typography variant="h5" component="h2">
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                  {item.caption}
                </Typography>
              </Box>
            </Frame>
          ))}
        </Box>
      </Section>
    </>
  );
}
