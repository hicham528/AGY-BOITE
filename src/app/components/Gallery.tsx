import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

import Aide from "../../assets/المناسبات الشخصية 3.png";
import Kourane from "../../assets/المناسبات الدينية 3.png";
import Mariage from "../../assets/صندوق الزواج.png";
import Khotoba from "../../assets/صندوق الخطوبة.png";
export function Gallery() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("الكل");

  const images = [
    {
      url: Mariage,
      title: "صندوق فاخر للزفاف",
      category: "زفاف",
    },
    {
      url: Khotoba,
      title: "تصميم أنيق للخطوبة",
      category: "خطوبة",
    },
    {
      url: Kourane,
      title: "صندوق القرآن الكريم الفاخر",
      category: "صناديق المناسبات الدينية",
    },

    {
      url: Aide,
      title: "صندوق هدايا الأعياد",
      category: "الأعياد والمناسبات",
    },

    {
      url: "https://images.unsplash.com/photo-1763256614589-199db7a3bd51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcHJlc2VudHN8ZW58MXx8fHwxNzY2MTYyMzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "تصميم كلاسيكي",
      category: "حفلات التخرج",
    },
    {
      url: "https://images.unsplash.com/photo-1544654187-454deb2b423e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwd3JhcHBpbmd8ZW58MXx8fHwxNzY2MTYyMzUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "صناديق المواليد والسبوع ",
      category: "صناديق المواليد والسبوع الفاخرة",
    },
  ];
  const categories = [
    "الكل",
    "زفاف",
    "خطوبة",
    "الأعياد والمناسبات",
    "صناديق المناسبات الدينية",
    "حفلات التخرج",
    "صناديق المواليد والسبوع الفاخرة",
  ];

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

  const galleryItemVariants = {
    hidden: {
      opacity: 0,
      y: 80,
      scale: 0.8,
      rotateY: 90,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: "backOut",
        rotateY: {
          duration: 0.6,
          ease: "easeOut",
        },
      },
    }),
    hover: {
      scale: 1.05,
      y: -10,
      rotateY: 5,
      boxShadow: "0 25px 50px -12px rgba(245, 158, 11, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const categoryVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (delay: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        delay: delay,
        ease: "backOut",
      },
    }),
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const lightboxVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "backOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  const handleImageClick = (index: number) => {
    setSelectedImage(index);
  };

  const handleCloseLightbox = () => {
    setSelectedImage(null);
  };

  const filteredImages =
    activeCategory === "الكل"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <>
      <section
        ref={sectionRef}
        id="gallery"
        className="py-24 bg-white relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              initial={{
                opacity: 0,
                scale: 0,
                x: Math.random() * 1200 - 600,
                y: Math.random() * 1200 - 600,
              }}
              animate={{
                opacity: [0, 0.03, 0],
                scale: [0, 1, 0],
                x: Math.random() * 1200 - 600,
                y: Math.random() * 1200 - 600,
              }}
              transition={{
                duration: Math.random() * 6 + 4,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "linear",
              }}
              style={{
                width: `${Math.random() * 25 + 5}px`,
                height: `${Math.random() * 25 + 5}px`,
                backgroundColor:
                  i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#fb7185" : "#f59e0b",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: "blur(15px)",
              }}
            />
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
              معرض أعمالنا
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
              استعرض بعض من أجمل تصاميمنا
            </motion.p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                custom={index}
                variants={categoryVariants}
                onClick={() => setActiveCategory(category)}
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#f59e0b",
                  color: "#ffffff",
                }}
                whileTap={{ scale: 0.95 }}
                className={`md:text-xl text-sm px-6 py-3 cursor-pointer rounded-full transition-all duration-300 text-lg
      ${
        activeCategory === category
          ? "bg-amber-500 text-white"
          : "bg-amber-100 text-amber-800 hover:bg-amber-200"
      }
    `}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={galleryItemVariants}
                whileHover="hover"
                className="group relative h-80 rounded-3xl overflow-hidden shadow-lg cursor-pointer"
                onClick={() => handleImageClick(index)}
              >
                {/* Main image */}
                <motion.div
                  variants={imageVariants}
                  whileHover="hover"
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Gradient overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />

                {/* Content overlay */}
                <motion.div
                  variants={overlayVariants}
                  initial="hidden"
                  whileHover="visible"
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100"
                >
                  <motion.div
                    className="text-white text-3xl mb-4"
                    variants={floatingVariants}
                    animate={isInView ? "animate" : "hidden"}
                  >
                    👁️
                  </motion.div>

                  <motion.h3
                    className="text-white text-2xl font-bold mb-2 text-center"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {image.title}
                  </motion.h3>

                  <motion.span
                    className="px-4 py-1 bg-amber-500 text-white rounded-full text-sm"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {image.category}
                  </motion.span>
                </motion.div>

                {/* Corner decoration */}
                <motion.div
                  className="absolute top-4 right-4 text-white opacity-0 group-hover:opacity-100"
                  initial={{ rotate: -90, scale: 0 }}
                  whileHover={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  ✦
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100"
                  initial={{ rotate: 90, scale: 0 }}
                  whileHover={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  ✦
                </motion.div>

                {/* Click indicator */}
                <motion.div
                  className="absolute top-4 left-4 text-white bg-black/30 px-3 py-1 rounded-full text-sm opacity-0 group-hover:opacity-100"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                >
                  انقر للتكبير
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Animated decorative line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "100%", opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full mt-16"
          />
        </div>

        {/* Floating gift icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.2 } : {}}
          transition={{ delay: 1 }}
          className="absolute top-20 left-10 text-4xl"
        >
          <motion.div
            variants={floatingVariants}
            animate={isInView ? "animate" : "hidden"}
            transition={{ delay: 0.5 }}
          >
            🎁
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.2 } : {}}
          transition={{ delay: 1.2 }}
          className="absolute bottom-40 right-10 text-3xl"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, -10, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            🎨
          </motion.div>
        </motion.div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={handleCloseLightbox}
        >
          <motion.div
            variants={lightboxVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative max-w-4xl max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.2, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 left-4 bg-white/20 text-white p-2 rounded-full z-10"
              onClick={handleCloseLightbox}
            >
              ✕
            </motion.button>

            <ImageWithFallback
              src={filteredImages[selectedImage].url}
              alt={filteredImages[selectedImage].title}
              className="rounded-2xl w-full h-auto max-h-[70vh] object-contain"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl"
            >
              <h3 className="text-white text-2xl font-bold mb-2">
               {filteredImages[selectedImage].title}
              </h3>
              <p className="text-amber-300">  {filteredImages[selectedImage].category}</p>
            </motion.div>

            {/* Navigation buttons */}
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/20 text-white p-3 rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage((prev) =>
                  prev !== null
                    ? (prev - 1 + filteredImages.length) % filteredImages.length
                    : null
                );
              }}
            >
              ←
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/20 text-white p-3 rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage((prev) =>
                  prev !== null ? (prev + 1) % filteredImages.length : null
                );
              }}
            >
              →
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
