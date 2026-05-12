"use client";

import Link from "next/link";
import { Project, SCENE_MAP, VISUAL_STYLE_MAP } from "@/src/lib/types";
import { formatDate } from "@/src/lib/utils";
import { useState } from "react";

interface ProjectCardProps {
  project: Project;
  onDelete?: (id: string) => void;
}

export default function ProjectCard({ project, onDelete }: ProjectCardProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (confirm("确定要删除这个作品吗？")) {
      setDeleting(true);
      onDelete?.(project.id);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 aspect-video flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800 line-clamp-2">{project.title}</div>
          <div className="text-sm text-gray-600 mt-2">{project.slideCount} 页</div>
        </div>
      </div>

      <div className="p-6 space-y-3">
        <div>
          <h3 className="font-bold text-gray-900 line-clamp-2">{project.title}</h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-1">{project.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-gray-600">场景: </span>
            <span className="text-gray-900 font-medium">{SCENE_MAP[project.scene as any]}</span>
          </div>
          <div>
            <span className="text-gray-600">风格: </span>
            <span className="text-gray-900 font-medium">{VISUAL_STYLE_MAP[project.visualStyle as any]}</span>
          </div>
          <div>
            <span className="text-gray-600">创建: </span>
            <span className="text-gray-900 font-medium">{formatDate(project.createdAt)}</span>
          </div>
          <div>
            <span className="text-gray-600">消耗: </span>
            <span className="text-purple-600 font-bold">{project.pointsUsed} 积分</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Link
            href={`/editor/${project.id}`}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center text-sm font-medium"
          >
            继续编辑
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition text-sm font-medium disabled:opacity-50"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  );
}
