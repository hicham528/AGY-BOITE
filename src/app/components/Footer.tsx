import logoImage from "../../assets/agyLogo.png";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
export function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.3 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut"
      }
    })
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: 180 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "backOut",
        rotateY: {
          duration: 0.8,
          ease: "easeOut"
        }
      }
    },
    hover: {
      rotate: [0, -5, 5, -5, 0],
      scale: 1.1,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
  };

  const linkItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.05,
        ease: "easeOut"
      }
    }),
    hover: {
      x: 10,
      color: "#ffffff",
      scale: 1.05,
      transition: {
        duration: 0.2
      }
    }
  };

  const productItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.05 + 0.3,
        ease: "easeOut"
      }
    })
  };

  const contactItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: index * 0.1 + 0.4,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2
      }
    }
  };

  const bottomBarVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const socialIconVariants = {
    hover: {
      scale: 1.3,
      rotate: 360,
      color: "#ffffff",
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    }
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

  const gradientVariants = {
    animate: {
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const quickLinks = [
    { href: "#features", label: "الميزات" },
    { href: "#products", label: "المنتجات" },
    { href: "#gallery", label: "معرض الصور" },
    { href: "#about", label: "من نحن" },
    { href: "#contact", label: "اتصل بنا" }
  ];

  const products = [
    "صناديق الزفاف",
    "صناديق الخطوبة",
    "صناديق المواليد",
    "صناديق الأعياد",
    "صناديق الشركات",
    "صناديق فاخرة"
  ];

  const contactInfo = [
    { icon: "📞", text: "+212 063-766-9636", dir: "ltr" },
    { icon: "✉️", text: "agyboite@gmail.com", dir: "ltr" },
    { icon: "📍", text: "المملكة المغربية\nمراكش – جليز   \n قرب شارع محمد الخامس  " }
  ];

  const socialMedia = [
     { icon: <FaWhatsapp />, label: "واتساب", href: "https://wa.me/212783129307?text=Salam%20bghit%20n3rf%20ktar%203la%20lproduit%20dyalek" },
     { icon: <FaFacebook />, label: "فيسبوك", href: "https://www.facebook.com/profile.php?id=61585426478053&mibextid=rS40aB7S9Ucbxw6v" },
     { icon: <FaInstagram />, label: "إنستغرام", href: "https://www.instagram.com/agy_boite?igsh=MWt4MmRvc2U1cDBpbA==" },
     { icon: <SiTiktok />, label: "تيك توك", href: "https://www.tiktok.com/@agy.boite?_r=1&_t=ZS-92NmausiO2s " },
  ];

  return (
    <motion.footer
      ref={footerRef}
      className="bg-gradient-to-br from-gray-900 via-amber-900 to-gray-900 text-white py-16 relative overflow-hidden"
      style={{ backgroundSize: "200% 200%" }}
      animate={isInView ? "animate" : ""}
      variants={gradientVariants}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{
              opacity: 0,
              scale: 0,
              x: Math.random() * 1200 - 600,
              y: Math.random() * 1200 - 600
            }}
            animate={{
              opacity: [0, 0.05, 0],
              scale: [0, 1, 0],
              x: Math.random() * 1200 - 600,
              y: Math.random() * 1200 - 600
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear"
            }}
            style={{
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              backgroundColor: i % 3 === 0 ? '#fbbf24' : i % 3 === 1 ? '#fb7185' : '#f59e0b',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Sparkles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            custom={i}
            variants={sparkleVariants}
            animate={isInView ? "animate" : "hidden"}
            className="absolute text-xl"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Company Info */}
          <motion.div 
            custom={0}
            variants={columnVariants}
            className="relative"
          >
            <motion.img 
              src={logoImage} 
              alt="AGY" 
              className="h-20 w-auto mb-6 rounded-full"
              variants={logoVariants}
              whileHover="hover"
            />
            <motion.h3 
              className="text-2xl mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
               AGY-BOITE
            </motion.h3>
            <motion.p 
              className="text-amber-200 leading-relaxed text-lg"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              صناديق الهدايا الفاخرة التي تليق بأغلى اللحظات
            </motion.p>

            {/* Social Media Icons */}
            <motion.div 
              className="flex gap-4 mt-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
            >
              {socialMedia.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  variants={socialIconVariants}
                  whileHover="hover"
                  className="text-2xl text-amber-200 cursor-pointer"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            custom={1}
            variants={columnVariants}
          >
            <motion.h4 
              className="text-2xl mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              روابط سريعة
            </motion.h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  variants={linkItemVariants}
                >
                  <motion.a
                    href={link.href}
                    className="text-lg text-amber-200 hover:text-white transition-colors flex items-center gap-2 group"
                    whileHover="hover"
                  >
                    <motion.span
                      className="opacity-0 group-hover:opacity-100"
                      animate={{ x: [-5, 5, -5] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                    <span>{link.label}</span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div 
            custom={2}
            variants={columnVariants}
          >
            <motion.h4 
              className="text-2xl mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              منتجاتنا
            </motion.h4>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  variants={productItemVariants}
                  className="text-lg text-amber-200 relative pl-4"
                >
                  <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-amber-500 rounded-full"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.05 + 0.5 }}
                  />
                  <motion.div
                    variants={floatingVariants}
                    animate={isInView ? "animate" : "hidden"}
                    transition={{ delay: index * 0.1 }}
                  >
                    {product}
                  </motion.div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            custom={3}
            variants={columnVariants}
          >
            <motion.h4 
              className="text-2xl mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              تواصل معنا
            </motion.h4>
            <ul className="space-y-3">
              {contactInfo.map((contact, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  variants={contactItemVariants}
                  className="flex items-start gap-2 text-lg text-amber-200"
                  whileHover="hover"
                >
                  <motion.div
                    className="text-xl"
                    variants={floatingVariants}
                    animate={isInView ? "animate" : "hidden"}
                    transition={{ delay: index * 0.2 }}
                  >
                    {contact.icon}
                  </motion.div>
                  <span 
                    className="whitespace-pre-line"
                    dir={contact.dir || "rtl"}
                  >
                    {contact.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Animated decorative line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={isInView ? { width: "100%", opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mb-8"
        />

        {/* Bottom Bar */}
        <motion.div
          variants={bottomBarVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="border-t border-amber-800 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p 
              className="text-amber-200 text-lg text-center md:text-right"
              animate={{
                textShadow: ["0 0 0px rgba(251, 191, 36, 0)", "0 0 10px rgba(251, 191, 36, 0.5)", "0 0 0px rgba(251, 191, 36, 0)"]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              © 2024 AGY - جميع الحقوق محفوظة
            </motion.p>
            
            <motion.div 
              className="flex gap-4 text-amber-200"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
            >
              <motion.a 
                href="#" 
                className="hover:text-white transition-colors text-lg relative"
                whileHover={{ scale: 1.1 }}
              >
                سياسة الخصوصية
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
              
              <span className="text-amber-600">|</span>
              
              <motion.a 
                href="#" 
                className="hover:text-white transition-colors text-lg relative"
                whileHover={{ scale: 1.1 }}
              >
                الشروط والأحكام
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Back to top button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="text-center mt-8"
          >
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-amber-300 hover:text-white text-lg"
              whileHover={{ y: -5 }}
            >
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                ↑
              </motion.span>
              العودة إلى الأعلى
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating gift icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-10 text-4xl"
      >
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🎁
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.3 } : {}}
        transition={{ delay: 1.4 }}
        className="absolute top-10 right-10 text-3xl"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          🎀
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}