import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "../../assets/agyLogo.png";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Hero() {
  const circlesRef = useRef([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "backOut",
      },
    },
    hover: {
      rotate: 360,
      transition: {
        duration: 0.7,
        ease: "easeInOut",
      },
    },
  };

  const heroContentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const circleVariants = {
    animate: {
      y: [0, -20, 0],
      x: [0, 10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        delay: index * 0.1,
        ease: "easeOut",
      },
    }),
  };

  const hamburgerButtonVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "backOut",
      },
    },
    hover: {
      scale: 1.1,
      backgroundColor: "#fef3c7",
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.9,
    },
  };

  const navItems = [
    { label: "اتصل بنا", href: "#contact" },
    { label: "من نحن", href: "#about" },
    { label: "معرض الصور", href: "#gallery" },
    { label: "المنتجات", href: "#products" },
    { label: "الميزات", href: "#features" },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-rose-50"
    >
      {/* Animated Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          variants={circleVariants}
          animate="animate"
          className="absolute top-20 left-20 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl"
        />

        <motion.div
          variants={circleVariants}
          animate="animate"
          initial={{ x: 10, y: 10 }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl"
        />

        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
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
              opacity: [0, 0.2, 0],
              scale: [0, 1, 0],
              x: Math.random() * 1000 - 500,
              y: Math.random() * 1000 - 500,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "linear",
            }}
            style={{
              width: `${Math.random() * 15 + 5}px`,
              height: `${Math.random() * 15 + 5}px`,
              backgroundColor:
                i % 3 === 0 ? "#f59e0b" : i % 3 === 1 ? "#fb7185" : "#fbbf24",
            }}
          />
        ))}
      </div>

      {/* Desktop Navigation */}
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="
    hidden md:fixed md:flex
    top-0 left-0 right-0
    z-20
    px-6 py-6
    bg-white/80
    backdrop-blur-sm
    border-b border-amber-100
  "
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-around">
          {/* Nav links */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                variants={navItemVariants}
                whileHover={{ scale: 1.1, color: "#d97706" }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-700 relative group"
              >
                {item.label}
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Logo */}
          <motion.div variants={logoVariants} whileHover="hover">
            <motion.img
              src={logoImage}
              alt="AGY"
              className="h-16 w-auto rounded-full cursor-pointer"
            />
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="md:hidden fixed top-0 left-0 right-0 z-20 px-6 py-4 bg-white/90 backdrop-blur-sm border-b border-amber-100"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div variants={logoVariants} whileHover="hover">
            <motion.img
              src={logoImage}
              alt="AGY"
              className="h-12 w-auto rounded-full cursor-pointer"
            />
          </motion.div>

          {/* Hamburger Menu Button */}
          <motion.button
            variants={hamburgerButtonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-full bg-amber-50 text-amber-700"
            aria-label="فتح القائمة"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 bottom-0 w-80 bg-gradient-to-b from-white via-amber-50 to-white z-50 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-amber-100">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={logoImage}
                    alt="AGY"
                    className="h-14 w-auto rounded-full"
                  />
                </motion.div>

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-full bg-amber-100 text-amber-700"
                  aria-label="إغلاق القائمة"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </motion.button>
              </div>

              {/* Menu Items */}
              <div className="p-6">
                <motion.h3
                  className="text-xl text-gray-500 mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  قائمة التنقل
                </motion.h3>

                <div className="space-y-4 flex flex-col-reverse">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      custom={index}
                      variants={menuItemVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover={{ x: -10, color: "#d97706" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNavClick}
                      className="block py-4 text-2xl text-gray-700 border-b border-amber-100 hover:border-amber-300 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <motion.span
                          className="text-amber-600"
                          animate={{
                            rotate: [0, 10, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.1,
                          }}
                        >
                          →
                        </motion.span>
                        <span>{item.label}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Contact Info in Mobile Menu */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-12 p-6 bg-gradient-to-r from-amber-50 to-rose-50 rounded-2xl"
                >
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">
                    للتواصل السريع
                  </h4>
                  <div className="space-y-3">
                    <motion.a
                      href="tel:+2120637669636"
                      className="flex items-center gap-3 text-gray-700"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-lg" dir="ltr">
                        +212 063-766-9636
                      </span>
                      <span className="text-amber-600 text-xl">📞</span>
                    </motion.a>
                    <motion.a
                      href="mailto:info@agy-gifts.com"
                      className="flex items-center gap-3 text-gray-700"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-amber-600 text-xl">✉️</span>
                      <span className="text-lg">info@agy-gifts.com</span>
                    </motion.a>
                  </div>
                </motion.div>

                {/* Social Media */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="mt-8 flex justify-center gap-6"
                >
                  {["📱", "📘", "📷", "🐦"].map((icon, index) => (
                    <motion.a
                      key={index}
                      href="#"
                      whileHover={{
                        scale: 1.3,
                        rotate: 360,
                        color: "#d97706",
                      }}
                      className="text-3xl text-gray-600"
                    >
                      {icon}
                    </motion.a>
                  ))}
                </motion.div>
              </div>

              {/* Footer in Mobile Menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-amber-100"
              >
                <p className="text-center text-gray-500 text-sm">
                  © 2024 AGY-BOITE - صناديق الهدايا الفاخرة
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Content with staggered animations */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-30 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <motion.img
            src={logoImage}
            alt="AGY"
            className="h-32 w-auto mx-auto mb-8 rounded-full shadow-xl"
            whileHover={{
              scale: 1.05,
              rotate: 5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-8xl text-gray-900 mb-6 px-4 text-center"
        >
          <motion.span
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="inline-block font-[Oswald] z-99 whitespace-nowrap
               bg-gradient-to-r from-amber-700 via-amber-600 to-rose-600
               bg-clip-text text-transparent
               [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
            style={{
              backgroundSize: "200% auto",
              backgroundImage:
                "linear-gradient(to right, #b45309, #d97706, #e11d48)",
            }}
          >
            AGY-BOITE
          </motion.span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-4xl md:text-6xl text-gray-800 mb-6"
        >
          صناديق الهدايا الفاخرة
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-2xl md:text-3xl text-gray-600 mb-12 leading-relaxed"
        >
          نقدم أرقى وأجمل صناديق الهدايا المصممة بعناية فائقة لتجعل لحظاتك
          الخاصة لا تُنسى
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex gap-6 justify-center flex-wrap"
        >
          <motion.a
            href="#products"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="px-10 py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full shadow-lg cursor-pointer relative overflow-hidden"
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-amber-700 via-amber-600 to-rose-600"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.5 }}
            />
            <span className="relative z-10">تصفح المنتجات</span>
          </motion.a>

          <motion.a
            href="#contact"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="px-10 py-5 bg-white text-amber-700 border-2 border-amber-600 rounded-full shadow-lg cursor-pointer"
          >
            اطلب تصميمًا خاصًا
          </motion.a>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <svg
          className="w-6 h-6 text-amber-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </motion.div>

      {/* Floating gift box animation */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{
          opacity: 0.1,
          y: -100,
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-10 top-1/3 text-6xl"
      >
        🎁
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{
          opacity: 0.1,
          y: 100,
          rotate: -360,
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        className="absolute right-20 bottom-1/4 text-5xl"
      >
        🎀
      </motion.div>
    </motion.header>
  );
}
