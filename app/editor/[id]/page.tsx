"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Project, Slide, VISUAL_STYLE_MAP } from "@/src/lib/types";
import { getProjectById, updateProject } from "@/src/lib/storage";
import { exportToPPTX } from "@/src/lib/pptxExport";
import SlidePreview from "@/src/components/SlidePreview";

const STYLE_COLORS: Record<string, { bg: string; text: string }> = {
  minimal_white: { bg: "#FFFFFF", text: "#1a1a1a" },
  business_blue: { bg: "#F0F4FB", text: "#003366" },
  tech_black: { bg: "#1a1a1a", text: "#FFFFFF" },
  vibrant_gradient: { bg: "#E8F4F8", text: "#2c3e50" },
  premium_gray: { bg: "#F5F5F5", text: "#333333" },
};

export default function EditorPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingBullets, setEditingBullets] = useState("");
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const proj = getProjectById(projectId);
    if (!proj) {
      router.push("/projects");
      return;
    }
    setProject(proj);
    if (proj.slides.length > 0) {
      setCurrentSlideIndex(0);
      const slide = proj.slides[0];
      setEditingTitle(slide.title);
      setEditingBullets((slide.bullets || []).join("\n"));
    }
    setLoaded(true);
  }, [projectId, router]);

  const currentSlide = project?.slides[currentSlideIndex];
  const colors = currentSlide ? STYLE_COLORS[project?.visualStyle || "minimal_white"] : { bg: "#fff", text: "#000" };

  const handleSaveEdits = () => {
    if (!project || !currentSlide) return;

    setSaving(true);
    try {
      const updatedSlide: Slide = {
        ...currentSlide,
        title: editingTitle,
        bullets: editingBullets
          .split("\n")
          .map((b) => b.trim())
          .filter((b) => b.length > 0),
      };

      const updatedSlides = [...project.slides];
      updatedSlides[currentSlideIndex] = updatedSlide;

      const updatedProject: Project = {
        ...project,
        slides: updatedSlides,
        updatedAt: new Date().toISOString(),
      };

      setProject(updatedProject);
      updateProject(updatedProject);

      setTimeout(() => setSaving(false), 500);
    } catch (error) {
      console.error("保存失败:", error);
      setSaving(false);
    }
  };

  const handleExport = () => {
    if (!project) return;

    setExporting(true);
    try {
      exportToPPTX(project, project.title);
      setTimeout(() => setExporting(false), 1000);
    } catch (error) {
      console.error("导出失败:", error);
      alert("导出失败，请重试");
      setExporting(false);
    }
  };

  const handleSlideChange = (index: number) => {
    setCurrentSlideIndex(index);
    if (project?.slides[index]) {
      const slide = project.slides[index];
      setEditingTitle(slide.title);
      setEditingBullets((slide.bullets || []).join("\n"));
    }
  };

  if (!loaded || !project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* 顶部工具栏 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link
            href="/projects"
            className="text-blue-600 hover:text-blue-700 font-medium transition"
          >
            ← 我的作品
          </Link>
          <div>
            <h1 className="text-lg font-bold text-gray-900">{project.title}</h1>
            <p className="text-xs text-gray-500">第 {currentSlideIndex + 1} / {project.slides.length} 页</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            {saving ? "保存中..." : "已保存"}
          </div>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition font-medium disabled:opacity-50"
          >
            {exporting ? "导出中..." : "导出 PPTX"}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* 左侧缩略图 */}
        <div className="w-48 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-2">
            {project.slides.map((slide, index) => (
              <div
                key={slide.id}
                onClick={() => handleSlideChange(index)}
                className={`cursor-pointer p-2 rounded-lg transition ${
                  index === currentSlideIndex
                    ? "ring-2 ring-blue-600 bg-blue-50"
                    : "hover:bg-gray-100"
                }`}
              >
                <SlidePreview
                  slide={slide}
                  isActive={index === currentSlideIndex}
                  visualStyle={project.visualStyle}
                />
                <p className="text-xs text-center text-gray-600 mt-1">
                  第 {index + 1} 页
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 中间预览区 */}
        <div className="flex-1 overflow-auto bg-gray-200 p-8 flex items-center justify-center">
          {currentSlide && (
            <div
              className="w-full aspect-video rounded-lg shadow-2xl overflow-hidden flex items-center justify-center"
              style={{
                backgroundColor: colors.bg,
                color: colors.text,
                maxWidth: "900px",
              }}
            >
              <div className="w-full h-full p-12 flex flex-col justify-center">
                {currentSlide.type === "cover" && (
                  <>
                    <h1 className="text-6xl font-bold mb-8 text-center">{currentSlide.title}</h1>
                    {currentSlide.subtitle && (
                      <p className="text-2xl text-center opacity-70">{currentSlide.subtitle}</p>
                    )}
                  </>
                )}

                {currentSlide.type === "agenda" && (
                  <>
                    <h1 className="text-5xl font-bold mb-8">{currentSlide.title}</h1>
                    <ul className="space-y-4 text-2xl">
                      {(currentSlide.bullets || []).map((bullet, i) => (
                        <li key={i}>• {bullet}</li>
                      ))}
                    </ul>
                  </>
                )}

                {currentSlide.type === "content" && (
                  <>
                    <h1 className="text-4xl font-bold mb-6">{currentSlide.title}</h1>
                    <ul className="space-y-3 text-lg">
                      {(currentSlide.bullets || []).map((bullet, i) => (
                        <li key={i}>• {bullet}</li>
                      ))}
                    </ul>
                  </>
                )}

                {currentSlide.type === "two_column" && (
                  <>
                    <h1 className="text-4xl font-bold mb-8">{currentSlide.title}</h1>
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h2 className="text-2xl font-bold mb-4">{currentSlide.leftTitle}</h2>
                        <ul className="space-y-2 text-lg">
                          {(currentSlide.leftBullets || []).map((bullet, i) => (
                            <li key={i}>• {bullet}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-4">{currentSlide.rightTitle}</h2>
                        <ul className="space-y-2 text-lg">
                          {(currentSlide.rightBullets || []).map((bullet, i) => (
                            <li key={i}>• {bullet}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}

                {currentSlide.type === "comparison" && (
                  <>
                    <h1 className="text-4xl font-bold mb-8">{currentSlide.title}</h1>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="border-l-4 border-current pl-4">
                        <h2 className="text-2xl font-bold mb-4">{currentSlide.leftTitle}</h2>
                        <ul className="space-y-2 text-lg">
                          {(currentSlide.leftBullets || []).map((bullet, i) => (
                            <li key={i}>✗ {bullet}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-l-4 border-green-500 pl-4">
                        <h2 className="text-2xl font-bold mb-4">{currentSlide.rightTitle}</h2>
                        <ul className="space-y-2 text-lg text-green-600">
                          {(currentSlide.rightBullets || []).map((bullet, i) => (
                            <li key={i}>✓ {bullet}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}

                {currentSlide.type === "summary" && (
                  <>
                    <h1 className="text-6xl font-bold mb-8 text-center">{currentSlide.title}</h1>
                    {currentSlide.subtitle && (
                      <p className="text-3xl text-center opacity-70">{currentSlide.subtitle}</p>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 右侧编辑面板 */}
        <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900">编辑当前页</h2>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              标题
            </label>
            <input
              type="text"
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 text-sm"
            />
          </div>

          {currentSlide?.type === "content" ||
          currentSlide?.type === "agenda" ||
          currentSlide?.type === "two_column" ||
          currentSlide?.type === "comparison" ? (
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                项目列表（每行一个）
              </label>
              <textarea
                value={editingBullets}
                onChange={(e) => setEditingBullets(e.target.value)}
                rows={6}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 text-sm resize-none font-mono"
              />
            </div>
          ) : null}

          <button
            onClick={handleSaveEdits}
            disabled={saving}
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 text-sm"
          >
            {saving ? "保存中..." : "保存修改"}
          </button>

          <div className="bg-blue-50 p-3 rounded-lg text-xs text-gray-700">
            <p className="font-bold mb-2">💡 提示</p>
            <p>编辑后点击"保存修改"，修改会自动保存到本地。导出时会包含最新的改动。</p>
          </div>

          {/* 导航按钮 */}
          <div className="flex gap-2 pt-4">
            <button
              onClick={() => handleSlideChange(Math.max(0, currentSlideIndex - 1))}
              disabled={currentSlideIndex === 0}
              className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium disabled:opacity-50 text-sm"
            >
              ← 上一页
            </button>
            <button
              onClick={() => handleSlideChange(Math.min(project.slides.length - 1, currentSlideIndex + 1))}
              disabled={currentSlideIndex === project.slides.length - 1}
              className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition font-medium disabled:opacity-50 text-sm"
            >
              下一页 →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
