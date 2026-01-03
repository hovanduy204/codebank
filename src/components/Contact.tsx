"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    service: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Tương đương với once: true
        }
      },
      { threshold: 0.2 } // Sử dụng threshold trực tiếp trong IntersectionObserver
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Lấy dữ liệu từ i18n
  const services = t("Contact.form.services", {
    returnObjects: true,
  }) as string[];
  const contactInfo = t("Contact.info.items", {
    returnObjects: true,
  }) as Array<{ icon: string; title: string; content: string }>;
  const workingHours = t("Contact.workingHours.items", {
    returnObjects: true,
  }) as string[];
  const socialItems = t("Contact.social.items", {
    returnObjects: true,
  }) as Array<{ icon: string; label: string }>;

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          message: "",
          service: "",
        });
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 3000);
      } else {
        const error = await response.json();
        alert(error.error || t("Contact.form.errorMessage"));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(t("Contact.form.errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const animationVariants = {
    section: {
      initial: { opacity: 0, y: 50 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
      },
    },
    header: {
      initial: { opacity: 0, y: 30 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
      },
    },
    formContainer: {
      initial: { opacity: 0, x: -50, scale: 0.95 },
      animate: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.2 },
      },
    },
    formInput: {
      initial: { opacity: 0, y: 20 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      },
    },
    successMessage: {
      initial: { opacity: 0, scale: 0.8, y: 20 },
      animate: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1],
          type: "spring",
          stiffness: 100,
        },
      },
      exit: {
        opacity: 0,
        scale: 0.8,
        y: -20,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
      },
    },
    contactInfoContainer: {
      initial: { opacity: 0, x: 50, scale: 0.95 },
      animate: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.4 },
      },
    },
    contactInfoItem: {
      initial: { opacity: 0, x: 20, scale: 0.9 },
      animate: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      },
    },
    workingHours: {
      initial: { opacity: 0, y: 30, filter: "blur(4px)" },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.6 },
      },
    },
    socialMedia: {
      initial: { opacity: 0, y: 30, filter: "blur(4px)" },
      animate: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.8 },
      },
    },
    button: {
      whileHover: {
        scale: 1.05,
        boxShadow: "0 10px 20px rgba(59, 130, 246, 0.3)",
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
      },
      whileTap: { scale: 0.95 },
    },
    socialButton: {
      whileHover: {
        scale: 1.2,
        rotate: 8,
        boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
      },
      whileTap: { scale: 0.9 },
    },
  } as const;

  return (
    <motion.section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-gray-100"
      initial="initial"
      animate={isVisible ? "animate" : "initial"}
      variants={animationVariants.section}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="initial"
          animate={isVisible ? "animate" : "initial"}
          variants={animationVariants.header}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            {t("Contact.title")}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t("Contact.subtitle")}
          </p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={animationVariants.formContainer}
            initial="initial"
            animate={isVisible ? "animate" : "initial"}
            className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t("Contact.form.title")}
            </h3>
            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  key="success"
                  variants={animationVariants.successMessage}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="text-center py-12"
                >
                  <motion.div
                    className="text-6xl mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 360] }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  >
                    ✅
                  </motion.div>
                  <h4 className="text-2xl font-bold text-green-600 mb-2">
                    {t("Contact.form.successTitle")}
                  </h4>
                  <p className="text-gray-600">
                    {t("Contact.form.successMessage")}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      variants={animationVariants.formInput}
                      initial="initial"
                      animate={isVisible ? "animate" : "initial"}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("Contact.form.fields.name")}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 text-gray-900 font-medium"
                        placeholder={t("Contact.form.placeholders.name")}
                      />
                    </motion.div>
                    <motion.div
                      variants={animationVariants.formInput}
                      initial="initial"
                      animate={isVisible ? "animate" : "initial"}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("Contact.form.fields.email")}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 text-gray-900 font-medium"
                        placeholder={t("Contact.form.placeholders.email")}
                      />
                    </motion.div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      variants={animationVariants.formInput}
                      initial="initial"
                      animate={isVisible ? "animate" : "initial"}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("Contact.form.fields.phone")}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 text-gray-900 font-medium"
                        placeholder={t("Contact.form.placeholders.phone")}
                      />
                    </motion.div>
                    <motion.div
                      variants={animationVariants.formInput}
                      initial="initial"
                      animate={isVisible ? "animate" : "initial"}
                    >
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("Contact.form.fields.company")}
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 text-gray-900 font-medium"
                        placeholder={t("Contact.form.placeholders.company")}
                      />
                    </motion.div>
                  </div>
                  <motion.div
                    variants={animationVariants.formInput}
                    initial="initial"
                    animate={isVisible ? "animate" : "initial"}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("Contact.form.fields.service")}
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 font-medium"
                    >
                      <option value="">
                        {t("Contact.form.placeholders.service")}
                      </option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                  <motion.div
                    variants={animationVariants.formInput}
                    initial="initial"
                    animate={isVisible ? "animate" : "initial"}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t("Contact.form.fields.message")}
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none placeholder:text-gray-400 text-gray-900 font-medium"
                      placeholder={t("Contact.form.placeholders.message")}
                    ></textarea>
                  </motion.div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    variants={animationVariants.button}
                    whileHover="whileHover"
                    whileTap="whileTap"
                    className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all duration-300 relative overflow-hidden cursor-pointer ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600"
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <motion.div
                          className="rounded-full h-5 w-5 border-b-2 border-white mr-2"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        {t("Contact.form.submitting")}
                      </div>
                    ) : (
                      <span className="relative z-10">
                        {t("Contact.form.submit")}
                      </span>
                    )}
                    {!isSubmitting && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                      />
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
          {/* Contact Information */}
          <motion.div
            variants={animationVariants.contactInfoContainer}
            initial="initial"
            animate={isVisible ? "animate" : "initial"}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t("Contact.info.title")}
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    variants={animationVariants.contactInfoItem}
                    initial="initial"
                    animate={isVisible ? "animate" : "initial"}
                    transition={{ delay: index * 0.15 }}
                    className="flex items-start"
                  >
                    <motion.div
                      className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4 shadow-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <span className="text-xl">{info.icon}</span>
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {info.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {info.content}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              variants={animationVariants.workingHours}
              initial="initial"
              animate={isVisible ? "animate" : "initial"}
              className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-lg"
            >
              <div className="text-center">
                <motion.div
                  className="text-4xl mb-4"
                  initial={{ scale: 0 }}
                  animate={
                    isVisible ? { scale: 1, rotate: [0, 360] } : { scale: 0 }
                  }
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  🕒
                </motion.div>
                <h4 className="text-xl font-bold mb-4">
                  {t("Contact.workingHours.title")}
                </h4>
                <div className="space-y-2 text-blue-100">
                  {workingHours.map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={animationVariants.socialMedia}
              initial="initial"
              animate={isVisible ? "animate" : "initial"}
              className="bg-white rounded-3xl shadow-lg p-6"
            >
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                {t("Contact.social.title")}
              </h4>
              <div className="flex space-x-4">
                {socialItems.map((social, index) => (
                  <motion.button
                    key={index}
                    variants={animationVariants.socialButton}
                    whileHover="whileHover"
                    whileTap="whileTap"
                    className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 transition-colors duration-300 shadow-sm cursor-pointer"
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
