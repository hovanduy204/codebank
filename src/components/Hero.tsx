"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const animationVariants = {
  background: {
    initial: { opacity: 0, scale: 1.1, filter: "blur(8px)" },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 1.5, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      filter: "blur(4px)",
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
    },
  },
  content: {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.4,
      },
    },
    exit: {
      opacity: 0,
      y: -30,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  },
  title: {
    initial: { opacity: 0, y: 40, filter: "blur(12px)" },
    animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.5,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      filter: "blur(6px)",
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  },
  description: {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.7,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
  },
  button: {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.9,
      },
    },
  },
} as const;

interface BannerContentProps {
  banner: Banner;
  index: number;
  getLocalized: (text: LocalizedText | string) => string;
}

const BannerContent = ({ banner, index, getLocalized }: BannerContentProps) => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <motion.h2
        key={`title-${index}`}
        variants={animationVariants.title}
        initial="initial"
        animate="animate"
        exit="exit"
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg"
      >
        {getLocalized(banner.title)}
      </motion.h2>
      <motion.p
        key={`desc-${index}`}
        variants={animationVariants.description}
        initial="initial"
        animate="animate"
        exit="exit"
        className="text-base sm:text-lg md:text-xl text-gray-100/90 max-w-3xl leading-relaxed px-6"
      >
        {getLocalized(banner.description)}
      </motion.p>
    </div>
  );
};

interface LocalizedText {
  vi: string;
  en: string;
}

interface Banner {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  backgroundImage: string;
  order: number;
  active: boolean;
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch banners from API
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch('/api/banners');
        if (res.ok) {
          const data = await res.json();
          setBanners(data.banners || []);
        } else {
          // Fallback to locale if API fails
          const localeBanners = t("Hero.banners", { returnObjects: true }) as Array<{
            title: string;
            description: string;
            backgroundImage: string;
          }>;
          // Convert locale format to API format
          const convertedBanners = localeBanners.map((b, idx) => ({
            id: `locale-${idx}`,
            title: { vi: b.title, en: b.title },
            description: { vi: b.description, en: b.description },
            backgroundImage: b.backgroundImage,
            order: idx + 1,
            active: true,
          }));
          setBanners(convertedBanners);
        }
      } catch (error) {
        console.error('Error fetching banners:', error);
        // Fallback to locale
        const localeBanners = t("Hero.banners", { returnObjects: true }) as Array<{
          title: string;
          description: string;
          backgroundImage: string;
        }>;
        const convertedBanners = localeBanners.map((b, idx) => ({
          id: `locale-${idx}`,
          title: { vi: b.title, en: b.title },
          description: { vi: b.description, en: b.description },
          backgroundImage: b.backgroundImage,
          order: idx + 1,
          active: true,
        }));
        setBanners(convertedBanners);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBanners();
  }, [t]);

  // Helper function to get localized text
  const getLocalized = (text: LocalizedText | string): string => {
    if (typeof text === 'string') return text;
    return text[i18n.language as 'vi' | 'en'] || text.vi;
  };

  useEffect(() => {
    if (banners.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % banners.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [banners.length]);

  // Don't render if no banners
  if (isLoading || banners.length === 0) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </section>
    );
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
        body {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, sans-serif;
        }
      `}</style>

      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${currentBannerIndex}`}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${banners[currentBannerIndex]?.backgroundImage || ''})`,
          }}
          variants={animationVariants.background}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-indigo-950/60 to-blue-950/70" />
        </motion.div>
      </AnimatePresence>
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="min-h-[300px] sm:min-h-[340px] md:min-h-[380px] flex items-center justify-center mb-14">
          <AnimatePresence mode="wait">
            {banners[currentBannerIndex] && (
              <BannerContent
                key={`content-${currentBannerIndex}`}
                banner={banners[currentBannerIndex]}
                index={currentBannerIndex}
                getLocalized={getLocalized}
              />
            )}
          </AnimatePresence>
        </div>
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          variants={animationVariants.button}
          initial="initial"
          animate="animate"
        >
          <motion.button
            className="relative px-12 py-4 bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-lg font-semibold rounded-full shadow-2xl backdrop-blur-md overflow-hidden group cursor-pointer"
            whileHover={{
              scale: 1.06,
              boxShadow: "0 15px 30px rgba(99, 102, 241, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("projects")}
          >
            <span className="relative z-10">{t("Hero.buttons.projects")}</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-400"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            />
          </motion.button>
          <motion.button
            className="px-12 py-4 border-2 border-white/40 backdrop-blur-md text-white text-lg font-semibold rounded-full shadow-2xl hover:bg-white/20 hover:border-white/60 transition-all duration-300 cursor-pointer"
            whileHover={{
              scale: 1.06,
              boxShadow: "0 15px 30px rgba(255, 255, 255, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection("contact")}
          >
            {t("Hero.buttons.contact")}
          </motion.button>
        </motion.div>
        <div className="flex justify-center gap-3 mt-16">
          {banners.map((_, index) => (
            <motion.button
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentBannerIndex
                  ? "w-14 bg-indigo-400"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
              onClick={() => setCurrentBannerIndex(index)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
