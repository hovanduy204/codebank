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

interface Banner {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  backgroundImage: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AdminBannersPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState<Banner | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [formData, setFormData] = useState<Partial<Banner>>({
    title: { vi: '', en: '' },
    description: { vi: '', en: '' },
    backgroundImage: '',
    order: 0,
    active: true,
  });

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/check");
      const data = await res.json();
      
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchBanners();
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

  const fetchBanners = async () => {
    try {
      const res = await fetch("/api/banners?includeInactive=true");
      if (res.ok) {
        const data = await res.json();
        setBanners(data.banners || []);
      }
    } catch (error) {
      console.error("Error fetching banners:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa banner này?")) {
      return;
    }

    try {
      const res = await fetch(`/api/banners/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setBanners(banners.filter((b) => b.id !== id));
        if (selectedBanner?.id === id) {
          setSelectedBanner(null);
          setShowForm(false);
        }
        setSaveMessage({ type: 'success', text: 'Xóa banner thành công!' });
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        setSaveMessage({ type: 'error', text: 'Không thể xóa banner. Vui lòng thử lại.' });
      }
    } catch (error) {
      console.error("Error deleting banner:", error);
      setSaveMessage({ type: 'error', text: 'Có lỗi xảy ra khi xóa banner' });
    }
  };

  const handleEdit = (banner: Banner) => {
    setSelectedBanner(banner);
    setFormData({
      title: banner.title,
      description: banner.description,
      backgroundImage: banner.backgroundImage,
      order: banner.order,
      active: banner.active,
    });
    setImagePreview(banner.backgroundImage || null);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setSelectedBanner(null);
    const maxOrder = banners.length > 0 ? Math.max(...banners.map(b => b.order)) : 0;
    setFormData({
      title: { vi: '', en: '' },
      description: { vi: '', en: '' },
      backgroundImage: '',
      order: maxOrder + 1,
      active: true,
    });
    setImagePreview(null);
    setIsEditing(false);
    setShowForm(true);
  };

  const handleInputChange = (field: string, value: any, lang?: 'vi' | 'en') => {
    if (lang && (field === 'title' || field === 'description')) {
      setFormData({
        ...formData,
        [field]: {
          ...(formData[field] as LocalizedText),
          [lang]: value,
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
    if (!file.type.startsWith('image/')) {
      setSaveMessage({ type: 'error', text: 'Vui lòng chọn file ảnh (jpg, png, webp, etc.)' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setSaveMessage({ type: 'error', text: 'Kích thước file không được vượt quá 5MB' });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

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
        handleInputChange('backgroundImage', data.url);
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
    if (file) await uploadImageFile(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    handleInputChange('backgroundImage', '');
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const url = isEditing && selectedBanner
        ? `/api/banners/${selectedBanner.id}`
        : '/api/banners';

      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        await fetchBanners();
        setShowForm(false);
        setSelectedBanner(null);
        setIsEditing(false);
        setSaveMessage({ type: 'success', text: isEditing ? 'Cập nhật banner thành công!' : 'Thêm banner thành công!' });
        setTimeout(() => setSaveMessage(null), 3000);
      } else {
        const errorData = await res.json();
        setSaveMessage({ type: 'error', text: errorData.error || 'Có lỗi xảy ra khi lưu' });
      }
    } catch (error) {
      console.error("Error saving banner:", error);
      setSaveMessage({ type: 'error', text: 'Có lỗi xảy ra khi lưu' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleActive = async (banner: Banner) => {
    try {
      const res = await fetch(`/api/banners/${banner.id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ active: !banner.active }),
      });

