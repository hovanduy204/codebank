'use client';

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface LocalizedText {
  vi: string;
  en: string;
}

interface Project {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  duration: LocalizedText;
  team: LocalizedText;
  website?: string;
  results: {
    vi: string[];
    en: string[];
  };
  image?: string;
}

export default function Projects() {
  const { t, i18n } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        if (res.ok) {
          const data = await res.json();
          setProjects(data.projects || []);
        } else {
          // Fallback to locale if API fails
          const localeProjects = t('projects.items', { returnObjects: true }) as Array<{
            id: string;
            title: string;
            category: string;
            description: string;
            technologies: string[];
            duration: string;
            team: string;
            website?: string;
            results: string[];
            image?: string;
          }>;
          // Convert locale format to API format
          const convertedProjects = localeProjects.map(p => ({
            ...p,
            title: { vi: p.title, en: p.title },
            category: { vi: p.category, en: p.category },
            description: { vi: p.description, en: p.description },
            duration: { vi: p.duration, en: p.duration },
            team: { vi: p.team, en: p.team },
            results: { vi: p.results, en: p.results },
          }));
          setProjects(convertedProjects);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback to locale
        const localeProjects = t('projects.items', { returnObjects: true }) as Array<{
          id: string;
          title: string;
          category: string;
          description: string;
          technologies: string[];
          duration: string;
          team: string;
          website?: string;
          results: string[];
          image?: string;
        }>;
        const convertedProjects = localeProjects.map(p => ({
          ...p,
          title: { vi: p.title, en: p.title },
          category: { vi: p.category, en: p.category },
          description: { vi: p.description, en: p.description },
          duration: { vi: p.duration, en: p.duration },
          team: { vi: p.team, en: p.team },
          results: { vi: p.results, en: p.results },
        }));
        setProjects(convertedProjects);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [t]);

  // Helper function to get localized text
  const getLocalized = (text: LocalizedText | string): string => {
    if (typeof text === 'string') return text;
    return text[i18n.language as 'vi' | 'en'] || text.vi;
  };

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1, // Mặc định 1 slide cho mobile
    dragFree: false,
    containScroll: 'trimSnaps',
    breakpoints: {
      '(min-width: 640px)': { slidesToScroll: 2 }, // Tablet: 2 slides
      '(min-width: 1024px)': { slidesToScroll: 4 }, // Desktop: 4 slides
    },
  }, [Autoplay({ 
    delay: 4000, // Tăng delay để đọc đầy đủ 1 slide trên mobile
    stopOnInteraction: true 
  })]);

  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi]);

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <section id="projects" className="relative py-12 bg-gray-100 overflow-hidden">
      {/* Màu nền xám */}
      <div className="absolute inset-0 bg-gray-100"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
            
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            {t('projects.title')}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {t('projects.subtitle')}
            </span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t('projects.description')}
          </p>
        </div>

        {/* Carousel Section */}
        {!showAll && (
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white text-gray-700 rounded-full shadow-lg transition-all duration-300 touch-target ${
                canScrollPrev
                  ? 'hover:bg-blue-600 hover:text-white active:scale-95 opacity-100'
                  : 'opacity-50 cursor-not-allowed'
              }`}
              aria-label={t('projects.previousSlide')}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 bg-white text-gray-700 rounded-full shadow-lg transition-all duration-300 touch-target ${
                canScrollNext
                  ? 'hover:bg-blue-600 hover:text-white active:scale-95 opacity-100'
                  : 'opacity-50 cursor-not-allowed'
              }`}
              aria-label={t('projects.nextSlide')}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              className="embla overflow-hidden rounded-xl"
              ref={emblaRef}
              onMouseEnter={() => emblaApi?.plugins()?.autoplay?.stop()}
              onMouseLeave={() => emblaApi?.plugins()?.autoplay?.play()}
            >
              <div className="embla__container flex">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] min-w-0 px-1 sm:px-2"
                  >
                    <Link href={`/projects/${project.id}`} className="group block h-full">
                      <div className="relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 active:scale-98 border border-gray-100">
                        {/* Image Container */}
                        <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-500 overflow-hidden">
                          {project.image ? (
                            <>
                              <img
                                src={project.image}
                                alt={getLocalized(project.title)}
                                className="w-full h-full object-cover group-active:scale-105 transition-transform duration-300"
                                loading="lazy"
                                onError={(e) => {
                                  console.error('Image load error:', project.image);
                                  (e.target as HTMLImageElement).style.display = 'none';
                                }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-active:bg-opacity-20 transition-all duration-300 pointer-events-none"></div>
                            </>
                          ) : (
                            <>
                              <div className="absolute inset-0 bg-black bg-opacity-0 group-active:bg-opacity-20 transition-all duration-300"></div>
                              <div className="absolute inset-0 flex items-center justify-center transform group-active:scale-105 transition-transform duration-300">
                                <span className="text-6xl opacity-70">💻</span>
                              </div>
                            </>
                          )}
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-semibold rounded-full shadow-sm">
                              {getLocalized(project.category)}
                            </span>
                          </div>
                          <div className="absolute bottom-3 right-3 opacity-0 group-active:opacity-100 transform translate-y-2 group-active:translate-y-0 transition-all duration-300">
                            <div className="p-1.5 bg-white rounded-full shadow-sm">
                              <ArrowRight className="w-4 h-4 text-blue-600" />
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-active:text-blue-600 transition-colors duration-300 line-clamp-1">
                            {getLocalized(project.title)}
                          </h3>
                          <p className="text-gray-600 text-sm mb-3 line-clamp-1 leading-relaxed">
                            {getLocalized(project.description)}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {project.technologies.slice(0, 2).map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-md"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 2 && (
                              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                                +{project.technologies.length - 2}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{getLocalized(project.duration)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" />
                              <span>{getLocalized(project.team)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Dots - Một dot cho mỗi slide */}
            <div className="flex justify-center gap-1.5 mt-6">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex ? 'bg-blue-600 w-6' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={t('projects.goToSlide', { number: index + 1 })}
                />
              ))}
            </div>
          </div>
        )}

        {/* View All Button */}
        {!showAll && (
          <div className="text-center mt-10">
            <button
              onClick={toggleShowAll}
              className="relative px-6 py-3 bg-blue-600 text-white font-semibold rounded-full active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg hover:bg-blue-700"
            >
              <span className="flex items-center gap-1.5">
                {t('projects.viewAll')}
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" fill="#0068FF"/>
                  <path d="M8 7h8v2h-5v2h5v2h-5v2h5v2H8V7z" fill="white"/>
                </svg>
              </span>
            </button>
          </div>
        )}

        {/* Hide Button */}
        {showAll && (
          <div className="text-center mt-10">
            <button
              onClick={toggleShowAll}
              className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-full active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {t('projects.showLess')}
            </button>
          </div>
        )}

        {/* Expanded Grid View */}
        {showAll && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeInUp">
            {projects.slice(0, 4).map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`} className="group block">
                <div className="relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 active:scale-98 border border-gray-100">
                  <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-500 overflow-hidden">
                    {project.image ? (
                      <>
                        <img
                          src={project.image}
                          alt={getLocalized(project.title)}
                          className="w-full h-full object-cover group-active:scale-105 transition-transform duration-300"
                          loading="lazy"
                          onError={(e) => {
                            console.error('Image load error:', project.image);
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-active:bg-opacity-20 transition-all duration-300 pointer-events-none"></div>
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-active:bg-opacity-20 transition-all duration-300"></div>
                        <div className="absolute inset-0 flex items-center justify-center transform group-active:scale-105 transition-transform duration-300">
                          <span className="text-6xl opacity-70">💻</span>
                        </div>
                      </>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-semibold rounded-full shadow-sm">
                        {getLocalized(project.category)}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 opacity-0 group-active:opacity-100 transform translate-y-2 group-active:translate-y-0 transition-all duration-300">
                      <div className="p-1.5 bg-white rounded-full shadow-sm">
                        <ArrowRight className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-active:text-blue-600 transition-colors duration-300">
                      {getLocalized(project.title)}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-1 leading-relaxed">
                      {getLocalized(project.description)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 2).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 2 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                          +{project.technologies.length - 2}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{getLocalized(project.duration)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>{getLocalized(project.team)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .touch-target {
          min-width: 48px;
          min-height: 48px;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }

        @media (max-width: 640px) {
          .embla__slide {
            padding-left: 4px;
            padding-right: 4px;
          }

          h2 {
            font-size: 1.75rem;
          }

          p {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </section>
  );
}