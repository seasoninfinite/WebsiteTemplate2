# Website Template

A modern, visually stunning, and fully animated website template built with Next.js. Perfect for any business looking for a professional, responsive website with smooth animations and a premium design.

## 🌟 Features

### Design & Aesthetics
- **Modern Premium Aesthetic**: Sleek, minimal, motion-driven premium interface
- **Custom Color Palette**: Deep midnight blue (#081B2C), cyan teal (#00E1D3), fresh lime accents
- **Typography**: Space Grotesk for headings, Inter for body text, IBM Plex Mono for data
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion-powered transitions and micro-interactions

### Pages
- **Home**: Hero section with floating icons, feature highlights, testimonials, and CTA
- **Services**: Interactive service cards with expandable details
- **About Us**: Company story, core values, team, and timeline
- **Corporate Solutions**: Industry-specific programs and business solutions
- **Contact**: Contact form, office details, and map integration

### Interactive Features
- **Animated Navigation**: Smooth scroll highlighting, hover effects
- **Chat Widget**: Floating chat button with slide-up form
- **Scroll to Top**: Appears after scrolling 300px
- **Easter Egg**: Hover on logo for 3 seconds reveals tagline
- **Testimonials**: Client testimonials with ratings
- **Service Cards**: Expandable accordion-style service details
- **Counter Animations**: Animated statistics on home page

### Technical
- **Next.js 16**: Latest React framework with App Router
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Modern icon library
- **SEO Optimized**: Meta tags, Open Graph, semantic HTML

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd Website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📁 Project Structure

\`\`\`
Website/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with global components
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── corporate/           # Corporate Solutions page
│   ├── resources/           # Resources page
│   └── contact/             # Contact page
├── components/              # Reusable components
│   ├── Navbar.tsx          # Navigation with mobile menu
│   ├── Footer.tsx          # Footer with newsletter
│   ├── ChatWidget.tsx      # Floating chat widget
│   └── ScrollToTop.tsx     # Scroll to top button
├── lib/                     # Utility functions
│   └── animations.ts       # Framer Motion variants
└── public/                  # Static assets
\`\`\`

## 🎨 Customization

### Colors
Edit `app/globals.css` to customize the color scheme:
- `--color-midnight`: #081B2C
- `--color-teal`: #00E1D3
- `--color-lime`: #BFFF00
- `--color-silver`: #D3D7DA
- `--color-off-white`: #F9FAFB

### Fonts
Fonts are loaded in `app/layout.tsx`:
- **Headings**: Space Grotesk
- **Body**: Inter
- **Data/Numbers**: IBM Plex Mono

### Animations
Customize animations in `lib/animations.ts` or inline within components using Framer Motion.

## 🔧 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: npm

## 📝 License

This is a template project. Feel free to customize it for your own use.

## 🤝 Contributing

Feel free to fork this template and customize it for your own needs. Replace placeholder content like `[Company Name]` with your actual business information.

## 🎯 Customization Tips

1. Replace `[Company Name]` throughout the codebase with your actual company name
2. Update contact information (email, phone, address) in:
   - `components/Footer.tsx`
   - `app/contact/page.tsx`
3. Customize services in `app/services/page.tsx`
4. Update team member information in `app/about/page.tsx`
5. Replace placeholder content with your actual business information
6. Update metadata in layout files for SEO

---

**Built with ❤️ - A versatile website template for modern businesses**
