'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Smartphone, Tablet, Monitor, Mail } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Template() {
  const devices = [
    {
      icon: Smartphone,
      name: 'Mobile',
      description: 'Perfectly optimized for smartphones',
      color: 'from-teal-500 to-cyan-400',
    },
    {
      icon: Tablet,
      name: 'Tablet',
      description: 'Seamless experience on tablets',
      color: 'from-lime-400 to-green-300',
    },
    {
      icon: Monitor,
      name: 'Desktop',
      description: 'Stunning on large screens - the best looking version',
      color: 'from-purple-500 to-pink-400',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#081B2C] to-[#003D3D]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-gradient-to-b from-[#081B2C] via-[#003D3D] to-[#003D3D]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#081B2C] via-[#003D3D] to-[#081B2C] opacity-50" />
        
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-400/10" />

        {/* Bottom Blending Overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-0"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #003D3D 100%)',
          }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="font-bold font-heading mb-6 bg-gradient-to-r from-white via-teal-200 to-cyan-300 bg-clip-text text-transparent"
            style={{ fontSize: 'clamp(1.5rem, 5vw, 4.5rem)' }}
          >
            Premium Website Template
          </motion.h1>
          <p className="text-2xl md:text-3xl text-white/80 mb-4">
            Our Highest Quality & Tier Website
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto" />
        </motion.div>
      </section>

      {/* Main Content Section */}
      <section className="relative py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-[#003D3D] via-[#003D3D] to-[#081B2C]">
        {/* Top Blending Overlay */}
        <div
          className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #003D3D 0%, transparent 100%)',
          }}
        />
        <div className="relative container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg prose-invert max-w-none text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-10 text-white tracking-wide">
              Exceptional Quality, Universal Compatibility
            </h2>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-8">
              This is our <span className="text-teal-400 font-bold">highest quality and tier website</span> that we make. 
              It represents the pinnacle of our web design and development expertise.
            </p>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed mb-12">
              This premium template is <span className="text-teal-400 font-bold">tailored to work on any and every screen size and device</span> out there. 
              From the smallest mobile phones to the largest desktop monitors, your website will look and perform flawlessly. 
              <span className="text-teal-400 font-bold"> While it works beautifully on all devices, it looks best on desktop.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Device Compatibility Section */}
      <section className="bg-gradient-to-b from-[#081B2C] via-[#003D3D] to-[#003D3D]" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading text-center mb-12 text-white tracking-wide"
          >
            Universal Device Compatibility
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {devices.map((device, index) => (
              <motion.div
                key={device.name}
                variants={fadeInUp}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 pb-8 hover:border-teal-400/50 transition-all transform hover:scale-105 text-center flex flex-col items-center"
                style={{ paddingTop: '3rem' }}
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${device.color} rounded-full flex justify-center items-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <device.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-white tracking-wide">
                  {device.name}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {device.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-[#003D3D] via-[#003D3D] to-[#081B2C]">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading mb-8 text-white tracking-wide"
          >
            Interested in This Premium Template?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 leading-relaxed"
          >
            This is a template that I will work with you to tailor to your business. I will customize and change it in whatever way you want to perfectly match your needs. Please email us for prices and information.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 hover:border-teal-400/50 transition-all flex flex-col items-center mt-12 md:mt-0"
          >
            <Mail className="w-16 h-16 text-teal-400 mb-6" />
            <a
              href="mailto:ben.website.designer1@gmail.com"
              className="text-2xl md:text-3xl font-bold text-teal-400 hover:text-cyan-300 transition-colors break-all text-center"
            >
              ben.website.designer1@gmail.com
            </a>
            <p className="text-white/60 mt-4 text-lg text-center">
              Contact us for pricing and more information
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

