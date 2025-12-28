import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const features = [
    {
      icon: "🎁",
      title: "تصاميم فاخرة",
      description: "تصاميم أنيقة ومميزة تناسب جميع المناسبات الخاصة والفعاليات الراقية",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: "✨",
      title: "جودة عالية",
      description: "نستخدم أجود الخامات والمواد الفاخرة لضمان تميز وجودة منتجاتنا",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: "🎨",
      title: "تخصيص كامل",
      description: "إمكانية تخصيص التصميم والألوان والشعار حسب رغبتك وذوقك الخاص",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: "💝",
      title: "مناسبات متنوعة",
      description: "مجموعة واسعة من الصناديق لجميع المناسبات: أعياد الميلاد، الزفاف، الخطوبة، وغيرها",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: "🚚",
      title: "توصيل سريع",
      description: "خدمة توصيل سريعة وآمنة مع تغليف احترافي يحافظ على جودة المنتج",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "💎",
      title: "أسعار منافسة",
      description: "أفضل الأسعار مع الحفاظ على الجودة والفخامة في كل تفصيل",
      color: "from-purple-500 to-indigo-500"
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const featureCardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.9,
      rotateY: 45
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "backOut",
        rotateY: {
          duration: 0.8,
          ease: "easeOut"
        }
      }
    }),
    hover: {
      y: -10,
      scale: 1.05,
      rotateY: 5,
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    },
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: custom * 0.1 + 0.3,
        ease: "easeOut"
      }
    })
  };

  const backgroundParticleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (index: number) => ({
      opacity: 0.1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.05,
        ease: "easeOut"
      }
    })
  };

  const sparkleVariants = {
    animate: (index: number) => ({
      opacity: [0, 1, 0],
      scale: [0.5, 1.2, 0.5],
      rotate: [0, 180, 360],
      transition: {
        duration: 2,
        repeat: Infinity,
        delay: index * 0.2,
        ease: "easeInOut"
      }
    })
  };

  return (
    <section 
      ref={sectionRef}
      id="features" 
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={backgroundParticleVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 30 + 10}px`,
              height: `${Math.random() * 30 + 10}px`,
              backgroundColor: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#fb7185' : '#f59e0b',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(20px)'
            }}
          />
        ))}
        
        {/* Sparkles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            custom={i}
            variants={sparkleVariants}
            animate={isInView ? "animate" : "hidden"}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-20"
        >
          <motion.h2 
            variants={titleVariants}
            className="text-5xl md:text-6xl text-gray-900 mb-6"
          >
            لماذا تختار  AGY-BOITE؟
          </motion.h2>
          
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={isInView ? { width: "200px", opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full mx-auto mb-8"
          />
          
          <motion.p 
            variants={titleVariants}
            className="text-2xl text-gray-600"
          >
            نقدم أفضل الحلول لصناديق الهدايا الفاخرة
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={featureCardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover="hover"
              className="group bg-gradient-to-br from-amber-50 to-rose-50 p-10 rounded-3xl shadow-lg border border-amber-100 relative overflow-hidden cursor-pointer"
            >
              {/* Gradient overlay on hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0`}
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-3xl border-2 border-transparent"
                whileHover={{ 
                  borderColor: "rgba(251, 191, 36, 0.3)",
                  boxShadow: "0 0 30px rgba(251, 191, 36, 0.2)"
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Icon with multiple animations */}
              <motion.div
                variants={iconVariants}
                custom={index}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover="hover"
                className="relative mb-6"
              >
                <div className="text-6xl relative">
                  <motion.div
                    variants={floatingVariants}
                    animate={isInView ? "animate" : "hidden"}
                    transition={{ delay: index * 0.1 }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  {/* Glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${feature.color} blur-xl opacity-0`}
                    whileHover={{ opacity: 0.3 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>

              {/* Title with reveal animation */}
              <motion.h3 
                custom={index}
                variants={textRevealVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="text-2xl text-gray-900 mb-4 relative z-10"
              >
                {feature.title}
                
                {/* Underline animation */}
                <motion.div
                  className="h-0.5 w-0 bg-gradient-to-r from-amber-500 to-rose-500 mt-2"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.h3>

              {/* Description with staggered animation */}
              <motion.p 
                custom={index + 0.5}
                variants={textRevealVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="text-lg text-gray-600 leading-relaxed relative z-10"
              >
                {feature.description}
              </motion.p>

              {/* Floating dots animation */}
              <div className="absolute bottom-4 right-4 opacity-10">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -5, 0],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut"
                    }}
                    className="w-1 h-1 bg-amber-600 rounded-full mb-1"
                  />
                ))}
              </div>

              {/* Corner decoration */}
              <motion.div
                className="absolute top-4 left-4 text-amber-200"
                animate={{
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                ✦
              </motion.div>
              
              <motion.div
                className="absolute bottom-4 left-4 text-rose-200"
                animate={{
                  rotate: [0, -360]
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 5
                }}
              >
                ✦
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated decorative line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full mt-16"
        />

        {/* Floating gift boxes animation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-8 mt-12"
        >
          {["🎁", "🎀", "🎊", "🎉"].map((gift, index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: index * 0.5,
                ease: "easeInOut"
              }}
              className="text-3xl opacity-30"
            >
              {gift}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}