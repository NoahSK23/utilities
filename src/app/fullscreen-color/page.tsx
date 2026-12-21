import FullscreenColor from '@/components/fullscreen-color';
import PageShell from '@/components/page-shell';
import { createSEOMetadata } from '@/lib/create-seo-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = createSEOMetadata({
  title: 'Fullscreen color',
  description: 'Pick a solid color, preview it, and fill your screen with it.',
});

export default function Page() {
  return (
    <PageShell title="Fullscreen color" icon="fullscreen">
      <FullscreenColor />
    </PageShell>
  );
}
