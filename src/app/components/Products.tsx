import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import personale from "../../assets/المناسبات الشخصية 1.png";
import Kourane from "../../assets/المناسبات الدينية 1.png";
import Mariage from "../../assets/صندوق الزواج.png";
import Khotoba from "../../assets/صندوق الخطوبة.png";

export function Products() {
  const sectionRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [forceVisible, setForceVisible] = useState(false);

  // استخدم useEffect كحل بديل
  useEffect(() => {
    setIsLoaded(true);
    // فرض العرض بعد وقت قصير للتأكد
    const timer = setTimeout(() => {
      setForceVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // إزالة useInView واستخدام useState بدلاً منه
  const isInView = forceVisible;

  const [selectedProduct, setSelectedProduct] = useState<any>(null);

const products = [
  {
    name: "صناديق المناسبات الدينية",
    description:
      "صناديق فاخرة ومميزة لحفظ وتقديم القرآن الكريم كهدية قيمة وذات معنى روحي عميق",
    image: Kourane,
    price: "من 180 درهم",
    features: [
      "تغليف فاخر من الجلد الطبيعي",
      "أحجام مختلفة (صغير، متوسط، كبير)",
      "إمكانية نقش الآيات أو الأسماء",
      "خامة عالية الجودة مقاومة للتلف",
      "ألوان متنوعة (أخضر، ذهبي، أسود، أبيض)",
      "تصميم إسلامي راقي",
    ],
    details: [
      "المقاسات: صغير، متوسط، كبير",
      "الخامات: جلد طبيعي، مخمل فاخر، خشب منقوش",
      "التخصيص: نقش آيات أو أسماء",
      "مدة الإنجاز: 5 إلى 10 أيام عمل",
      "التوصيل: تغليف محمي خاص",
      "الضمان: ضمان على جودة التصنيع",
    ],
    color: "from-emerald-500 to-green-600",
    icon: "📖",
    category: "ديني",
    rating: 4.9,
    orders: 89,
    tags: ["قرآن", "هدية إسلامية", "روحانية", "فاخرة"],
  },

  {
    name: "صناديق الزفاف الفاخرة",
    description:
      "صناديق أنيقة مصممة خصيصاً لهدايا الزواج تضيف لمسة فخامة لذكرى لا تُنسى",
    image: Mariage,
    price: "من 250 درهم",
    features: [
      "تصميم فاخر وعصري",
      "إمكانية نقش أسماء العروسين",
      "اختيارات ألوان راقية",
      "مناسبة للهدايا الثمينة",
      "تشطيب يدوي عالي الجودة",
      "تغليف أنيق",
    ],
    details: [
      "المقاسات: حسب الطلب",
      "الخامات: خشب، جلد، مخمل",
      "التخصيص: أسماء وتاريخ الزواج",
      "مدة الإنجاز: 7 إلى 12 يوم",
      "التوصيل: آمن ومغلف",
      "الضمان: جودة مضمونة",
    ],
    color: "from-pink-500 to-rose-600",
    icon: "💍",
    category: "زفاف",
    rating: 4.8,
    orders: 64,
    tags: ["زفاف", "هدايا", "فخامة"],
  },

  {
    name: "صناديق المناسبات الشخصية",
    description:
      "صناديق مخصصة لكل لحظة خاصة، مصممة لتعكس الذوق والشخصية",
    image: personale,
    price: "من 160 درهم",
    features: [
      "تصميم مخصص حسب الطلب",
      "ألوان متعددة",
      "مناسبة لكل الأعمار",
      "إمكانية إضافة رسالة خاصة",
      "تشطيب راقي",
      "خامات متينة",
    ],
    details: [
      "المقاسات: متعددة",
      "الخامات: كرتون فاخر، خشب",
      "التخصيص: أسماء ورسائل",
      "مدة الإنجاز: 3 إلى 7 أيام",
      "التوصيل: سريع",
      "الضمان: جودة الاستخدام",
    ],
    color: "from-blue-500 to-indigo-600",
    icon: "🎁",
    category: "شخصي",
    rating: 4.7,
    orders: 112,
    tags: ["شخصي", "مفاجآت", "هدايا"],
  },

  {
    name: "صناديق الخطوبة الراقية",
    description:
      "صناديق أنيقة لهدايا الخطوبة تجمع بين الرقي والفخامة",
    image: Khotoba,
    price: "من 220 درهم",
    features: [
      "تصميم راقي ومميز",
      "نقش الأسماء والتاريخ",
      "ألوان رومانسية",
      "مناسبة للمجوهرات",
      "تشطيب ممتاز",
      "تغليف فاخر",
    ],
    details: [
      "المقاسات: حسب الطلب",
      "الخامات: خشب، مخمل",
      "التخصيص: أسماء وتاريخ",
      "مدة الإنجاز: 5 إلى 10 أيام",
      "التوصيل: آمن",
      "الضمان: جودة عالية",
    ],
    color: "from-red-500 to-pink-600",
    icon: "💖",
    category: "خطوبة",
    rating: 4.8,
    orders: 53,
    tags: ["خطوبة", "رومانسي", "راقي"],
  },

{
  name: "صناديق حفلات التخرج",
  description:
    "صناديق مميزة للاحتفال بإنجازات التخرج وتخليد لحظة النجاح",
  image:
    "https://images.unsplash.com/photo-1627556704302-624286467c65?auto=format&fit=crop&w=800&q=80",
  price: "من 170 درهم",
  features: [
    "تصميم شبابي أنيق",
    "إمكانية نقش الاسم والشهادة",
    "ألوان عصرية",
    "مناسبة للهدايا التذكارية",
    "تشطيب ممتاز",
    "خامات قوية",
  ],
  details: [
    "المقاسات: متعددة",
    "الخامات: خشب وكرتون فاخر",
    "التخصيص: الاسم والسنة",
    "مدة الإنجاز: 4 إلى 8 أيام",
    "التوصيل: سريع",
    "الضمان: جودة مضمونة",
  ],
  color: "from-yellow-500 to-amber-600",
  icon: "🎓",
  category: "تخرج",
  rating: 4.6,
  orders: 41,
  tags: ["تخرج", "نجاح", "هدايا"],
},

{
  name: "صناديق المواليد والسبوع الفاخرة",
  description:
    "صناديق أنيقة لهدايا المواليد والسبوع تضيف لمسة فرح وبداية جميلة",
  image:
    "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
  price: "من 190 درهم",
  features: [
    "تصميم لطيف وناعم",
    "ألوان مناسبة للبنات والأولاد",
    "إمكانية كتابة اسم المولود",
    "خامات آمنة وعالية الجودة",
    "تشطيب فاخر",
    "تغليف أنيق",
  ],
  details: [
    "المقاسات: صغيرة ومتوسطة",
    "الخامات: خشب، قماش ناعم",
    "التخصيص: اسم وتاريخ الولادة",
    "مدة الإنجاز: 5 إلى 9 أيام",
    "التوصيل: محمي",
    "الضمان: جودة عالية",
  ],
  color: "from-sky-400 to-cyan-500",
  icon: "👶",
  category: "مواليد",
  rating: 4.9,
  orders: 77,
  tags: ["مواليد", "سبوع", "هدايا"],
},

];


  // دالة لعرض التفاصيل
  const handleShowDetails = (product) => {
    setSelectedProduct(product);
    document.body.style.overflow = "hidden";
  };

  // دالة لإغلاق التفاصيل
  const handleCloseDetails = () => {
    setSelectedProduct(null);
    document.body.style.overflow = "auto";
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const productCardVariants = {
    hidden: {
      opacity: 0,
      y: 80,
      scale: 0.9,
      rotateX: 45,
      rotateY: 10,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: "backOut",
        rotateX: {
          duration: 0.6,
          ease: "easeOut",
        },
        rotateY: {
          duration: 0.6,
          ease: "easeOut",
        },
      },
    }),
    hover: {
      scale: 1.05,
      y: -15,
      rotateX: 5,
      rotateY: 5,
      boxShadow: "0 30px 60px -12px rgba(245, 158, 11, 0.3)",
      transition: {
        duration: 0.4,
        ease: "easeInOut",
      },
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.15,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const priceTagVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: 0.3,
        ease: "backOut",
      },
    },
    hover: {
      scale: 1.1,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.3,
      },
    },
  };

  const featureItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        delay: index * 0.05,
        ease: "easeOut",
      },
    }),
    hover: {
      scale: 1.05,
      x: 5,
      transition: {
        duration: 0.2,
      },
    },
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      y: -3,
      boxShadow: "0 20px 40px rgba(245, 158, 11, 0.3)",
      transition: {
        duration: 0.3,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const backgroundParticleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (index) => ({
      opacity: 0.1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.05,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section
      id="products"
      className="min-h-screen py-12 md:py-24 bg-gradient-to-b from-white to-amber-50 relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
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
              backgroundColor:
                i % 4 === 0
                  ? "#fbbf24"
                  : i % 4 === 1
                  ? "#fb7185"
                  : i % 4 === 2
                  ? "#f59e0b"
                  : "#8b5cf6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: "blur(15px)",
            }}
          />
        ))}

        {/* Floating gift icons */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`gift-${i}`}
            variants={floatingVariants}
            animate={isInView ? "animate" : "hidden"}
            transition={{ delay: i * 0.5 }}
            className="absolute text-2xl md:text-4xl opacity-20 hidden md:block"
            style={{
              left: `${10 + i * 20}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            {["🎁", "🎀", "🎊", "🎉"][i % 4]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-12 md:mb-20"
        >
          <motion.h2
            variants={titleVariants}
            className="text-3xl md:text-5xl lg:text-6xl text-gray-900 mb-4 md:mb-6 px-4"
          >
            مجموعة منتجاتنا
          </motion.h2>

          <motion.div
            variants={titleVariants}
            className="h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 rounded-full mx-auto mb-6 md:mb-8"
            style={{ width: "150px" }}
          />

          <motion.p
            variants={titleVariants}
            className="text-lg md:text-2xl text-gray-600 px-4 md:px-0"
          >
            اختر من بين مجموعة واسعة من صناديق الهدايا الفاخرة
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-10 px-2 md:px-0"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={productCardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className="group bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-lg md:shadow-xl border border-amber-100 relative cursor-pointer"
            >
              {/* Product image with gradient overlay */}
              <div className="relative h-56 md:h-72 overflow-hidden">
                {/* Gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-0`}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.3 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Main image */}
                <motion.div
                  variants={imageVariants}
                  whileHover="hover"
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Price tag */}
                <motion.div
                  variants={priceTagVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="absolute bottom-3 md:bottom-4 right-3 md:right-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-3 py-2 md:px-4 md:py-3 rounded-full shadow-lg"
                >
                  <span className="text-sm md:text-lg font-medium">
                    {product.price}
                  </span>
                </motion.div>

                {/* Floating icon */}
                <motion.div
                  className="absolute top-3 md:top-4 left-3 md:left-4 text-xl md:text-3xl opacity-0 group-hover:opacity-100"
                  initial={{ y: 20, scale: 0 }}
                  whileHover={{ y: 0, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {product.icon || ["💒", "🎂", "💎", "🏢", "👶", "🕌"][index]}
                </motion.div>
              </div>

              {/* Product content */}
              <div className="p-4 md:p-6 lg:p-8">
                <motion.h3
                  className="text-xl md:text-2xl text-gray-900 mb-3 md:mb-4"
                  initial={{ opacity: 0.9 }}
                  whileHover={{ opacity: 1 }}
                >
                  {product.name}
                </motion.h3>

                <motion.p
                  className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {product.description}
                </motion.p>

                {/* Features list */}
                <motion.ul
                  className="space-y-2 md:space-y-3 mb-6 md:mb-8"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {product.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      custom={idx}
                      variants={featureItemVariants}
                      whileHover="hover"
                      className="flex items-center gap-2 md:gap-3 text-gray-700"
                    >
                      <motion.span
                        className="text-amber-600 text-lg md:text-xl"
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.2,
                        }}
                      >
                        ✓
                      </motion.span>
                      <span className="text-sm md:text-lg">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Order button */}
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => handleShowDetails(product)}
                  className="relative z-10 w-full py-3 md:py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full shadow-lg overflow-hidden"
                >
                  {/* Button hover effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${product.color} pointer-events-none`}
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10 text-base md:text-lg font-medium">
                    عرض التفاصيل
                  </span>
                </motion.button>
              </div>

              {/* Corner decorations */}
              <motion.div
                className="absolute top-2 md:top-4 right-2 md:right-4 text-amber-300 hidden md:block"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                ✦
              </motion.div>

              <motion.div
                className="absolute bottom-2 md:bottom-4 left-2 md:left-4 text-amber-300 hidden md:block"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 5,
                }}
              >
                ✦
              </motion.div>

              {/* Glow effect */}
              <motion.div
                className={`absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-transparent`}
                initial={{ boxShadow: "0 0 0px rgba(0,0,0,0)" }}
                whileHover={{
                  boxShadow: `0 0 20px rgba(251, 191, 36, 0.2), inset 0 0 10px rgba(251, 191, 36, 0.05)`,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12 md:mt-20 px-4"
        >
          <div className="inline-block relative">
            <motion.button
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0 20px 40px rgba(245, 158, 11, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 md:px-16 py-4 md:py-5 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white text-lg md:text-2xl rounded-full shadow-lg md:shadow-xl relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">تصفح جميع المنتجات</span>
            </motion.button>

            {/* Target icon */}
            <motion.div
              className="absolute -top-2 md:-top-4 -right-2 md:-right-4 text-xl md:text-3xl hidden md:block"
              animate={{
                rotate: 360,
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              🎯
            </motion.div>
          </div>
        </motion.div>

        {/* Animated decorative line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full mt-12 md:mt-16 mx-4 md:mx-0"
        />
      </div>

      {/* نافذة التفاصيل */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-2 sm:p-4 bg-black bg-opacity-70 overflow-y-auto"
          onClick={handleCloseDetails}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="bg-white rounded-2xl md:rounded-3xl max-w-4xl w-full my-4 md:my-0 max-h-[calc(100vh-2rem)] md:max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative">
              <div
                className={`h-40 md:h-64 bg-gradient-to-r ${selectedProduct.color} relative overflow-hidden`}
              >
                <ImageWithFallback
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover opacity-90"
                />

                {/* Close button */}
                <button
                  onClick={handleCloseDetails}
                  className="absolute top-3 md:top-4 left-3 md:left-4 bg-white p-2 md:p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors text-gray-700 font-bold text-lg md:text-xl w-10 h-10 md:w-10 md:h-10 flex items-center justify-center"
                >
                  ✕
                </button>

                {/* Product name overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 md:p-6">
                  <h2 className="text-xl md:text-4xl font-bold text-white mb-1 md:mb-2">
                    {selectedProduct.name}
                  </h2>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <span className="text-lg md:text-2xl font-bold text-amber-300">
                      {selectedProduct.price}
                    </span>
                    {selectedProduct.rating && (
                      <span className="bg-white text-amber-600 px-2 py-1 rounded-full flex items-center gap-1 text-sm md:text-base w-fit">
                        ⭐ {selectedProduct.rating} (
                        {selectedProduct.orders || 0}+ طلبات)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 md:p-8 overflow-y-auto h-[calc(100vh-12rem)] md:h-auto md:max-h-[calc(90vh-12rem)]">
              <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Left column - Description & Features */}
                <div className="space-y-4 md:space-y-0">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">
                      الوصف
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">
                      المميزات الرئيسية
                    </h3>
                    <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                      {selectedProduct.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 md:gap-3"
                        >
                          <span className="text-amber-600 mt-0.5 md:mt-1 text-sm md:text-base">
                            ✓
                          </span>
                          <span className="text-sm md:text-base text-gray-700 flex-1">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedProduct.category && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base text-gray-500">
                        الفئة:
                      </span>
                      <span className="bg-amber-100 text-amber-800 px-2 md:px-3 py-1 rounded-full text-sm md:text-base">
                        {selectedProduct.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right column - Additional Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">
                      تفاصيل إضافية
                    </h3>
                    <div className="bg-gray-50 rounded-xl md:rounded-2xl p-4 md:p-6">
                      <ul className="space-y-3 md:space-y-4">
                        {selectedProduct.details?.map((detail, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 md:gap-3 pb-3 md:pb-4 border-b border-gray-200 last:border-0"
                          >
                            <span className="bg-white p-1.5 md:p-2 rounded-lg shadow-sm text-sm md:text-base">
                              {["📦", "📏", "🎨", "⏱️", "🚚", "✅"][idx % 6]}
                            </span>
                            <span className="text-sm md:text-base text-gray-700 flex-1">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="space-y-3 md:space-y-4">
                 
                    <button
                      onClick={() => {
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                          setSelectedProduct(null)
                          document.body.style.overflow = "auto";
                      }}
                      className=" cursor-pointer w-full py-3 md:py-4 border-2 border-amber-600 text-amber-600 rounded-lg md:rounded-xl font-bold text-base md:text-lg hover:bg-amber-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>💬</span>
                      <span>استشارة مجانية</span>
                    </button>
                    <button
                      onClick={handleCloseDetails}
                      className="cursor-pointer w-full py-3 md:py-4 border border-gray-300 text-gray-700 rounded-lg md:rounded-xl font-bold text-base md:text-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <span>↩️</span>
                      <span>العودة للمنتجات</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
