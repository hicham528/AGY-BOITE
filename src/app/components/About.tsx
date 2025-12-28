import logoImage from "../../assets/agyLogo.png";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import CountUp from 'react-countup';

export function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [hasAnimated, setHasAnimated] = useState(false);

  // Reset animation when component mounts
  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  const stats = [
    { number: 10, label: "سنوات من الخبرة", suffix: "+" },
    { number: 5000, label: "عميل سعيد", suffix: "+" },
    { number: 100, label: "تصميم مميز", suffix: "+" },
    { number: 100, label: "رضا العملاء", suffix: "%" },
  ];

  const values = [
    {
      icon: "🎯",
      title: "مهمتنا",
      description: "تقديم صناديق هدايا فاخرة تضيف لمسة سحرية لكل مناسبة",
    },
    {
      icon: "👁️",
      title: "رؤيتنا",
      description: "أن نكون الرائدين في عالم صناديق الهدايا الفاخرة",
    },
    {
      icon: "💎",
      title: "قيمنا",
      description: "الجودة، الإبداع، الفخامة، والالتزام برضا العملاء",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const statItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (index: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: "backOut",
      },
    }),
    hover: {
      scale: 1.05,
      y: -5,
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      borderColor: "rgba(255, 255, 255, 0.4)",
      transition: {
        duration: 0.3,
      },
    },
  };

  const numberVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (custom: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: custom * 0.1 + 0.2,
        type: "spring",
        stiffness: 100,
      },
    }),
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const shimmerVariants = {
    animate: {
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const lineVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: {
      width: "100%",
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 bg-gradient-to-br from-amber-900 via-rose-900 to-amber-900 text-white relative overflow-hidden"
    >
      {/* Animated Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-10 right-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatingVariants}
          animate="animate"
          initial={{ y: 10 }}
          className="absolute bottom-10 left-10 w-80 h-80 bg-rose-400 rounded-full blur-3xl"
        />

        {/* Animated floating elements */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{
              opacity: 0,
              scale: 0,
              x: Math.random() * 1000 - 500,
              y: Math.random() * 1000 - 500,
            }}
            animate={{
              opacity: [0, 0.15, 0],
              scale: [0, 1, 0],
              x: Math.random() * 1000 - 500,
              y: Math.random() * 1000 - 500,
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear",
            }}
            style={{
              width: `${Math.random() * 30 + 10}px`,
              height: `${Math.random() * 30 + 10}px`,
              backgroundColor:
                i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#fb7185" : "#f59e0b",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20"
        >
          <motion.div variants={itemVariants}>
            <div className="mb-8">
              <motion.img
                src={logoImage}
                alt="AGY"
                className="h-24 w-auto rounded-full"
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -5, 5, -5, 0],
                }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <motion.div
              variants={shimmerVariants}
              animate={isInView ? "animate" : "hidden"}
              style={{ backgroundSize: "200% auto" }}
              className="mb-8"
            >
              <h2 className="text-5xl md:text-6xl mb-4 ">
                <span
                  className="inline-block font-bold pb-4"
                  style={{
                    background:
                      "linear-gradient(90deg, #fcd34d, #fda4af, #fcd34d)",
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  من نحن
                </span>
              </h2>
              <motion.div
                variants={lineVariants}
                className="h-1 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full"
              />
            </motion.div>

            <div className="space-y-6">
              {[
                "AGY هي علامة تجارية رائدة في مجال صناديق الهدايا الفاخرة. نحن نؤمن بأن كل هدية تحمل معنى خاصًا، ولذلك نحرص على تقديم صناديق فاخرة تليق بأغلى اللحظات.",
                "منذ أكثر من 10 سنوات، نحن نخدم عملاءنا بشغف وإبداع، مقدمين تصاميم فريدة تجمع بين الفخامة والأناقة والجودة العالية.",
                "رؤيتنا هي أن نكون الخيار الأول لكل من يبحث عن التميز والفخامة في عالم الهدايا، ونلتزم بتقديم أفضل الخدمات والمنتجات التي تفوق توقعات عملائنا.",
              ].map((text, index) => (
                <motion.p
                  key={index}
                  variants={itemVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="text-xl text-amber-100 leading-relaxed"
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={statItemVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover="hover"
                className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl text-center border border-white/20 relative overflow-hidden group cursor-pointer"
              >
                {/* Hover effect background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-rose-500/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.5 }}
                />

                <motion.div
                  custom={index}
                  variants={numberVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="text-3xl md:text-6xl mb-4 relative z-10"
                >
                  <span
                    className="inline-block font-bold"
                    style={{
                      background: "linear-gradient(90deg, #fcd34d, #fda4af)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {isInView || hasAnimated ? (
                      <CountUp
                        start={0}
                        end={stat.number}
                        duration={2.5}
                        delay={0.3 + (index * 0.1)}
                        suffix={stat.suffix}
                        enableScrollSpy={false}
                        separator=","
                        className="inline-block"
                      />
                    ) : (
                      "0"
                    )}
                  </span>
                </motion.div>

                <div className="text-xl text-amber-100 relative z-10">
                  {stat.label}
                </div>

                {/* Animated border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border-2 border-transparent"
                  whileHover={{
                    borderColor: "rgba(251, 191, 36, 0.5)",
                    boxShadow: "0 0 20px rgba(251, 191, 36, 0.3)",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Values with staggered animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              custom={index}
              whileHover={{
                scale: 1.05,
                y: -5,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
              }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 relative overflow-hidden group cursor-pointer"
            >
              {/* Floating icon effect */}
              <motion.div
                className="text-5xl mb-4"
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
              >
                {value.icon}
              </motion.div>

              <motion.h3 className="text-2xl mb-4" whileHover={{ scale: 1.05 }}>
                {value.title}
              </motion.h3>

              <motion.p
                className="text-lg text-amber-100 leading-relaxed"
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
              >
                {value.description}
              </motion.p>

              {/* Animated underline */}
              <motion.div
                className="h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 mt-4"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Animated decorative line at bottom */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full mt-16"
        />
      </div>

      {/* Scroll indicator animation */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        viewport={{ once: true }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{
            y: [0, 5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-amber-300/50 text-sm flex flex-col items-center"
        >
          <span className="mb-2">↓</span>
          <span>تابع الاستكشاف</span>
        </motion.div>
      </motion.div>
    </section>
  );
}