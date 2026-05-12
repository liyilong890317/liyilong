"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Project } from "@/src/lib/types";
import { getProjects, deleteProject as deleteProjectFromStorage } from "@/src/lib/storage";
import ProjectCard from "@/src/components/ProjectCard";
import EmptyState from "@/src/components/EmptyState";

export default function ProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadProjects();
  }, []);

  const loadProjects = () => {
    const allProjects = getProjects();
    setProjects(allProjects.reverse()); // 最新的在前
  };

  const handleDelete = (id: string) => {
    deleteProjectFromStorage(id);
    loadProjects();
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-12">我的作品</h1>

      {projects.length === 0 ? (
        <EmptyState
          title="还没有生成过 PPT"
          description="快来创建第一份 AI 生成的演示文稿吧！"
          actionLabel="立即创建"
          actionHref="/generate"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
