import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function PortfolioSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const projects = [
    {
      title: 'منصة التجارة الإلكترونية',
      category: 'E-Commerce',
      description: 'منصة تجارة إلكترونية عصرية مع تجربة تسوق سلسة',
      gradient: 'from-luxury-gold/30 to-luxury-accent/30',
    },
    {
      title: 'تطبيق إدارة المشاريع',
      category: 'SaaS',
      description: 'أداة متقدمة لإدارة المشاريع والفريق بكفاءة عالية',
      gradient: 'from-luxury-accent/30 to-luxury-gold/30',
    },
    {
      title: 'منصة التعليم الرقمي',
      category: 'EdTech',
      description: 'منصة تعليمية تفاعلية مع محتوى غني وتجربة مستخدم ممتازة',
      gradient: 'from-purple-500/30 to-luxury-gold/30',
    },
    {
      title: 'تطبيق الصحة واللياقة',
      category: 'Health',
      description: 'تطبيق شامل لتتبع الصحة واللياقة البدنية مع ذكاء اصطناعي',
      gradient: 'from-emerald-500/30 to-luxury-accent/30',
    },
    {
      title: 'منصة الاستثمار',
      category: 'FinTech',
      description: 'منصة استثمار آمنة وموثوقة مع تحليلات متقدمة',
      gradient: 'from-luxury-gold/30 to-emerald-500/30',
    },
    {
      title: 'شبكة التواصل الاجتماعي',
      category: 'Social',
      description: 'شبكة تواصل اجتماعي حديثة مع ميزات فريدة ومتقدمة',
      gradient: 'from-luxury-accent/30 to-purple-500/30',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      } as any,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
      } as any,
    },
  };

  return (
    <section ref={ref} className="relative py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">أعمالنا السابقة</span>
          </h2>
          <p className="text-xl text-luxury-light/70 max-w-2xl mx-auto">
            مشاريع متنوعة تعكس خبرتنا وقدرتنا على تحويل الأفكار إلى واقع استثنائي
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -15 }}
              className={`group relative overflow-hidden rounded-xl border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all duration-300 cursor-pointer`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Glass effect */}
              <div className="relative glass p-8 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-luxury-gold/20 text-luxury-gold text-xs font-semibold rounded-full mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-luxury-light mb-3">
                    {project.title}
                  </h3>
                  <p className="text-luxury-light/60 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Arrow indicator */}
                <motion.div
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  className="mt-6 text-luxury-gold font-semibold flex items-center gap-2"
                >
                  اعرف المزيد
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
