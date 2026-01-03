"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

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
  image?: string;
  results: {
    vi: string[];
    en: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export default function AdminProjectsPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [formData, setFormData] = useState<Partial<Project>>({
    title: { vi: '', en: '' },
    category: { vi: '', en: '' },
    description: { vi: '', en: '' },
    technologies: [],
    duration: { vi: '', en: '' },
    team: { vi: '', en: '' },
    website: '',
    image: '',
    results: { vi: [''], en: [''] },
  });

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/check");
      const data = await res.json();
      
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchProjects();
      } else {
        router.push("/login");
      }
    } catch (error) {
      console.error("Error checking auth:", error);
      router.push("/login");
    }
  };

  useEffect(() => {
    checkAuth();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa dự án này?")) {
      return;
    }

    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
        if (selectedProject?.id === id) {
          setSelectedProject(null);
          setShowForm(false);
        }
        setSaveMessage({ type: 'success', text: 'Xóa dự án thành công!' });
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage({ type: 'error', text: 'Không thể xóa dự án. Vui lòng thử lại.' });
      }
    } catch (error) {
      console.error("Error deleting project:", error);
      setSaveMessage({ type: 'error', text: 'Có lỗi xảy ra khi xóa dự án' });
    }
  };

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setFormData({
      title: project.title,
      category: project.category,
      description: project.description,
      technologies: [...project.technologies],
      duration: project.duration,
      team: project.team,
      website: project.website || '',
      image: project.image || '',
      results: {
        vi: [...project.results.vi],
        en: [...project.results.en],
      },
    });
    setImagePreview(project.image || null);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setSelectedProject(null);
    setFormData({
      title: { vi: '', en: '' },
      category: { vi: '', en: '' },
      description: { vi: '', en: '' },
      technologies: [],
      duration: { vi: '', en: '' },
      team: { vi: '', en: '' },
      website: '',
      image: '',
      results: { vi: [''], en: [''] },
    });
    setImagePreview(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const handleInputChange = (field: string, value: any, lang?: 'vi' | 'en') => {
    if (lang && (field === 'title' || field === 'category' || field === 'description' || field === 'duration' || field === 'team')) {
      setFormData({
        ...formData,
        [field]: {
          ...(formData[field] as LocalizedText),
          [lang]: value,
        },
      });
    } else if (field === 'technologies') {
      setFormData({
        ...formData,
        technologies: value.split(',').map((t: string) => t.trim()).filter((t: string) => t),
      });
    } else if (field === 'results' && lang) {
      const results = value.split('\n').filter((r: string) => r.trim());
      setFormData({
        ...formData,
        results: {
          ...formData.results!,
          [lang]: results,
        },
      });
    } else {
      setFormData({
        ...formData,
        [field]: value,
      });
    }
  };

  const uploadImageFile = async (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setSaveMessage({ type: 'error', text: 'Vui lòng chọn file ảnh (jpg, png, webp, etc.)' });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setSaveMessage({ type: 'error', text: 'Kích thước file không được vượt quá 5MB' });
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload file
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        handleInputChange('image', data.url);
        setSaveMessage({ type: 'success', text: 'Tải ảnh lên thành công!' });
        setTimeout(() => setSaveMessage(null), 2000);
      } else {
        const errorData = await res.json();
        setSaveMessage({ type: 'error', text: errorData.error || 'Lỗi khi tải ảnh lên' });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      setSaveMessage({ type: 'error', text: 'Lỗi khi tải ảnh lên' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadImageFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      await uploadImageFile(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    handleInputChange('image', '');
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const url = isEditing && selectedProject
        ? `/api/projects/${selectedProject.id}`
        : '/api/projects';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        await fetchProjects();
        setShowForm(false);
        setSelectedProject(null);
        setIsEditing(false);
        setSaveMessage({ type: 'success', text: isEditing ? 'Cập nhật dự án thành công!' : 'Thêm dự án thành công!' });
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        const errorData = await res.json();
        setSaveMessage({ type: 'error', text: errorData.error || 'Có lỗi xảy ra khi lưu' });
      }
    } catch (error) {
      console.error("Error saving project:", error);
      setSaveMessage({ type: 'error', text: 'Có lỗi xảy ra khi lưu' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("Admin.loading")}</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Quản lý Dự án
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Thêm, sửa, xóa dự án tiêu biểu ({projects.length} dự án)
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleAddNew}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                + Thêm dự án
              </button>
              <Link
                href="/"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                {t("Admin.backToHome")}
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {t("Admin.logout")}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Save Message */}
        {saveMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg ${
              saveMessage.type === 'success'
                ? 'bg-green-50 text-green-800 border border-green-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {saveMessage.text}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Projects List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Danh sách dự án</h2>
            {projects.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-600 text-lg">Chưa có dự án nào</p>
              </div>
            ) : (
              projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-lg shadow p-6 cursor-pointer transition-all ${
                    selectedProject?.id === project.id
                      ? "ring-2 ring-blue-500"
                      : "hover:shadow-lg"
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {project.title[i18n.language as 'vi' | 'en'] || project.title.vi}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {project.category[i18n.language as 'vi' | 'en'] || project.category.vi}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        Cập nhật: {new Date(project.updatedAt).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(project);
                        }}
                        className="p-2 text-blue-600 hover:text-blue-700 transition-colors"
                        title="Sửa"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(project.id);
                        }}
                        className="p-2 text-red-600 hover:text-red-700 transition-colors"
                        title="Xóa"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Form or Detail */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <AnimatePresence mode="wait">
              {showForm ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-lg shadow-lg p-8 max-h-[calc(100vh-200px)] overflow-y-auto"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {isEditing ? 'Sửa dự án' : 'Thêm dự án mới'}
                  </h2>
                  
                  <div className="space-y-6">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tiêu đề (Tiếng Việt) *</label>
                      <input
                        type="text"
                        value={formData.title?.vi || ''}
                        onChange={(e) => handleInputChange('title', e.target.value, 'vi')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Title (English) *</label>
                      <input
                        type="text"
                        value={formData.title?.en || ''}
                        onChange={(e) => handleInputChange('title', e.target.value, 'en')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Danh mục (Tiếng Việt) *</label>
                      <input
                        type="text"
                        value={formData.category?.vi || ''}
                        onChange={(e) => handleInputChange('category', e.target.value, 'vi')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category (English) *</label>
                      <input
                        type="text"
                        value={formData.category?.en || ''}
                        onChange={(e) => handleInputChange('category', e.target.value, 'en')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả (Tiếng Việt) *</label>
                      <textarea
                        value={formData.description?.vi || ''}
                        onChange={(e) => handleInputChange('description', e.target.value, 'vi')}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description (English) *</label>
                      <textarea
                        value={formData.description?.en || ''}
                        onChange={(e) => handleInputChange('description', e.target.value, 'en')}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    {/* Technologies */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Công nghệ (phân cách bằng dấu phẩy) *</label>
                      <input
                        type="text"
                        value={formData.technologies?.join(', ') || ''}
                        onChange={(e) => handleInputChange('technologies', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="React, Node.js, MongoDB"
                      />
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Thời gian (Tiếng Việt) *</label>
                      <input
                        type="text"
                        value={formData.duration?.vi || ''}
                        onChange={(e) => handleInputChange('duration', e.target.value, 'vi')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="12 tháng"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Duration (English) *</label>
                      <input
                        type="text"
                        value={formData.duration?.en || ''}
                        onChange={(e) => handleInputChange('duration', e.target.value, 'en')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="12 months"
                      />
                    </div>

                    {/* Team */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Đội ngũ (Tiếng Việt) *</label>
                      <input
                        type="text"
                        value={formData.team?.vi || ''}
                        onChange={(e) => handleInputChange('team', e.target.value, 'vi')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="15 thành viên"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Team (English) *</label>
                      <input
                        type="text"
                        value={formData.team?.en || ''}
                        onChange={(e) => handleInputChange('team', e.target.value, 'en')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="15 members"
                      />
                    </div>

                    {/* Website */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                      <input
                        type="text"
                        value={formData.website || ''}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://example.com"
                      />
                    </div>

                    {/* Image Upload */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hình ảnh dự án
                      </label>
                      
                      {/* File Input with Drag & Drop */}
                      {!(imagePreview || formData.image) && (
                        <div className="mb-4">
                          <label
                            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                              isDragging
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                            }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                          >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              {isUploading ? (
                                <>
                                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
                                  <p className="text-sm text-gray-500">Đang tải lên...</p>
                                </>
                              ) : (
                                <>
                                  <svg className="w-8 h-8 mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                  </svg>
                                  <p className="mb-2 text-sm text-gray-500">
                                    <span className="font-semibold">Click để chọn ảnh</span> hoặc kéo thả vào đây
                                  </p>
                                  <p className="text-xs text-gray-500">PNG, JPG, WEBP (tối đa 5MB)</p>
                                </>
                              )}
                            </div>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={handleImageUpload}
                              disabled={isUploading}
                            />
                          </label>
                        </div>
                      )}

                      {/* Image Preview */}
                      {(imagePreview || formData.image) && (
                        <div className="mb-4 relative">
                          <img
                            src={imagePreview || formData.image || ''}
                            alt="Preview"
                            className="w-full h-48 object-cover rounded-lg border border-gray-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                            title="Xóa ảnh"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      )}

                      {/* Manual URL Input (Optional) */}
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hoặc nhập đường dẫn thủ công:</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={formData.image || ''}
                            onChange={(e) => {
                              handleInputChange('image', e.target.value);
                              setImagePreview(e.target.value || null);
                            }}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                            placeholder="/projects/image.jpg"
                          />
                          {(imagePreview || formData.image) && (
                            <button
                              type="button"
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = (e) => {
                                  const file = (e.target as HTMLInputElement).files?.[0];
                                  if (file) uploadImageFile(file);
                                };
                                input.click();
                              }}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                            >
                              Thay ảnh
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Results */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kết quả (Tiếng Việt, mỗi dòng một kết quả) *</label>
                      <textarea
                        value={formData.results?.vi?.join('\n') || ''}
                        onChange={(e) => handleInputChange('results', e.target.value, 'vi')}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Tăng hiệu suất 40%&#10;Giảm chi phí 25%"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Results (English, one per line) *</label>
                      <textarea
                        value={formData.results?.en?.join('\n') || ''}
                        onChange={(e) => handleInputChange('results', e.target.value, 'en')}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Increased efficiency 40%&#10;Reduced costs 25%"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-4 pt-4">
                      <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={`flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors ${
                          isSaving ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        {isSaving ? 'Đang lưu...' : 'Lưu'}
                      </button>
                      <button
                        onClick={() => {
                          setShowForm(false);
                          setSelectedProject(null);
                          setIsEditing(false);
                        }}
                        className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : selectedProject ? (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-lg shadow-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Chi tiết dự án</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Tiêu đề</label>
                      <p className="text-lg text-gray-900 mt-1">
                        {selectedProject.title[i18n.language as 'vi' | 'en'] || selectedProject.title.vi}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Danh mục</label>
                      <p className="text-lg text-gray-900 mt-1">
                        {selectedProject.category[i18n.language as 'vi' | 'en'] || selectedProject.category.vi}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Mô tả</label>
                      <p className="text-gray-900 mt-1">
                        {selectedProject.description[i18n.language as 'vi' | 'en'] || selectedProject.description.vi}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Công nghệ</label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedProject.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-sm rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Thời gian</label>
                        <p className="text-gray-900 mt-1">
                          {selectedProject.duration[i18n.language as 'vi' | 'en'] || selectedProject.duration.vi}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Đội ngũ</label>
                        <p className="text-gray-900 mt-1">
                          {selectedProject.team[i18n.language as 'vi' | 'en'] || selectedProject.team.vi}
                        </p>
                      </div>
                    </div>
                    {selectedProject.website && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Website</label>
                        <p className="text-gray-900 mt-1">
                          <a href={selectedProject.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {selectedProject.website}
                          </a>
                        </p>
                      </div>
                    )}
                    <div>
                      <label className="text-sm font-medium text-gray-500">Kết quả</label>
                      <ul className="list-disc list-inside text-gray-900 mt-1 space-y-1">
                        {(selectedProject.results[i18n.language as 'vi' | 'en'] || selectedProject.results.vi).map((result, idx) => (
                          <li key={idx}>{result}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t">
                      <button
                        onClick={() => handleEdit(selectedProject)}
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Sửa dự án
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-lg shadow-lg p-12 text-center"
                >
                  <p className="text-gray-500">Chọn một dự án để xem chi tiết hoặc thêm dự án mới</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

