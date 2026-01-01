import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Solutions | [Company Name]',
  description: 'Tailored business solutions for every industry. Enhance performance, drive growth, and achieve lasting success.',
};

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


