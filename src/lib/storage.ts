import { Project } from "./types";

const CREDITS_KEY = "ppt_craft_credits";
const PROJECTS_KEY = "ppt_craft_projects";
const INITIAL_CREDITS = 100;

// 只在浏览器环境执行
const isBrowser = () => typeof window !== "undefined";

export function getCredits(): number {
  if (!isBrowser()) return INITIAL_CREDITS;
  
  const stored = localStorage.getItem(CREDITS_KEY);
  if (stored === null) {
    setCredits(INITIAL_CREDITS);
    return INITIAL_CREDITS;
  }
  return parseInt(stored, 10);
}

export function setCredits(value: number): void {
  if (!isBrowser()) return;
  localStorage.setItem(CREDITS_KEY, value.toString());
}

export function addCredits(value: number): number {
  const current = getCredits();
  const newValue = current + value;
  setCredits(newValue);
  return newValue;
}

export function consumeCredits(value: number): boolean {
  const current = getCredits();
  if (current < value) {
    return false;
  }
  setCredits(current - value);
  return true;
}

export function getProjects(): Project[] {
  if (!isBrowser()) return [];
  
  const stored = localStorage.getItem(PROJECTS_KEY);
  if (stored === null) {
    return [];
  }
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveProject(project: Project): void {
  if (!isBrowser()) return;
  
  const projects = getProjects();
  const existing = projects.findIndex((p) => p.id === project.id);
  
  if (existing >= 0) {
    projects[existing] = project;
  } else {
    projects.push(project);
  }
  
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function updateProject(project: Project): void {
  saveProject(project);
}

export function deleteProject(id: string): void {
  if (!isBrowser()) return;
  
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(filtered));
}

export function getProjectById(id: string): Project | null {
  const projects = getProjects();
  return projects.find((p) => p.id === id) || null;
}
