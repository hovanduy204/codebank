"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";

export default function Footer() {
  const { t } = useTranslation();
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true, // Trigger animation only once
    // Removed threshold to avoid type error; adjust if needed based on Framer Motion version
  });

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const socialIconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: {
        duration: 0.2,
      },
    },
  };

  // Lấy dữ liệu từ i18n
  const companyLinks = t("Footer.company.links", {
    returnObjects: true,
  }) as Array<{ name: string; href: string }>;
  const servicesLinks = t("Footer.services.links", {
    returnObjects: true,
  }) as Array<{ name: string; href: string }>;
  const supportLinks = t("Footer.support.links", {
    returnObjects: true,
  }) as Array<{ name: string; href: string }>;
  const legalLinks = t("Footer.legal.links", { returnObjects: true }) as Array<{
    name: string;
    href: string;
  }>;
  const socialLinks = t("Footer.social.links", {
    returnObjects: true,
  }) as Array<{ name: string; icon: string; href: string }>;

  return (
    <footer className="bg-gray-900 text-white" ref={ref}>
      {/* Main Footer */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <motion.div
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center mr-4"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/logos/CB.png"
                  alt="Your Logo"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.h3
                className="text-2xl font-bold"
                variants={itemVariants}
              >
                {t("Footer.companyName")}
              </motion.h3>
            </div>
            <motion.p
              className="text-gray-300 mb-6 leading-relaxed"
              variants={itemVariants}
            >
              {t("Footer.companyDesc")}
            </motion.p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                  title={social.name}
                  variants={socialIconVariants}
                  whileHover="hover"
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">
              {t("Footer.company.title")}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">
              {t("Footer.services.title")}
            </h4>
            <ul className="space-y-3">
              {servicesLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-6">
              {t("Footer.support.title")}
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          className="mt-12 pt-8 border-t border-gray-800"
          variants={itemVariants}
        >
          <div className="max-w-md">
            <h4 className="text-lg font-semibold mb-4">
              {t("Footer.newsletter.title")}
            </h4>
            <motion.p
              className="text-gray-300 mb-4"
              variants={itemVariants}
            >
              {t("Footer.newsletter.desc")}
            </motion.p>
            <motion.div
              className="flex"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <input
                type="email"
                placeholder={t("Footer.newsletter.placeholder")}
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              />
              <motion.button
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-r-lg hover:bg-blue-700 transition-colors duration-300 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t("Footer.newsletter.button")}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Footer */}
      <motion.div
        className="border-t border-gray-800"
        variants={itemVariants}
        initial="hidden"
        animate={controls}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              className="text-gray-300 text-sm mb-4 md:mb-0"
              variants={itemVariants}
            >
              {t("Footer.copyright", { year: currentYear ?? "" })}
            </motion.div>
            <motion.div
              className="flex space-x-6 text-sm"
              variants={containerVariants}
            >
              {legalLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                  variants={itemVariants}
                >
                  {link.name}
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Back to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-110 cursor-pointer"
        title={t("Footer.backToTop")}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.2, rotate: 360 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.4 }}
      >
        <span className="text-xl">↑</span>
      </motion.button>
    </footer>
  );
}