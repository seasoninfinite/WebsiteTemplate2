import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | [Company Name]',
  description: 'Get in touch with [Company Name]. Speak to our team about your business needs.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}


