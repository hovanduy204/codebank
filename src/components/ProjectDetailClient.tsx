'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

interface ProjectDetailClientProps {
  projectId: string;
}

export default function ProjectDetailClient({ projectId }: ProjectDetailClientProps) {
  const { t } = useTranslation();
  
  // Lấy dữ liệu projects từ i18n
  const projects = t('projects.items', { returnObjects: true }) as Array<{
    id: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    duration: string;
    team: string;
    website?: string;
    results: string[];
  }>;
  
  const project = projects.find(p => p.id === projectId);
  if (!project) return notFound();
  
  const relatedProjects = projects.filter(p => p.id !== projectId).slice(0, 3);

  return (
    <>
      {/* Hero Section với màu xám đồng nhất */}
      <section className="relative min-h-screen bg-gray-200">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gray-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors">
              {t('projects.detail.breadcrumb.home')}
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/#projects" className="text-gray-500 hover:text-gray-700 transition-colors">
              {t('projects.detail.breadcrumb.projects')}
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{project.title}</span>
          </nav>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Hero Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="relative h-80 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center overflow-hidden">
                  <span className="text-9xl relative z-10">💻</span>
                </div>
                
                <div className="p-8 md:p-10">
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                    {project.title}
                  </h1>
                  
                  <p className="text-xl text-gray-600 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Quick Info Tags */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    <div className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      <span className="font-semibold text-sm">{project.category}</span>
                    </div>
                    
                    <div className="flex items-center px-4 py-2 bg-white border-2 border-gray-200 rounded-full">
                      <svg className="w-4 h-4 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700 font-medium text-sm">{project.duration}</span>
                    </div>
                    
                    <div className="flex items-center px-4 py-2 bg-white border-2 border-gray-200 rounded-full">
                      <svg className="w-4 h-4 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="text-gray-700 font-medium text-sm">{project.team}</span>
                    </div>

                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        <span className="font-semibold text-sm">{t('projects.detail.viewWebsite')}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Technologies Section */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{t('projects.detail.technologiesUsed')}</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="group relative px-5 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 text-blue-700 text-sm font-semibold rounded-xl hover:from-blue-500 hover:to-indigo-600 hover:text-white hover:border-transparent transform hover:scale-105 transition-all duration-200 cursor-default shadow-sm hover:shadow-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Results Section */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{t('projects.detail.outstandingResults')}</h2>
                </div>
                <ul className="space-y-4">
                  {project.results.map((result, idx) => (
                    <li key={idx} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 leading-relaxed flex-1">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-xl p-8 text-white sticky top-24">
                <h3 className="text-2xl font-bold mb-4">{t('projects.detail.interestedInProject')}</h3>
                <p className="text-blue-100 mb-6">{t('projects.detail.interestedDescription')}</p>
                <Link 
                  href="/#contact" 
                  className="block w-full px-6 py-3 bg-white text-blue-600 font-bold rounded-xl text-center hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  {t('projects.detail.contactNow')}
                </Link>
                <Link 
                  href="/#projects" 
                  className="block w-full mt-3 px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl text-center hover:bg-white/20 border-2 border-white/30 transition-all duration-200"
                >
                  {t('projects.viewAll')}
                </Link>
              </div>
            </div>
          </div>

          {/* Related Projects Section */}
          {relatedProjects.length > 0 && (
            <div className="mt-20">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">{t('projects.detail.relatedProducts')}</h2>
                <Link href="/#projects" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center group">
                  {t('projects.detail.viewAllProjects')}
                  <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProjects.map((p) => (
                  <Link 
                    key={p.id} 
                    href={`/projects/${p.id}`}
                    className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
                  >
                    <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center relative overflow-hidden">
                      <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform">💻</span>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                        {p.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.technologies.slice(0, 3).map((tech, idx) => (
                          <span 
                            key={idx} 
                            className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-lg"
                          >
                            {tech}
                          </span>
                        ))}
                        {p.technologies.length > 3 && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg">
                            +{p.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}