      if (res.ok) {
        await fetchBanners();
      }
    } catch (error) {
      console.error("Error toggling banner active:", error);
    }
  };

  const handleMoveOrder = async (banner: Banner, direction: 'up' | 'down') => {
    const sortedBanners = [...banners].sort((a, b) => a.order - b.order);
    const currentIndex = sortedBanners.findIndex(b => b.id === banner.id);
    
    if (currentIndex === -1) return;
    
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= sortedBanners.length) return;

    const targetBanner = sortedBanners[newIndex];
    const newOrder = targetBanner.order;
    targetBanner.order = banner.order;
    banner.order = newOrder;

    try {
      const res = await fetch('/api/banners/order', {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orders: [
            { id: banner.id, order: banner.order },
            { id: targetBanner.id, order: targetBanner.order },
          ],
        }),
      });

      if (res.ok) {
        await fetchBanners();
      }
    } catch (error) {
      console.error("Error updating banner order:", error);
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

  const sortedBanners = [...banners].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Quản lý Banner
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Thêm, sửa, xóa và sắp xếp banner ({sortedBanners.length} banner)
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleAddNew}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                + Thêm banner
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
          {/* Banners List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Danh sách banner</h2>
            {sortedBanners.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-600 text-lg">Chưa có banner nào</p>
              </div>
            ) : (
              sortedBanners.map((banner, index) => (
                <motion.div
                  key={banner.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-lg shadow p-6 transition-all ${
                    selectedBanner?.id === banner.id
                      ? "ring-2 ring-blue-500"
                      : "hover:shadow-lg"
                  } ${!banner.active ? 'opacity-60' : ''}`}
                >
                  <div className="flex gap-4">
                    {/* Preview Image */}
                    <div className="flex-shrink-0 w-32 h-20 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={banner.backgroundImage}
                        alt={banner.title[i18n.language as 'vi' | 'en'] || banner.title.vi}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="128" height="80"%3E%3Crect fill="%23ddd" width="128" height="80"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-family="Arial" font-size="12"%3ENo Image%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-gray-900 truncate">
                            {banner.title[i18n.language as 'vi' | 'en'] || banner.title.vi}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Thứ tự: {banner.order} {!banner.active && <span className="text-red-600">(Đã ẩn)</span>}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                          {/* Toggle Active */}
                          <button
                            onClick={() => handleToggleActive(banner)}
                            className={`p-2 rounded transition-colors ${
                              banner.active
                                ? 'text-green-600 hover:bg-green-50'
                                : 'text-gray-400 hover:bg-gray-50'
                            }`}
                            title={banner.active ? 'Ẩn banner' : 'Hiện banner'}
                          >
                            {banner.active ? '👁️' : '👁️‍🗨️'}
                          </button>
                          
                          {/* Move Up */}
                          {index > 0 && (
                            <button
                              onClick={() => handleMoveOrder(banner, 'up')}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="Di chuyển lên"
                            >
                              ↑
                            </button>
                          )}
                          
                          {/* Move Down */}
                          {index < sortedBanners.length - 1 && (
                            <button
                              onClick={() => handleMoveOrder(banner, 'down')}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="Di chuyển xuống"
                            >
                              ↓
                            </button>
                          )}
                          
                          {/* Edit */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(banner);
                            }}
                            className="p-2 text-blue-600 hover:text-blue-700 transition-colors"
                            title="Sửa"
                          >
                            ✏️
                          </button>
                          
                          {/* Delete */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(banner.id);
                            }}
                            className="p-2 text-red-600 hover:text-red-700 transition-colors"
                            title="Xóa"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {banner.description[i18n.language as 'vi' | 'en'] || banner.description.vi}
                      </p>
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
                    {isEditing ? 'Sửa banner' : 'Thêm banner mới'}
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

                    {/* Background Image Upload */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hình ảnh nền
                      </label>
                      
                      {!(imagePreview || formData.backgroundImage) && (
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

                      {(imagePreview || formData.backgroundImage) && (
                        <div className="mb-4 relative">
                          <img
                            src={imagePreview || formData.backgroundImage || ''}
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

                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Hoặc nhập đường dẫn thủ công:</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={formData.backgroundImage || ''}
                            onChange={(e) => {
                              handleInputChange('backgroundImage', e.target.value);
                              setImagePreview(e.target.value || null);
                            }}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                            placeholder="https://example.com/image.jpg hoặc /projects/image.jpg"
                          />
                          {(imagePreview || formData.backgroundImage) && (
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

                    {/* Order */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Thứ tự hiển thị</label>
                      <input
                        type="number"
                        value={formData.order || 0}
                        onChange={(e) => handleInputChange('order', parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        min="0"
                      />
                    </div>

                    {/* Active */}
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="active"
                        checked={formData.active !== false}
                        onChange={(e) => handleInputChange('active', e.target.checked)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="active" className="ml-2 text-sm text-gray-700">
                        Hiển thị banner
                      </label>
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
                          setSelectedBanner(null);
                          setIsEditing(false);
                        }}
                        className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : selectedBanner ? (
                <motion.div
                  key="detail"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-lg shadow-lg p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Chi tiết banner</h2>
                  <div className="space-y-4">
                    <div>
                      <img
                        src={selectedBanner.backgroundImage}
                        alt={selectedBanner.title[i18n.language as 'vi' | 'en'] || selectedBanner.title.vi}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="200"%3E%3Crect fill="%23ddd" width="400" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-family="Arial" font-size="16"%3ENo Image%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Tiêu đề</label>
                      <p className="text-lg text-gray-900 mt-1">
                        {selectedBanner.title[i18n.language as 'vi' | 'en'] || selectedBanner.title.vi}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Mô tả</label>
                      <p className="text-gray-900 mt-1">
                        {selectedBanner.description[i18n.language as 'vi' | 'en'] || selectedBanner.description.vi}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Thứ tự</label>
                        <p className="text-gray-900 mt-1">{selectedBanner.order}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Trạng thái</label>
                        <p className="text-gray-900 mt-1">
                          {selectedBanner.active ? (
                            <span className="text-green-600">Đang hiển thị</span>
                          ) : (
                            <span className="text-red-600">Đã ẩn</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <button
                        onClick={() => handleEdit(selectedBanner)}
                        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Sửa banner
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
                  <p className="text-gray-500">Chọn một banner để xem chi tiết hoặc thêm banner mới</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

