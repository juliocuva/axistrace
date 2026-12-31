import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AxisTrace Field Terminal | EUDR Digital Walk & GeoJSON RFC 7946',
  description:
    'Capture EUDR-compliant lot polygons offline in the field, run Global Forest Watch post-2020 deforestation checks, and export verified RFC 7946 GeoJSON & PDF dossiers for exporters and EU importers.',
  alternates: {
    canonical: '/terminal',
  },
  openGraph: {
    title: 'AxisTrace Field Terminal | EUDR GeoJSON & Satellite Check',
    description:
      'On-site smartphone polygon capture, Global Forest Watch post-2020 screening, and SHA-256 UID dossiers ready for TRACES NT.',
    url: 'https://axistrace.app/terminal',
  },
};

export default function TerminalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
