import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

export function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    occasion: "",
    message: ""
  });
  const [errors, setErrors] = useState({});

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: "backOut"
      }
    }),
    hover: {
      y: -5,
      scale: 1.02,
      boxShadow: "0 25px 50px -12px rgba(245, 158, 11, 0.25)",
      transition: {
        duration: 0.3
      }
    }
  };

  const inputVariants = {
    focus: {
      scale: 1.02,
      borderColor: "#f59e0b",
      boxShadow: "0 0 0 3px rgba(245, 158, 11, 0.1)",
      transition: {
        duration: 0.2
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      y: -3,
      boxShadow: "0 20px 40px rgba(245, 158, 11, 0.3)",
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.95
    },
    loading: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.5,
        repeat: Infinity
      }
    }
  };

  const successVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    }
  };

  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: {
        duration: 0.5
      }
    }
  };

  const mapVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.3
      }
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "الاسم مطلوب";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "البريد الإلكتروني غير صحيح";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "رقم الهاتف مطلوب";
    }
    
    if (!formData.occasion) {
      newErrors.occasion = "المناسبة مطلوبة";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "الرسالة مطلوبة";
    }
    
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Remove error when typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    setErrors({});

    try {
      // Formspree endpoint - استبدل xqkqpppd بـ Form ID الخاص بك
      const response = await fetch("https://formspree.io/f/mlgrbrpb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          occasion: formData.occasion,
          message: formData.message,
          _subject: `طلب جديد - ${formData.occasion} - من ${formData.name}`,
          _replyto: formData.email,
          _to: "agyboite@gmail.com"
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          occasion: "",
          message: ""
        });
        
        // Reset form reference
        if (formRef.current) {
          (formRef.current as HTMLFormElement).reset();
        }
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "فشل في الإرسال");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setErrors({ 
        submit: "حدث خطأ أثناء إرسال النموذج. الرجاء المحاولة مرة أخرى أو التواصل عبر الهاتف." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: "📞",
      title: "الهاتف",
      content: [
        "+212 063-766-9636",
        "+212 066-155-7875"
      ]
    },
    {
      icon: "✉️",
      title: "البريد الإلكتروني",
      content: [
        "agyboite@gmail.com",
      ]
    },
    {
      icon: "📍",
      title: "العنوان",
      content: [
        "المملكة المغربية",
        "  مراكش – جليز",
        "  قرب شارع محمد الخامس"
      ]
    },
    {
      icon: "🕐",
      title: "ساعات العمل",
      content: [
        "الإثنين - السبت : 9:00 ص - 21:00 م",
        "الأحد : 10:00 ص - 21:00 م"
      ]
    }
  ];

  const socialMedia = [
    { 
      icon: <FaWhatsapp className="text-4xl" />, 
      label: "واتساب", 
      href: "https://wa.me/212783129307?text=Salam%20bghit%20n3rf%20ktar%203la%20lproduit%20dyalek" 
    },
    { 
      icon: <FaFacebook className="text-4xl" />, 
      label: "فيسبوك", 
      href: "https://www.facebook.com/profile.php?id=61585426478053&mibextid=rS40aB7S9Ucbxw6v" 
    },
    { 
      icon: <FaInstagram className="text-4xl" />, 
      label: "إنستغرام", 
      href: "https://www.instagram.com/agy_boite?igsh=MWt4MmRvc2U1cDBpbA==" 
    },
    { 
      icon: <SiTiktok className="text-4xl" />, 
      label: "تيك توك", 
      href: "https://www.tiktok.com/@agy.boite?_r=1&_t=ZS-92NmausiO2s" 
    },
  ];

  const occasions = [
    { value: "", label: "اختر المناسبة" },
    { value: "صناديق الزفاف الفاخرة" , label: "زفاف" },
    { value: "صناديف الخطوبة الراقية", label: "صناديف الخطوبة الراقية" },
    { value: "صناديف المناسبات الدينية", label:"صناديف المناسبات الدينية" },
    { value:"صناديق المناسبات الشخصية", label: " صناديق المناسبات الشخصية" },
    { value: "صناديق حفلات التخرج", label: "صناديق حفلات التخرج" },
    { value: " صناديق المواليد والسبوع الفاخرة", label: " صناديق المواليد والسبوع الفاخرة" },
    { value: "أخرى", label: "أخرى" }
  ];

  return (
    <section 
      ref={sectionRef}
      id="contact" 
      className="py-24 bg-gradient-to-b from-amber-50 to-white relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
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
              opacity: [0, 0.1, 0],
              scale: [0, 1, 0],
              x: Math.random() * 1200 - 600,
              y: Math.random() * 1200 - 600
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear"
            }}
            style={{
              width: `${Math.random() * 40 + 10}px`,
              height: `${Math.random() * 40 + 10}px`,
              backgroundColor: i % 2 === 0 ? '#fbbf24' : '#fb7185',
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
          className="text-center mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-5xl md:text-6xl text-gray-900 mb-6"
          >
            تواصل معنا
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-2xl text-gray-600"
          >
            نحن هنا لمساعدتك في اختيار الهدية المثالية
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {/* Contact Form */}
          <motion.div
            variants={cardVariants}
            custom={0}
            className="bg-white p-10 rounded-3xl shadow-xl border border-amber-100 relative overflow-hidden"
          >
            {/* Form background animation */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-amber-50/50 to-rose-50/50"
              initial={{ x: "-100%" }}
              whileInView={{ x: "0%" }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                variants={itemVariants}
                className="text-3xl text-gray-900 mb-8"
              >
                أرسل لنا رسالة
              </motion.h3>
              
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Name field */}
                <motion.div variants={itemVariants} custom={0}>
                  <label htmlFor="name" className="block text-lg text-gray-700 mb-3">
                    الاسم الكامل
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-all ${
                      errors.name ? "border-red-500" : "border-amber-200"
                    }`}
                    placeholder="أدخل اسمك الكامل"
                    whileFocus="focus"
                    variants={inputVariants}
                  />
                  {errors.name && (
                    <p className="mt-2 text-red-500 text-sm">{errors.name}</p>
                  )}
                </motion.div>

                {/* Email field */}
                <motion.div variants={itemVariants} custom={1}>
                  <label htmlFor="email" className="block text-lg text-gray-700 mb-3">
                    البريد الإلكتروني
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-all ${
                      errors.email ? "border-red-500" : "border-amber-200"
                    }`}
                    placeholder="example@email.com"
                    whileFocus="focus"
                    variants={inputVariants}
                  />
                  {errors.email && (
                    <p className="mt-2 text-red-500 text-sm">{errors.email}</p>
                  )}
                </motion.div>

                {/* Phone field */}
                <motion.div variants={itemVariants} custom={2}>
                  <label htmlFor="phone" className="block text-lg text-gray-700 mb-3">
                    رقم الهاتف
                  </label>
                  <motion.input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-all ${
                      errors.phone ? "border-red-500" : "border-amber-200"
                    }`}
                    placeholder="+212 XX XXX XXXX"
                    whileFocus="focus"
                    variants={inputVariants}
                  />
                  {errors.phone && (
                    <p className="mt-2 text-red-500 text-sm">{errors.phone}</p>
                  )}
                </motion.div>

                {/* Occasion field */}
                <motion.div variants={itemVariants} custom={3}>
                  <label htmlFor="occasion" className="block text-lg text-gray-700 mb-3">
                    نوع المناسبة
                  </label>
                  <motion.select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:outline-none transition-all bg-white ${
                      errors.occasion ? "border-red-500" : "border-amber-200"
                    }`}
                    whileFocus="focus"
                    variants={inputVariants}
                  >
                    {occasions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </motion.select>
                  {errors.occasion && (
                    <p className="mt-2 text-red-500 text-sm">{errors.occasion}</p>
                  )}
                </motion.div>

                {/* Message field */}
                <motion.div variants={itemVariants} custom={4}>
                  <label htmlFor="message" className="block text-lg text-gray-700 mb-3">
                    تفاصيل الطلب
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 border-2 rounded-2xl focus:outline-none resize-none transition-all ${
                      errors.message ? "border-red-500" : "border-amber-200"
                    }`}
                    placeholder="أخبرنا عن متطلباتك وتفضيلاتك..."
                    whileFocus="focus"
                    variants={inputVariants}
                  />
                  {errors.message && (
                    <p className="mt-2 text-red-500 text-sm">{errors.message}</p>
                  )}
                </motion.div>

                {/* Submit button */}
                <motion.div variants={itemVariants} custom={5}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    variants={buttonVariants}
                    initial="initial"
                    whileHover={isSubmitting ? "loading" : "hover"}
                    whileTap="tap"
                    animate={isSubmitting ? "loading" : ""}
                    className="w-full py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xl rounded-2xl shadow-lg relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10">
                      {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.button>

                  {/* Error message */}
                  {errors.submit && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-2xl text-center"
                    >
                      ❌ {errors.submit}
                    </motion.div>
                  )}

                  {/* Success message */}
                  {isSubmitted && (
                    <motion.div
                      variants={successVariants}
                      initial="hidden"
                      animate="visible"
                      className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-2xl text-center"
                    >
                      ✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا على {formData.email}
                    </motion.div>
                  )}
                </motion.div>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <div className="space-y-8">
            {contactCards.map((card, index) => (
              <motion.div
                key={index}
                custom={index + 1}
                variants={cardVariants}
                whileHover="hover"
                className={`bg-gradient-to-br from-amber-50 to-rose-50 p-10 rounded-3xl shadow-lg border border-amber-100 relative overflow-hidden ${
                  card.title === "العنوان" ? "!p-0" : ""
                }`}
              >
                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-100/50 to-rose-100/50"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.5 }}
                />
                
                <div className="relative z-10">
                  {card.title === "العنوان" ? (
                    <div className="flex flex-col items-center justify-start gap-6 p-6">
                      <div className="flex items-start gap-6 w-full">
                        <motion.div 
                          className="md:text-5xl text-2xl"
                          animate={{
                            y: [0, -5, 0],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          {card.icon}
                        </motion.div>
                        <div>
                          <h3 className="md:text-2xl text-lg text-gray-900 mb-4">
                            {card.title}
                          </h3>
                          {card.content.map((line, i) => (
                            <p key={i} className="md:text-xl text-sm text-gray-600">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                      
                      <motion.div
                        variants={mapVariants}
                        initial="hidden"
                        whileInView="visible"
                        whileHover="hover"
                        viewport={{ once: true }}
                        className="w-full overflow-hidden rounded-3xl"
                      >
                        <iframe
                          src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3396.3671335335607!2d-7.99269!3d31.651173999999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDM5JzA0LjIiTiA3wrA1OSczMy43Ilc!5e0!3m2!1sen!2sma!4v1766743892612!5m2!1sen!2sma"
                          width="100%"
                          height="300"
                          style={{ border: 0 }}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="موقع AGY على الخريطة"
                        />
                      </motion.div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-6">
                      <motion.div 
                        className="md:text-5xl text-3xl"
                        animate={{
                          y: [0, -5, 0],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2
                        }}
                      >
                        {card.icon}
                      </motion.div>
                      <div>
                        <h3 className="md:text-2xl text-lg text-gray-900 mb-4">
                          {card.title}
                        </h3>
                        {card.content.map((line, i) => (
                          <p 
                            key={i} 
                            className={`md:text-xl text-sm ${i === 0 ? 'mb-2' : ''} text-gray-600`}
                            dir={card.title === "الهاتف" || card.title === "البريد الإلكتروني" ? "ltr" : "rtl"}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social Media Card */}
            <motion.div
              custom={5}
              variants={cardVariants}
              whileHover="hover"
              className="bg-gradient-to-r from-amber-600 to-amber-700 p-10 rounded-3xl shadow-xl text-white text-center relative overflow-hidden"
            >
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% auto" }}
              />
              
              <div className="relative z-10">
                <h3 className="text-2xl mb-6">
                  متابعنا على وسائل التواصل
                </h3>
                <div className="flex justify-center gap-8">
                  {socialMedia.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={socialIconVariants}
                      whileHover="hover"
                      className="text-4xl hover:text-amber-200 transition-colors cursor-pointer flex flex-col items-center gap-2"
                      aria-label={social.label}
                    >
                      <span>{social.icon}</span>
                      <span className="text-sm opacity-75">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated decorative element at bottom */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full mt-16"
        />
      </div>

      {/* Floating envelope animation */}
      <motion.div
        initial={{ opacity: 0, x: -100, y: -100 }}
        animate={{ 
          opacity: 0.3,
          x: [0, 100, 0],
          y: [0, 50, 0],
          rotate: [0, 10, -10, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-10 text-6xl"
      >
        ✉️
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 100, y: 100 }}
        animate={{ 
          opacity: 0.3,
          x: [0, -100, 0],
          y: [0, -50, 0],
          rotate: [0, -10, 10, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-20 right-10 text-5xl"
      >
        📱
      </motion.div>
    </section>
  );
}