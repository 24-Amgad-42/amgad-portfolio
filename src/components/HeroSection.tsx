import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-luxury-gold/20 to-transparent rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.05,
            y: mousePosition.y * 0.05,
          }}
          transition={{ type: 'spring', damping: 30, mass: 0.5 }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-luxury-accent/20 to-transparent rounded-full blur-3xl"
          animate={{
            x: -mousePosition.x * 0.05,
            y: -mousePosition.y * 0.05,
          }}
          transition={{ type: 'spring', damping: 30, mass: 0.5 }}
        />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(212, 175, 55, .05) 25%, rgba(212, 175, 55, .05) 26%, transparent 27%, transparent 74%, rgba(212, 175, 55, .05) 75%, rgba(212, 175, 55, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(212, 175, 55, .05) 25%, rgba(212, 175, 55, .05) 26%, transparent 27%, transparent 74%, rgba(212, 175, 55, .05) 75%, rgba(212, 175, 55, .05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-8 inline-block"
        >
          <div className="glass px-6 py-3 rounded-full border border-luxury-gold/30">
            <span className="text-luxury-gold text-sm font-medium">✨ تجربة رقمية من المستقبل</span>
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="gradient-text">نبني المستقبل</span>
          <br />
          <span className="text-luxury-light">الرقمي اليوم</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-luxury-light/70 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          تجربة ويب استثنائية تجمع بين الفخامة الهادئة والابتكار الجريء، مصممة بعناية لكل تفصيل
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-luxury-gold to-luxury-accent text-luxury-dark font-bold rounded-lg hover:shadow-2xl transition-all duration-300 text-lg"
          >
            ابدأ الآن
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 glass text-luxury-light font-bold rounded-lg border border-luxury-gold/50 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300 text-lg"
          >
            اكتشف المزيد
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-luxury-gold/60 text-sm">اسحب للأسفل</span>
            <svg className="w-6 h-6 text-luxury-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
