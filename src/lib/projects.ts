import fs from 'fs';
import path from 'path';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface Project {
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

const projectsFilePath = path.join(process.cwd(), 'data', 'projects.json');

// Đảm bảo thư mục data tồn tại
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Đọc projects từ file
export function getProjects(): Project[] {
  ensureDataDirectory();
  
  if (!fs.existsSync(projectsFilePath)) {
    return [];
  }

  try {
    const fileContent = fs.readFileSync(projectsFilePath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading projects:', error);
    return [];
  }
}

// Lấy project theo ID
export function getProjectById(id: string): Project | null {
  const projects = getProjects();
  return projects.find(p => p.id === id) || null;
}

// Lưu projects
export function saveProjects(projects: Project[]): boolean {
  ensureDataDirectory();
  
  try {
    fs.writeFileSync(projectsFilePath, JSON.stringify(projects, null, 2));
    return true;
  } catch (error) {
    console.error('Error saving projects:', error);
    return false;
  }
}

// Thêm project mới
export function addProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project {
  const projects = getProjects();
  const newProject: Project = {
    ...project,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  projects.push(newProject);
  saveProjects(projects);
  
  return newProject;
}

// Cập nhật project
export function updateProject(id: string, project: Partial<Omit<Project, 'id' | 'createdAt'>>): Project | null {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === id);
  
  if (index === -1) {
    return null;
  }

  projects[index] = {
    ...projects[index],
    ...project,
    id: projects[index].id,
    createdAt: projects[index].createdAt,
    updatedAt: new Date().toISOString(),
  };

  saveProjects(projects);
  return projects[index];
}

// Xóa project
export function deleteProject(id: string): boolean {
  const projects = getProjects();
  const filteredProjects = projects.filter(project => project.id !== id);
  
  if (filteredProjects.length === projects.length) {
    return false; // Project không tồn tại
  }
  
  saveProjects(filteredProjects);
  return true;
}

