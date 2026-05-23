import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: 'الخدمات', links: ['التصميم', 'التطوير', 'الذكاء الاصطناعي', 'الاستشارة'] },
    { title: 'الشركة', links: ['عن الشركة', 'الفريق', 'الأخبار', 'الوظائف'] },
    { title: 'الموارد', links: ['المدونة', 'الدليل', 'الأسئلة الشائعة', 'الدعم'] },
    { title: 'القانوني', links: ['سياسة الخصوصية', 'شروط الاستخدام', 'ملفات تعريف الارتباط', 'الامتثال'] },
  ];

  const socialLinks = [
    { icon: 'X', label: 'تويتر', url: 'https://twitter.com/24-Amgad-42' },
    { icon: 'f', label: 'فيسبوك', url: 'https://facebook.com' },
    { icon: 'in', label: 'لينكدإن', url: 'https://linkedin.com' },
    { icon: 'IG', label: 'إنستجرام', url: 'https://instagram.com' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <footer className="relative border-t border-luxury-gold/20 bg-gradient-to-b from-luxury-dark/50 to-luxury-darker">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        {/* Main footer content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-5 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Amgad
            </h3>
            <p className="text-luxury-light/60 text-sm leading-relaxed">
              مطور ويب فخم متخصص في بناء تجارب رقمية استثنائية من المستقبل.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  whileHover={{ scale: 1.2, color: '#d4af37' }}
                  className="w-10 h-10 flex items-center justify-center glass rounded-lg border border-luxury-gold/30 hover:border-luxury-gold/50 text-luxury-light/60 transition-all duration-300"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div key={index} variants={itemVariants}>
              <h4 className="text-lg font-semibold text-luxury-light mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#d4af37' }}
                      className="text-luxury-light/60 hover:text-luxury-gold transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent mb-8" />

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-luxury-light/60 text-sm mb-4 md:mb-0">
            © {currentYear} Amgad Alariqi. جميع الحقوق محفوظة.
          </p>

          {/* Newsletter signup */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex gap-2 w-full md:w-auto"
          >
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 md:flex-none px-4 py-2 bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg text-luxury-light placeholder-luxury-light/40 focus:outline-none focus:border-luxury-gold/60 transition-all duration-300"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
            >
              اشترك
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-luxury-gold/5 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-luxury-accent/5 to-transparent rounded-full blur-3xl -z-10" />
    </footer>
  );
}
