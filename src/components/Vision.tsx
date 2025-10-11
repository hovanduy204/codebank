"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Vision() {
  const { t } = useTranslation();
  const visionData = t("Vision", { returnObjects: true }) as {
    title: string;
    description: string;
    vision: {
      title: string;
      desc: string;
      items: Array<{ icon: string; text: string; color: string }>;
      stats: Array<{
        year: string;
        label: string;
        color: string;
        textColor?: string;
        descColor?: string;
      }>;
    };
    mission: {
      title: string;
      desc: string;
      items: Array<{ icon: string; text: string; color: string }>;
      stats: Array<{ label: string; value: string; color: string }>;
    };
    values: {
      title: string;
      desc: string;
      items: Array<{
        icon: string;
        title: string;
        desc: string;
        color: string;
      }>;
    };
    goals: {
      title: string;
      desc: string;
      items: Array<{
        icon: string;
        title: string;
        subtitle: string;
        color: string;
      }>;
    };
  };

  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const, // Specify easing as a literal type
      },
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.3,
        ease: "easeIn" as const, // Specify easing as a literal type
      },
    },
  };

  return (
    <AnimatePresence>
      <motion.section
        id="vision"
        className="relative bg-gradient-to-b from-white to-gray-50 py-12"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        ref={sectionRef}
      >
        {/* Hero Section */}
        <div className="max-w-5xl mx-auto px-2 sm:px-3 lg:px-4 text-center">
          <div className="animate-on-scroll" id="hero-title">
            <h2
              className={`text-3xl md:text-4xl font-semibold mb-3 text-gray-800 transition-all duration-500 ease-out ${
                isVisible["hero-title"]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {visionData.title}
            </h2>
            <p
              className={`text-base md:text-lg text-gray-500 max-w-xl mx-auto transition-all duration-500 ease-out delay-100 ${
                isVisible["hero-title"]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {visionData.description}
            </p>
          </div>
        </div>

        {/* Main Vision Section */}
        <div className="max-w-5xl mx-auto px-2 sm:px-3 lg:px-4 py-10">
          <div className="grid lg:grid-cols-2 gap-6 items-center mb-12">
            {/* Vision Content */}
            <div className="animate-on-scroll" id="vision-content">
              <div
                className={`transition-all duration-500 ease-out ${
                  isVisible["vision-content"]
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-6"
                }`}
              >
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-md flex items-center justify-center text-xl mr-2 shadow-sm">
                    🔮
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {visionData.vision.title}
                  </h3>
                </div>
                <p className="text-base text-gray-600 mb-4">
                  {visionData.vision.desc}
                </p>
                <div className="space-y-2">
                  {visionData.vision.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center group hover:translate-x-1 transition-transform duration-200 ease-out"
                    >
                      <div
                        className={`w-8 h-8 ${item.color} rounded-md flex items-center justify-center text-base mr-2 shadow-sm`}
                      >
                        {item.icon}
                      </div>
                      <span className="text-sm text-gray-600">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Vision Image */}
            <div className="animate-on-scroll" id="vision-image">
              <div
                className={`transition-all duration-500 ease-out delay-100 ${
                  isVisible["vision-image"]
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-6"
                }`}
              >
                <div className="bg-white rounded-lg p-4 shadow-md border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop"
                    alt="Vision Technology"
                    className="w-full h-56 object-cover rounded-md mb-3"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    {visionData.vision.stats.map((stat, idx) => (
                      <div
                        key={idx}
                        className={`${stat.color} rounded-md p-2 text-center`}
                      >
                        <div
                          className={`text-xl font-semibold ${stat.textColor}`}
                        >
                          {stat.year}
                        </div>
                        <div className={`text-xs ${stat.descColor}`}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Section */}
          <div className="grid lg:grid-cols-2 gap-6 items-center mb-12">
            {/* Mission Image */}
            <div
              className="animate-on-scroll order-2 lg:order-1"
              id="mission-image"
            >
              <div
                className={`transition-all duration-500 ease-out ${
                  isVisible["mission-image"]
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-6"
                }`}
              >
                <div className="bg-white rounded-lg p-4 shadow-md border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=300&fit=crop"
                    alt="Mission Teamwork"
                    className="w-full h-56 object-cover rounded-md mb-3"
                  />
                  <div className="space-y-2">
                    {visionData.mission.stats.map((stat, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <span className="text-gray-600 text-sm">
                          {stat.label}
                        </span>
                        <span
                          className={`${stat.color} text-white px-2 py-0.5 rounded-full text-xs font-medium`}
                        >
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mission Content */}
            <div
              className="animate-on-scroll order-1 lg:order-2"
              id="mission-content"
            >
              <div
                className={`transition-all duration-500 ease-out delay-100 ${
                  isVisible["mission-content"]
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-6"
                }`}
              >
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-md flex items-center justify-center text-xl mr-2 shadow-sm">
                    🎯
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">
                    {visionData.mission.title}
                  </h3>
                </div>
                <p className="text-base text-gray-600 mb-4">
                  {visionData.mission.desc}
                </p>
                <div className="space-y-2">
                  {visionData.mission.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center group hover:translate-x-1 transition-transform duration-200 ease-out"
                    >
                      <div
                        className={`w-8 h-8 ${item.color} rounded-md flex items-center justify-center text-base mr-2 shadow-sm`}
                      >
                        {item.icon}
                      </div>
                      <span className="text-sm text-gray-600">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Core Values Section */}
          <div className="animate-on-scroll" id="values-section">
            <div
              className={`text-center mb-8 transition-all duration-500 ease-out ${
                isVisible["values-section"]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                {visionData.values.title}
              </h3>
              <p className="text-base text-gray-500 max-w-xl mx-auto">
                {visionData.values.desc}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {visionData.values.items.map((value, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 ease-out border border-gray-100 ${
                    isVisible["values-section"]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`w-10 h-10 ${value.color} rounded-md flex items-center justify-center text-xl mb-2 mx-auto`}
                  >
                    {value.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-1 text-center">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 text-xs text-center">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2025 Goals Showcase */}
          <div className="mt-12 animate-on-scroll" id="goals-section">
            <div
              className={`bg-white rounded-lg p-6 shadow-md border border-gray-100 transition-all duration-500 ease-out ${
                isVisible["goals-section"]
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              }`}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  {visionData.goals.title}
                </h3>
                <p className="text-base text-gray-500">
                  {visionData.goals.desc}
                </p>
              </div>
              <div className="grid md:grid-cols-4 gap-3">
                {visionData.goals.items.map((goal, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-md p-3 text-center transition-all duration-200 ease-out hover:scale-105 border border-gray-100"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div
                      className={`w-8 h-8 ${goal.color} rounded-md flex items-center justify-center text-base mx-auto mb-2`}
                    >
                      {goal.icon}
                    </div>
                    <div className="text-base font-semibold text-gray-800">
                      {goal.title}
                    </div>
                    <div className="text-xs text-gray-500">{goal.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
