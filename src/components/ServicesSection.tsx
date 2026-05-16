import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function ServicesSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const services = [
    {
      icon: '🎨',
      title: 'تصميم الواجهات',
      description: 'تصاميم فريدة تجمع بين الجمالية والوظيفية، مصممة بعناية لكل تفصيل',
    },
    {
      icon: '⚡',
      title: 'تطوير الويب',
      description: 'تطبيقات ويب عالية الأداء باستخدام أحدث التقنيات والمعايير',
    },
    {
      icon: '🤖',
      title: 'الذكاء الاصطناعي',
      description: 'دمج الذكاء الاصطناعي لتحسين تجربة المستخدم والأتمتة',
    },
    {
      icon: '📱',
      title: 'التطبيقات المحمولة',
      description: 'تطبيقات محمولة احترافية توفر تجربة سلسة على جميع الأجهزة',
    },
    {
      icon: '🔒',
      title: 'الأمان والحماية',
      description: 'معايير أمان عالية لحماية بيانات المستخدمين والخصوصية',
    },
    {
      icon: '📊',
      title: 'التحليلات والإحصائيات',
      description: 'تقارير مفصلة وتحليلات عميقة لقياس الأداء والنتائج',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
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
            <span className="gradient-text">خدماتنا</span>
          </h2>
          <p className="text-xl text-luxury-light/70 max-w-2xl mx-auto">
            مجموعة شاملة من الخدمات المتخصصة لتحويل رؤيتك إلى واقع رقمي استثنائي
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group glass p-8 rounded-xl border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-luxury-light">
                {service.title}
              </h3>
              <p className="text-luxury-light/60 leading-relaxed">
                {service.description}
              </p>

              {/* Hover indicator */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                className="h-1 bg-gradient-to-r from-luxury-gold to-luxury-accent mt-6 rounded-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
