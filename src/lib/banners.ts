import fs from 'fs';
import path from 'path';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface Banner {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  backgroundImage: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

const bannersFilePath = path.join(process.cwd(), 'data', 'banners.json');

// Đảm bảo thư mục data tồn tại
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Đọc banners từ file
export function getBanners(): Banner[] {
  ensureDataDirectory();
  
  if (!fs.existsSync(bannersFilePath)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(bannersFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading banners:', error);
    return [];
  }
}

// Lấy banners active, sắp xếp theo order
export function getActiveBanners(): Banner[] {
  const banners = getBanners();
  return banners
    .filter(b => b.active)
    .sort((a, b) => a.order - b.order);
}

// Lấy banner theo ID
export function getBannerById(id: string): Banner | null {
  const banners = getBanners();
  return banners.find(b => b.id === id) || null;
}

// Lưu banners
export function saveBanners(banners: Banner[]): boolean {
  ensureDataDirectory();
  
  try {
    fs.writeFileSync(bannersFilePath, JSON.stringify(banners, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving banners:', error);
    return false;
  }
}

// Thêm banner mới
export function addBanner(banner: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>): Banner {
  const banners = getBanners();
  const maxOrder = banners.length > 0 ? Math.max(...banners.map(b => b.order)) : 0;
  
  const newBanner: Banner = {
    ...banner,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    order: banner.order || maxOrder + 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  banners.push(newBanner);
  saveBanners(banners);
  
  return newBanner;
}

// Cập nhật banner
export function updateBanner(id: string, banner: Partial<Omit<Banner, 'id' | 'createdAt'>>): Banner | null {
  const banners = getBanners();
  const index = banners.findIndex(b => b.id === id);
  
  if (index === -1) {
    return null;
  }

  banners[index] = {
    ...banners[index],
    ...banner,
    id: banners[index].id,
    createdAt: banners[index].createdAt,
    updatedAt: new Date().toISOString(),
  };

  saveBanners(banners);
  return banners[index];
}

// Xóa banner
export function deleteBanner(id: string): boolean {
  const banners = getBanners();
  const filteredBanners = banners.filter(banner => banner.id !== id);
  
  if (filteredBanners.length === banners.length) {
    return false; // Banner không tồn tại
  }
  
  saveBanners(filteredBanners);
  return true;
}

// Cập nhật thứ tự banners
export function updateBannerOrder(bannerOrders: Array<{ id: string; order: number }>): boolean {
  const banners = getBanners();
  const orderMap = new Map(bannerOrders.map(bo => [bo.id, bo.order]));
  
  banners.forEach(banner => {
    if (orderMap.has(banner.id)) {
      banner.order = orderMap.get(banner.id)!;
      banner.updatedAt = new Date().toISOString();
    }
  });

  return saveBanners(banners);
}

