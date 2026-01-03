import fs from 'fs';
import path from 'path';

export interface StatItem {
  number: string;
  label: {
    vi: string;
    en: string;
  };
}

export interface Stats {
  experience: StatItem;
  experts: StatItem;
  projects: StatItem;
  satisfaction: StatItem;
}

const statsFilePath = path.join(process.cwd(), 'data', 'stats.json');

// Đảm bảo thư mục data tồn tại
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Đọc stats từ file
export function getStats(): Stats {
  ensureDataDirectory();
  
  if (!fs.existsSync(statsFilePath)) {
    // Trả về giá trị mặc định nếu file không tồn tại
    return {
      experience: {
        number: "10+",
        label: {
          vi: "Năm kinh nghiệm",
          en: "Years of Experience"
        }
      },
      experts: {
        number: "100+",
        label: {
          vi: "Chuyên gia",
          en: "Experts"
        }
      },
      projects: {
        number: "500+",
        label: {
          vi: "Dự án thành công",
          en: "Successful Projects"
        }
      },
      satisfaction: {
        number: "99%",
        label: {
          vi: "Khách hàng hài lòng",
          en: "Client Satisfaction"
        }
      }
    };
  }

  try {
    const fileContent = fs.readFileSync(statsFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading stats:', error);
    // Trả về giá trị mặc định nếu có lỗi
    return {
      experience: {
        number: "10+",
        label: {
          vi: "Năm kinh nghiệm",
          en: "Years of Experience"
        }
      },
      experts: {
        number: "100+",
        label: {
          vi: "Chuyên gia",
          en: "Experts"
        }
      },
      projects: {
        number: "500+",
        label: {
          vi: "Dự án thành công",
          en: "Successful Projects"
        }
      },
      satisfaction: {
        number: "99%",
        label: {
          vi: "Khách hàng hài lòng",
          en: "Client Satisfaction"
        }
      }
    };
  }
}

// Lưu stats
export function saveStats(stats: Stats): boolean {
  ensureDataDirectory();
  
  try {
    fs.writeFileSync(statsFilePath, JSON.stringify(stats, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving stats:', error);
    return false;
  }
}

// Cập nhật một stat item cụ thể
export function updateStat(key: keyof Stats, statItem: StatItem): boolean {
  const stats = getStats();
  stats[key] = statItem;
  return saveStats(stats);
}

