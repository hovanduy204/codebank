"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Link from "next/link";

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

export default function AdminStatsPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/check");
      const data = await res.json();
      
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchStats();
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

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (key: keyof Stats, field: 'number' | 'label', value: string, lang?: 'vi' | 'en') => {
    if (!stats) return;

    const updatedStats = { ...stats };
    
    if (field === 'number') {
      updatedStats[key] = {
        ...updatedStats[key],
        number: value
      };
    } else if (field === 'label' && lang) {
      updatedStats[key] = {
        ...updatedStats[key],
        label: {
          ...updatedStats[key].label,
          [lang]: value
        }
      };
    }
    
    setStats(updatedStats);
  };

  const handleSave = async () => {
    if (!stats) return;

    setIsSaving(true);
    setSaveMessage(null);

    try {
      const res = await fetch("/api/stats", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ stats }),
      });

      if (res.ok) {
        setSaveMessage({ type: 'success', text: 'Lưu thành công!' });
        setTimeout(() => setSaveMessage(null), 3000);
      } else if (res.status === 401) {
        router.push("/login");
      } else {
        const data = await res.json();
        setSaveMessage({ type: 'error', text: data.error || 'Có lỗi xảy ra khi lưu' });
      }
    } catch (error) {
      console.error("Error saving stats:", error);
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

  if (!isAuthenticated || !stats) {
    return null;
  }

  const statKeys: (keyof Stats)[] = ['experience', 'experts', 'projects', 'satisfaction'];
  const statLabels: Record<keyof Stats, { vi: string; en: string }> = {
    experience: { vi: 'Năm kinh nghiệm', en: 'Years of Experience' },
    experts: { vi: 'Chuyên gia', en: 'Experts' },
    projects: { vi: 'Dự án thành công', en: 'Successful Projects' },
    satisfaction: { vi: 'Khách hàng hài lòng', en: 'Client Satisfaction' },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Quản lý Số liệu Thống kê
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Cập nhật các số liệu hiển thị trên trang chủ
              </p>
            </div>
            <div className="flex space-x-4">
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {/* Stats Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="space-y-8">
            {statKeys.map((key, index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-gray-200 pb-8 last:border-b-0 last:pb-0"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {statLabels[key][i18n.language as 'vi' | 'en'] || statLabels[key].vi}
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Number Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Số liệu (Number)
                    </label>
                    <input
                      type="text"
                      value={stats[key].number}
                      onChange={(e) => handleInputChange(key, 'number', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="10+, 100+, 500+, 99%"
                    />
                  </div>

                  {/* Vietnamese Label */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nhãn tiếng Việt (Vietnamese Label)
                    </label>
                    <input
                      type="text"
                      value={stats[key].label.vi}
                      onChange={(e) => handleInputChange(key, 'label', e.target.value, 'vi')}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Năm kinh nghiệm"
                    />
                  </div>

                  {/* English Label */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nhãn tiếng Anh (English Label)
                    </label>
                    <input
                      type="text"
                      value={stats[key].label.en}
                      onChange={(e) => handleInputChange(key, 'label', e.target.value, 'en')}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Years of Experience"
                    />
                  </div>
                </div>

                {/* Preview */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Xem trước (Preview):</p>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">
                      {stats[key].number}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {stats[key].label[i18n.language as 'vi' | 'en'] || stats[key].label.vi}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors ${
                isSaving ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

