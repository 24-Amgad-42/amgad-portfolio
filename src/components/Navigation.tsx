import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'من نحن', href: '#about' },
    { label: 'الخدمات', href: '#services' },
    { label: 'الأعمال', href: '#portfolio' },
    { label: 'الآراء', href: '#testimonials' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        delayChildren: 0.2,
      },
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass border-b border-luxury-gold/20 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
          {/* Logo */}
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-xl md:text-2xl font-bold gradient-text cursor-pointer whitespace-nowrap"
          >
            Amgad
          </motion.h1>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6 lg:gap-8 items-center">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                whileHover={{ color: '#d4af37' }}
                className="text-sm lg:text-base text-luxury-light/70 hover:text-luxury-gold transition-colors duration-300 font-medium"
              >
                {item.label}
              </motion.a>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 lg:px-6 py-2 text-sm lg:text-base bg-gradient-to-r from-luxury-gold to-luxury-accent text-luxury-dark font-semibold rounded-lg hover:shadow-lg transition-all duration-300 whitespace-nowrap"
            >
              تواصل معنا
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 w-8 h-8"
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-luxury-gold rounded-full"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-full h-0.5 bg-luxury-gold rounded-full"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-luxury-gold rounded-full"
            />
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          variants={menuVariants}
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          className="md:hidden overflow-hidden bg-luxury-dark/50"
        >
          <div className="px-4 md:px-6 py-4 flex flex-col gap-3">
            {navItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                variants={itemVariants}
                onClick={() => setIsOpen(false)}
                className="text-luxury-light/70 hover:text-luxury-gold transition-colors duration-300 font-medium py-2"
              >
                {item.label}
              </motion.a>
            ))}

            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-2 text-sm bg-gradient-to-r from-luxury-gold to-luxury-accent text-luxury-dark font-semibold rounded-lg hover:shadow-lg transition-all duration-300 mt-2"
            >
              تواصل معنا
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </nav>
  );
}
