import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | [Company Name]',
  description: 'Comprehensive business services including consulting, analytics, strategic planning, and operations management.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


