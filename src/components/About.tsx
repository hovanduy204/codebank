'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface StatItem {
  number: string;
  label: {
    vi: string;
    en: string;
  };
}

interface Stats {
  experience: StatItem;
  experts: StatItem;
  projects: StatItem;
  satisfaction: StatItem;
}

export default function About() {
  const { t, i18n } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);

  const slidesConfig = [
    {
      key: 'aboutCodeBank',
      images: {
        main: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
        small1: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
        small2: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
      },
    },
    {
      key: 'coreCapabilities',
      images: {
        main: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop',
        small1: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
        small2: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
      },
    },
    {
      key: 'coreValues',
      images: {
        main: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
        small1: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=300&fit=crop',
        small2: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop',
      },
    },
  ];

  // Điều chỉnh kích thước ảnh cho mobile
  const getImageUrl = (url: string, isMobile: boolean) => {
    if (isMobile) {
      return url.replace('w=800&h=600', 'w=600&h=400').replace('w=400&h=300', 'w=300&h=200');
    }
    return url;
  };

  const statsConfig = ['experience', 'experts', 'projects', 'satisfaction'] as const;

  // Fetch stats from API
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data.stats);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        // Fallback to locale if API fails
        setStats(null);
      }
    };

    fetchStats();
  }, []);

  // Auto slide, dừng khi tương tác
  useEffect(() => {
    if (isInteracting) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slidesConfig.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isInteracting]);

  const handleInteraction = useCallback(() => {
    setIsInteracting(true);
    setTimeout(() => setIsInteracting(false), 5000); // Tiếp tục auto-slide sau 5s
  }, []);

  // Kiểm tra xem có phải mobile không
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

  return (
    <section id="about" className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            {t('About.title')}
          </h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto line-clamp-3">
            {t('About.subtitle')}
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-12 sm:mb-16">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Images Left */}
            <div className="flex gap-4">
              {/* Left Column - Vertical Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`main-${activeSlide}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="flex-1 overflow-hidden rounded-2xl"
                  whileTap={{ scale: 0.98 }}
                >
                  <img
                    src={getImageUrl(slidesConfig[activeSlide].images.main, isMobile)}
                    alt="Main"
                    className="w-full h-full object-cover"
                    style={{ minHeight: isMobile ? '300px' : '500px' }}
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Right Column - Two Horizontal Images */}
              <div className="flex-1 flex flex-col gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`small1-${activeSlide}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="flex-1 overflow-hidden rounded-xl"
                    whileTap={{ scale: 0.98 }}
                  >
                    <img
                      src={getImageUrl(slidesConfig[activeSlide].images.small1, isMobile)}
                      alt="Small 1"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`small2-${activeSlide}`}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex-1 overflow-hidden rounded-xl"
                    whileTap={{ scale: 0.98 }}
                  >
                    <img
                      src={getImageUrl(slidesConfig[activeSlide].images.small2, isMobile)}
                      alt="Small 2"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Content Right */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <motion.h3
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6"
                >
                  {t(`About.slides.${slidesConfig[activeSlide].key}.title`)}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-base sm:text-lg text-gray-600 mb-6 line-clamp-3"
                >
                  {t(`About.slides.${slidesConfig[activeSlide].key}.description`)}
                </motion.p>

                <ul className="space-y-3">
                  {(
                    t(`About.slides.${slidesConfig[activeSlide].key}.features`, {
                      returnObjects: true,
                    }) as string[]
                  ).map((feature: string, index: number) => (
                    <motion.li
                      key={`${activeSlide}-feature-${index}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-start"
                    >
                      <div className="flex-shrink-0 w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mr-2 mt-0.5">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm sm:text-base line-clamp-2">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Slide Indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center gap-3 mt-6"
                >
                  {slidesConfig.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActiveSlide(index);
                        handleInteraction();
                      }}
                      className={`h-3 rounded-full transition-all duration-300 touch-target ${
                        index === activeSlide ? 'w-10 bg-blue-600' : 'w-3 bg-gray-300'
                      }`}
                    />
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {statsConfig.map((statKey, index) => {
            // Use stats from API if available, otherwise fallback to locale
            const statNumber = stats?.[statKey]?.number || t(`About.stats.${statKey}.number`);
            const statLabel = stats?.[statKey]?.label 
              ? stats[statKey].label[i18n.language as 'vi' | 'en'] || stats[statKey].label.vi
              : t(`About.stats.${statKey}.label`);

            return (
              <motion.div
                key={statKey}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {statNumber}
                </div>
                <div className="text-gray-600 text-sm sm:text-base">
                  {statLabel}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .touch-target {
          min-width: 12px;
          min-height: 12px;
        }

        @media (max-width: 640px) {
          .text-2xl {
            font-size: 1.25rem;
          }
          .text-base {
            font-size: 0.875rem;
          }
          .mb-10 {
            margin-bottom: 2rem;
          }
          .p-6 {
            padding: 1rem;
          }
          .mb-12 {
            margin-bottom: 2.5rem;
          }
          .gap-8 {
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}