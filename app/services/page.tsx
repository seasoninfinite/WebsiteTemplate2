'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Shield, 
  FlaskConical, 
  Brain, 
  UserCheck, 
  Monitor,
  ChevronDown,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const services = [
    {
      id: 'service-one',
      icon: UserCheck,
      title: 'Consulting Services',
      shortDesc: 'Expert guidance and strategic advice tailored to your business',
      fullDesc: 'Our comprehensive consulting services provide expert guidance to help your business grow and succeed. We work closely with you to understand your unique challenges and opportunities, developing customized strategies that deliver measurable results.',
      features: [
        'Strategic planning',
        'Business analysis',
        'Customized solutions',
        'Ongoing support',
      ],
      color: 'from-teal-500 to-cyan-400',
    },
    {
      id: 'service-two',
      icon: Monitor,
      title: 'Analytics & Reporting',
      shortDesc: 'Data-driven insights to guide your business decisions',
      fullDesc: 'Transform your business data into actionable insights. We help you track key performance indicators, identify trends, and make informed decisions through comprehensive analytics and detailed reporting.',
      features: [
        'Performance tracking',
        'Data analysis',
        'Custom reports',
        'Strategic recommendations',
      ],
      color: 'from-blue-500 to-indigo-400',
    },
    {
      id: 'service-three',
      icon: FlaskConical,
      title: 'Business Development',
      shortDesc: 'Growth strategies to expand your market presence',
      fullDesc: 'Accelerate your business growth with proven development strategies. We help you identify new opportunities, develop market expansion plans, and implement initiatives that drive revenue and strengthen your competitive position.',
      features: [
        'Market analysis',
        'Growth planning',
        'Partnership development',
        'Revenue optimization',
      ],
      color: 'from-purple-500 to-pink-400',
    },
    {
      id: 'service-four',
      icon: Brain,
      title: 'Strategic Planning',
      shortDesc: 'Long-term vision and roadmap for success',
      fullDesc: 'Develop a clear roadmap for your business future. Our strategic planning services help you define your vision, set achievable goals, and create actionable plans that align your team and resources toward success.',
      features: [
        'Vision development',
        'Goal setting',
        'Action planning',
        'Progress tracking',
      ],
      color: 'from-green-500 to-emerald-400',
    },
    {
      id: 'service-five',
      icon: Activity,
      title: 'Operations Management',
      shortDesc: 'Streamline processes and improve efficiency',
      fullDesc: 'Optimize your business operations for maximum efficiency and effectiveness. We analyze your current processes, identify areas for improvement, and implement solutions that reduce costs, increase productivity, and enhance customer satisfaction.',
      features: [
        'Process optimization',
        'Efficiency improvements',
        'Cost reduction',
        'Quality enhancement',
      ],
      color: 'from-orange-500 to-red-400',
    },
    {
      id: 'service-six',
      icon: Shield,
      title: 'Client Solutions',
      shortDesc: 'Tailored solutions to meet your specific needs',
      fullDesc: 'Every business is unique, and so are our solutions. We take the time to understand your specific challenges and objectives, then design and implement customized solutions that address your needs and deliver real value.',
      features: [
        'Custom solutions',
        'Client-focused approach',
        'Flexible implementation',
        'Results-oriented delivery',
      ],
      color: 'from-lime-500 to-yellow-400',
    },
  ];

  const toggleService = (id: string) => {
    setExpandedService(expandedService === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#081B2C] via-[#003D3D] to-[#081B2C]">
      <Navbar />

      {/* Hero Section - Continuous gradient */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-gradient-to-b from-[#081B2C] via-[#003D3D] via-[#003D3D] to-[#003D3D]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#081B2C] via-[#003D3D] to-[#081B2C] opacity-50" />
        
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
            Professional Services You Can Trust
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 mx-auto max-w-xs"
          />
        </motion.div>

        {/* Bottom Blending Overlay - smooth transition into services grid */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-0"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, #003D3D 100%)',
          }}
        />
      </section>

      {/* Services Grid - Same ending color as hero, blended from above */}
      <section className="relative py-24 md:py-40 px-8 md:px-20 lg:px-32 bg-gradient-to-b from-[#003D3D] via-[#003D3D] to-[#003D3D]">
        {/* Top Blending Overlay - smooth transition from hero section */}
        <div
          className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #003D3D 0%, transparent 100%)',
          }}
        />
        <div className="relative container mx-auto max-w-7xl">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-center"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-16 overflow-hidden transition-all mx-auto ${
                  expandedService === service.id ? 'border-teal-400/50 shadow-2xl shadow-teal-500/20' : 'hover:border-teal-400/30'
                }`}
                style={{ width: '95%', minHeight: '400px', paddingBottom: '1rem' }} // Reduced bottom padding
              >
                <div className="flex flex-col items-center space-y-6">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-full flex items-center justify-center`}
                    style={{ position: 'relative', top: '3rem' }} // Use relative positioning to move the icon down
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-6 text-center">
                    <h3
                      className="text-2xl font-bold font-heading text-white tracking-wide"
                      style={{ minHeight: '3.5rem', marginBottom: '0.5rem' }} // Reduced margin below the title
                    >
                      {service.title}
                    </h3>
                    <p className="text-white/70" style={{ minHeight: '60px' }}> {/* Set consistent height */}
                      {service.shortDesc}
                    </p>
                  </div>

                  {expandedService === service.id && 
                    <div className="mt-8 space-y-8 text-center">
                      <p className="text-white/80">
                        {service.fullDesc}
                      </p>
                      <div className="space-y-4">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-start space-x-4">
                            <CheckCircle className="w-5 h-5 text-teal-400 flex-shrink-0 mt-1" />
                            <span className="text-white/70">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  }
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Animated Divider - Transition to next section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#003D3D] to-[#003D3D]">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="relative"
          >
            <svg
              className="w-full h-32"
              viewBox="0 0 1200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M0,60 Q300,20 600,60 T1200,60"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
              <motion.path
                d="M0,70 Q300,90 600,70 T1200,70"
                stroke="url(#gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity="0.3"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00E1D3" />
                  <stop offset="50%" stopColor="#BFFF00" />
                  <stop offset="100%" stopColor="#00E1D3" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
          {/* Heartbeat indicators outside SVG */}
          <div className="absolute inset-0 flex justify-around items-center px-[15%]">
            {[
              { delay: 0 },
              { delay: 0.5 },
              { delay: 1 },
            ].map((beat, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full bg-teal-400"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: beat.delay }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Transition down */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#003D3D] via-[#003D3D] to-[#081B2C]">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold font-heading text-center mb-16 text-white"
          >
            Why Choose [Company Name]?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Expert Team', desc: 'Experienced professionals' },
              { title: 'Fast Delivery', desc: 'Quick turnaround times' },
              { title: 'Industry Expertise', desc: 'Years of sector experience' },
              { title: 'Quality Focus', desc: 'High standards in everything we do' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="text-center flex flex-col items-center feature-item"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 text-white">{item.title}</h3>
                <p className="text-white/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Transition to footer */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#081B2C] to-[#081B2C]">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold font-heading mb-8 text-white"
          >
            Ready to Transform Your Business?
          </motion.h2>
          <p className="text-xl text-white/70 mb-12">
            Speak with our team to discuss your business needs
          </p>
          <Link
            href="/contact"
            className="btn-global inline-flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-400 text-white font-medium text-lg rounded-full hover:shadow-2xl hover:shadow-teal-500/50 transition-all transform hover:scale-105"
          >
            <span>Speak to Our Team</span>
            <span>&nbsp;</span> {/* Add space */}
            <ChevronDown className="w-6 h-6 rotate-[-90deg]" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

