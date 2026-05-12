"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Scene, ContentStyle, VisualStyle, SCENE_MAP, CONTENT_STYLE_MAP, VISUAL_STYLE_MAP, POINTS_COST } from "@/src/lib/types";
import { getCredits, consumeCredits, saveProject } from "@/src/lib/storage";
import { mockGeneratePPT } from "@/src/lib/mockGeneratePPT";

type SlideCount = 6 | 10 | 15;

export default function GeneratePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTopic = searchParams.get("topic") || "";

  const [topic, setTopic] = useState(initialTopic);
  const [extraContent, setExtraContent] = useState("");
  const [scene, setScene] = useState<Scene>("company_report");
  const [slideCount, setSlideCount] = useState<SlideCount>(10);
  const [contentStyle, setContentStyle] = useState<ContentStyle>("professional");
  const [visualStyle, setVisualStyle] = useState<VisualStyle>("minimal_white");
  const [loading, setLoading] = useState(false);
  const [credits, setCredits] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCredits(getCredits());
  }, []);

  const pointsNeeded = POINTS_COST[slideCount];
  const hasEnoughCredits = credits >= pointsNeeded;

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("请输入 PPT 主题");
      return;
    }

    if (!hasEnoughCredits) {
      alert("积分不足，请先充值");
      router.push("/credits");
      return;
    }

    setLoading(true);

    try {
      // 扣积分
      const success = consumeCredits(pointsNeeded);
      if (!success) {
        alert("积分不足");
        setLoading(false);
        return;
      }

      // 生成 PPT
      const project = mockGeneratePPT(
        topic,
        scene,
        slideCount,
        contentStyle,
        visualStyle,
      );

      // 保存到 localStorage
      saveProject(project);

      // 更新积分显示
      setCredits(getCredits());

      // 跳转到编辑页
      router.push(`/editor/${project.id}`);
    } catch (error) {
      console.error("生成失败:", error);
      alert("生成失败，请重试");
    } finally {
      setLoading(false);
    }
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左侧表单 */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">生成 PPT</h1>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              PPT 主题 <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="例如：2026 年公司年度经营分析报告"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              补充资料
            </label>
            <textarea
              value={extraContent}
              onChange={(e) => setExtraContent(e.target.value)}
              placeholder="可选，粘贴你的资料、数据或要点..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                使用场景
              </label>
              <select
                value={scene}
                onChange={(e) => setScene(e.target.value as Scene)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
              >
                {Object.entries(SCENE_MAP).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                PPT 页数
              </label>
              <select
                value={slideCount}
                onChange={(e) => setSlideCount(parseInt(e.target.value) as SlideCount)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
              >
                <option value={6}>6 页 (20 积分)</option>
                <option value={10}>10 页 (40 积分)</option>
                <option value={15}>15 页 (60 积分)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                内容风格
              </label>
              <select
                value={contentStyle}
                onChange={(e) => setContentStyle(e.target.value as ContentStyle)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
              >
                {Object.entries(CONTENT_STYLE_MAP).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">
                视觉风格
              </label>
              <select
                value={visualStyle}
                onChange={(e) => setVisualStyle(e.target.value as VisualStyle)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 bg-white"
              >
                {Object.entries(VISUAL_STYLE_MAP).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !hasEnoughCredits}
            className={`w-full py-4 rounded-lg font-bold text-white transition ${
              hasEnoughCredits && !loading
                ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "生成中..." : "生成 PPT"}
          </button>
        </div>

        {/* 右侧信息面板 */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">积分消耗</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">当前积分</span>
                <span className="font-bold text-lg text-gray-900">{credits}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">本次消耗</span>
                <span className={`font-bold text-lg ${hasEnoughCredits ? "text-green-600" : "text-red-600"}`}>
                  -{pointsNeeded}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="text-gray-600">生成后余额</span>
                <span className="font-bold text-lg text-gray-900">
                  {credits >= pointsNeeded ? credits - pointsNeeded : credits}
                </span>
              </div>
            </div>

            {!hasEnoughCredits && (
              <button
                onClick={() => router.push("/credits")}
                className="w-full mt-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
              >
                去充值积分
              </button>
            )}
          </div>

          <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
            <h3 className="font-bold text-gray-900 mb-3">📋 生成说明</h3>
            <ul className="text-sm text-gray-700 space-y-2 list-disc list-inside">
              <li>选择合适的场景和风格</li>
              <li>确保主题描述清晰具体</li>
              <li>生成后可在线编辑内容</li>
              <li>支持导出为 PPTX 文件</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
