import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function AboutSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      } as any,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      } as any,
    },
  };

  const stats = [
    { number: '100+', label: 'مشروع منجز' },
    { number: '99%', label: 'رضا العملاء' },
    { number: '8+', label: 'سنوات خبرة' },
    { number: '50+', label: 'عميل مرضي' },
  ];

  return (
    <section ref={ref} className="relative py-16 md:py-24 px-4 md:px-6 lg:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"
        >
          {/* Left content */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              <span className="gradient-text">من نحن</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-luxury-light/70 mb-4 md:mb-6 leading-relaxed">
              أنا أمجد العريقي، مطور ويب متخصص في بناء تجارب رقمية فريدة تجمع بين الفخامة والابتكار. كل مشروع هو رحلة فنية أسعى فيها لتحويل الأفكار إلى واقع مذهل.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-luxury-light/70 mb-6 md:mb-8 leading-relaxed">
              أعتقد بأن التصميم الحقيقي ليس مجرد جماليات، بل هو تجربة شاملة تجعل المستخدم يشعر بالقيمة من أول ثانية.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 md:px-8 py-2 md:py-3 text-sm md:text-base glass text-luxury-gold font-semibold rounded-lg border border-luxury-gold/50 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300"
            >
              تعرف على الفريق
            </motion.button>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-xl border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all duration-300"
              >
                <div className="text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-luxury-light/60 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
