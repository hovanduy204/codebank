"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<"vi" | "en">("vi");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load saved language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as
      | "vi"
      | "en"
      | null;
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const languages = [
    { code: "vi", flag: "/vietnam.svg", name: "Tiếng Việt" },
    { code: "en", flag: "/english.svg", name: "English" },
  ];

  const currentFlag =
    languages.find((lang) => lang.code === currentLanguage)?.flag ||
    "/vietnam.svg";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (langCode: "vi" | "en") => {
    setCurrentLanguage(langCode);
    setIsOpen(false);
    // Save to localStorage
    localStorage.setItem("language", langCode);
    // Change language using i18n
    i18n.changeLanguage(langCode);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Language Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-9 h-6 relative hover:opacity-80 transition-opacity duration-200 flex items-center justify-center cursor-pointer"
        aria-label="Change language"
      >
        <Image
          src={currentFlag}
          alt="Current language"
          width={36}
          height={24}
          className="w-full h-full object-cover"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-[160px] z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code as "vi" | "en")}
              className={`w-full px-4 py-2.5 flex items-center gap-3 hover:bg-blue-50 transition-colors duration-200 cursor-pointer ${
                currentLanguage === lang.code ? "bg-blue-50" : ""
              }`}
            >
              <div className="w-9 h-6 flex-shrink-0">
                <Image
                  src={lang.flag}
                  alt={lang.name}
                  width={36}
                  height={24}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium text-gray-700">
                {lang.name}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
