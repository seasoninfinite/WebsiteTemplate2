'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navigationLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
    { name: 'Template', href: '/template' },
  ];

  return (
    <nav className="topbar w-full fixed top-0 left-0 z-40 bg-[#081B2C]/95 backdrop-blur-md border-b border-teal-500/20">
      <div className="flex items-center max-w-7xl mx-auto px-2 md:px-6 py-3 md:py-4 w-full">
        {/* Company Name - Hidden on ALL phones, only visible on iPad (md) and PC */}
        <Link href="/" className="company-name hidden md:block font-bold text-sm lg:text-base xl:text-lg text-teal-400 font-heading flex-shrink-0 mr-4">
          [Company Name]
        </Link>
        {/* Navigation Links - Full width on mobile, normal on tablet/PC */}
        <div className="flex nav-links flex-1 justify-between md:justify-evenly items-center w-full md:w-auto">
          {navigationLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`nav-link relative group text-xs md:text-sm font-semibold ${pathname === link.href ? 'active' : ''}`}
            >
              {link.name}
              <span className="glow-animation" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

