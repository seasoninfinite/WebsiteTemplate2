import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Template | [Company Name]',
  description: 'Our highest quality and tier website template, tailored to work on any and every screen size and device.',
};

export default function TemplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

