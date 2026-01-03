'use client'
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function VisionGoalsRedesign() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goalsData = {
    title: t('Vision.goals.title'),
    desc: t('Vision.goals.desc'),
    items: t('Vision.goals.items', { returnObjects: true }) as Array<{
      icon: string;
      title: string;
      subtitle: string;
      description: string;
      color: string;
      shadow: string;
      image: string;
    }>,
    cta: {
      title: t('Vision.goals.cta.title'),
      description: t('Vision.goals.cta.description'),
      contactButton: t('Vision.goals.cta.contactButton'),
      projectsButton: t('Vision.goals.cta.projectsButton')
    }
  };

  return (
    <div id="vision" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 leading-tight">
            {goalsData.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-light">
            {goalsData.desc}
          </p>
        </motion.div>

        {/* Goals Grid - Alternating Layout */}
        <div className="space-y-16">
          {goalsData.items.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              animate={{
                opacity: isVisible ? 1 : 0,
                y: isVisible ? 0 : 80
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: "easeOut"
              }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-6 items-center`}
            >
              {/* Image Side */}
              <div 
                className="w-full lg:w-1/2 relative group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  {/* Glowing Effect */}
                  <div
                    className={`absolute inset-0 ${goal.color} opacity-0 group-hover:opacity-20 transition-all duration-500 z-10`}
                  />
                  
                  {/* Image */}
                  <motion.img
                    src={goal.image}
                    alt={goal.title}
                    className="w-full h-48 md:h-64 object-cover"
                    animate={{
                      scale: hoveredIndex === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  
                  {/* Overlay Gradient */}
                  <div className={`absolute inset-0 ${goal.color} opacity-20`} />
                </div>

                {/* Decorative Element */}
                <div className={`absolute -z-10 top-8 ${index % 2 === 0 ? '-right-8' : '-left-8'} w-full h-full ${goal.color} rounded-3xl opacity-10 blur-2xl`} />
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-4">
                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {goal.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
                  {goal.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-32"
        >
          <div className="relative bg-blue-600 rounded-3xl p-12 md:p-16 shadow-2xl overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {goalsData.cta.title}
              </h3>
              <p className="text-blue-100 mb-8 text-xl max-w-2xl mx-auto">
                {goalsData.cta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => scrollToSection("#contact")}
                  className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  {goalsData.cta.contactButton}
                </button>
                <button 
                  onClick={() => scrollToSection("#projects")}
                  className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 cursor-pointer"
                >
                  {goalsData.cta.projectsButton}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Decorative Floating Elements */}
        <div className="fixed top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" />
        <div className="fixed bottom-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}