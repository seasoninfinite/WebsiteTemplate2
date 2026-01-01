import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | [Company Name]',
  description: 'Learn about [Company Name], a trusted provider of professional business solutions and services.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


