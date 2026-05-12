"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const features = [
  {
    icon: "⚡",
    title: "一句话生成完整 PPT",
    description: "输入主题，AI 秒速生成完整演示文稿",
  },
  {
    icon: "🎨",
    title: "多场景模板",
    description: "工作汇报、融资路演、课程培训等多种场景",
  },
  {
    icon: "✏️",
    title: "在线编辑",
    description: "支持内容修改、页面切换、实时预览",
  },
  {
    icon: "📥",
    title: "PPTX 导出",
    description: "一键导出标准 PPTX 文件，兼容 Office",
  },
  {
    icon: "💎",
    title: "积分制低门槛",
    description: "首次注册送 100 积分，后续可充值",
  },
  {
    icon: "📊",
    title: "适用多场景",
    description: "汇报、答辩、路演、培训等全覆盖",
  },
];

const usecases = [
  { step: "1", title: "输入主题", description: "输入你想生成的 PPT 主题" },
  { step: "2", title: "选择风格", description: "选择内容风格和视觉风格" },
  { step: "3", title: "生成并导出", description: "秒速生成，一键导出为 PPTX" },
];

export default function Home() {
  const [topic, setTopic] = useState("");
  const router = useRouter();

  const handleGenerate = () => {
    if (!topic.trim()) {
      alert("请输入 PPT 主题");
      return;
    }
    router.push(`/generate?topic=${encodeURIComponent(topic)}`);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-purple-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI 一键生成
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text"> 专业 PPT</span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            输入主题或粘贴资料，几分钟生成完整演示文稿，支持在线编辑与 PPTX 导出
          </p>

          <div className="max-w-2xl mx-auto mb-8 flex gap-2">
            <input
              type="text"
              placeholder="请输入你想生成的 PPT 主题，例如：2026 年公司年度经营分析报告"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
              className="flex-1 px-6 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 placeholder-gray-500"
            />
            <button
              onClick={handleGenerate}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition font-bold whitespace-nowrap"
            >
              立即生成
            </button>
          </div>

          <p className="text-sm text-gray-500">🎁 首次使用送 100 积分，足以生成 5 个 PPT</p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            功能亮点
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-8 rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            使用流程
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {usecases.map((usecase, index) => (
              <div key={index} className="relative">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {usecase.step}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{usecase.title}</h3>
                    <p className="text-gray-600">{usecase.description}</p>
                  </div>
                </div>
                {index < usecases.length - 1 && (
                  <div className="hidden md:block absolute top-6 right-0 w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent -z-10" style={{ left: "50%", top: "1.5rem" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            准备好了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            立即开始创建你的第一份 AI 生成的 PPT
          </p>
          <button
            onClick={handleGenerate}
            className="px-8 py-4 bg-white text-blue-600 rounded-xl hover:shadow-lg transition font-bold text-lg"
          >
            立即生成 →
          </button>
        </div>
      </section>
    </div>
  );
}

