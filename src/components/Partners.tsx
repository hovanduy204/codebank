"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import LogoLoop from "./UI/LogoLoop"; // đường dẫn tới file LogoLoop của bạn

export default function PartnersLoop() {
  const { t } = useTranslation();
  const partners = t("Partners", { returnObjects: true }) as {
    title: string;
    subtitle: string;
    logos: Array<{ src: string; alt: string; title: string; href: string }>;
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            {partners.title}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {partners.subtitle}
          </p>
        </div>

        <LogoLoop
          logos={partners.logos}
          speed={120}
          direction="left"
          logoHeight={65}
          gap={60}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="#f9fafb"
          scaleOnHover={true}
        />
      </div>
    </section>
  );
}
