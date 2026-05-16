import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function TestimonialsSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const testimonials = [
    {
      name: 'أحمد محمد',
      role: 'المدير التنفيذي - شركة التقنية',
      content: 'تجربة استثنائية من البداية إلى النهاية. الفريق احترافي جداً والنتيجة تفوقت التوقعات.',
      rating: 5,
    },
    {
      name: 'فاطمة علي',
      role: 'مؤسسة - منصة تعليمية',
      content: 'لم أتخيل أن الموقع سيكون بهذا المستوى من الفخامة والأداء. شكراً على العمل الرائع!',
      rating: 5,
    },
    {
      name: 'محمود حسن',
      role: 'صاحب متجر إلكتروني',
      content: 'زيادة المبيعات بنسبة 300% بعد تطوير الموقع الجديد. استثمار ممتاز جداً.',
      rating: 5,
    },
    {
      name: 'سارة إبراهيم',
      role: 'مديرة التسويق - شركة عالمية',
      content: 'الفريق استمع لكل احتياجاتنا وقدم حلولاً مبتكرة تفوقت توقعاتنا بكثير.',
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      } as any,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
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
            <span className="gradient-text">آراء عملائنا</span>
          </h2>
          <p className="text-xl text-luxury-light/70 max-w-2xl mx-auto">
            شهادات حقيقية من عملائنا الراضين عن جودة عملنا والنتائج المحققة
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-xl border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-luxury-gold text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-luxury-light/80 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t border-luxury-gold/20 pt-6">
                <h4 className="text-lg font-bold text-luxury-light mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-luxury-light/60 text-sm">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-luxury-light/70 mb-8">
            هل أنت مستعد لتحويل مشروعك إلى تحفة رقمية؟
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-luxury-gold to-luxury-accent text-luxury-dark font-bold rounded-lg hover:shadow-2xl transition-all duration-300 text-lg"
          >
            تواصل معنا الآن
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
