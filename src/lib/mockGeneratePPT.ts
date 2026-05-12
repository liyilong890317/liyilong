import { Project, Slide, Scene, ContentStyle, VisualStyle, POINTS_COST } from "./types";
import { generateId, formatDateTime } from "./utils";

const topicTemplates: Record<Scene, (topic: string) => string[]> = {
  company_report: (topic) => [
    `${topic} 2026 年度经营分析`,
    `${topic} 核心业务进展`,
    `${topic} 市场表现回顾`,
    `${topic} 存在的主要问题`,
    `${topic} 下一步战略方向`,
  ],
  business_plan: (topic) => [
    `${topic} 商业计划书`,
    `${topic} 的市场机会`,
    `${topic} 的商业模式`,
    `${topic} 的财务预测`,
    `${topic} 的竞争优势`,
  ],
  financing_pitch: (topic) => [
    `${topic} 融资路演`,
    `${topic} 的市场需求`,
    `${topic} 的产品价值`,
    `${topic} 的商业模式`,
    `${topic} 的融资计划`,
  ],
  course_training: (topic) => [
    `${topic} 课程介绍`,
    `${topic} 的核心内容`,
    `${topic} 的学习目标`,
    `${topic} 的实战案例`,
    `${topic} 的总结与展望`,
  ],
  thesis_defense: (topic) => [
    `${topic} 研究课题`,
    `${topic} 的研究背景`,
    `${topic} 的研究方法`,
    `${topic} 的研究成果`,
    `${topic} 的创新贡献`,
  ],
  product_intro: (topic) => [
    `${topic} 产品介绍`,
    `${topic} 的产品特性`,
    `${topic} 的使用场景`,
    `${topic} 的竞争优势`,
    `${topic} 的定价策略`,
  ],
  industry_analysis: (topic) => [
    `${topic} 行业分析报告`,
    `${topic} 市场现状分析`,
    `${topic} 产业链结构`,
    `${topic} 竞争格局分析`,
    `${topic} 发展趋势预测`,
  ],
  project_proposal: (topic) => [
    `${topic} 项目方案建议`,
    `${topic} 的项目背景`,
    `${topic} 的解决方案`,
    `${topic} 的实施计划`,
    `${topic} 的预期效益`,
  ],
};

const bulletPoints: Record<string, string[]> = {
  introduction: [
    "深刻理解市场需求，精准把握用户痛点",
    "建立完整的产品体系，提升用户体验",
    "通过数据驱动优化，实现业务增长",
    "形成核心竞争力，打造行业优势",
  ],
  benefits: [
    "提高工作效率，节省 40% 时间成本",
    "降低运营成本，增加 30% 利润空间",
    "改善用户体验，提升满意度指数",
    "加快市场扩张，拓展新的收入来源",
  ],
  challenges: [
    "市场竞争加剧，需要差异化竞争",
    "用户需求多样化，产品迭代压力大",
    "技术发展速度快，需要持续创新",
    "人才争夺激烈，团队建设有难度",
  ],
  solutions: [
    "加大研发投入，打造创新产品体系",
    "建立完善的运营体系，提升执行效率",
    "建立数据分析平台，驱动精细运营",
    "建立人才激励机制，吸引顶尖人才",
  ],
  forecast: [
    "预计 2026 年收入增长 50%，达到目标市场份额",
    "用户规模突破 100 万，成为行业领先者",
    "建立完整的生态系统，形成网络效应",
    "实现盈利目标，创造长期投资价值",
  ],
};

function generateSlides(
  topic: string,
  slideCount: number,
  scene: Scene,
  contentStyle: ContentStyle,
): Slide[] {
  const slides: Slide[] = [];
  const templates = topicTemplates[scene](topic);

  // 1. 封面页
  slides.push({
    id: generateId(),
    page: 1,
    type: "cover",
    title: `${topic}`,
    subtitle: `AI 自动生成演示文稿`,
  });

  // 2. 目录页
  const agendaItems = templates.slice(0, Math.min(5, slideCount - 2));
  slides.push({
    id: generateId(),
    page: 2,
    type: "agenda",
    title: "目录",
    bullets: agendaItems,
  });

  // 3-N. 内容页
  const contentPageCount = slideCount - 3;

  for (let i = 0; i < contentPageCount; i++) {
    const pageNum = i + 3;
    let bullets: string[] = [];

    if (i === 0) {
      bullets =
        contentStyle === "professional"
          ? bulletPoints.introduction.slice(0, 3)
          : contentStyle === "sales_persuasion"
            ? bulletPoints.benefits.slice(0, 3)
            : bulletPoints.introduction.slice(0, 4);
    } else if (i === 1) {
      bullets =
        contentStyle === "academic"
          ? bulletPoints.challenges.slice(0, 3)
          : bulletPoints.solutions.slice(0, 3);
    } else {
      bullets =
        i % 2 === 0
          ? bulletPoints.benefits.slice(0, 3)
          : bulletPoints.forecast.slice(0, 3);
    }

    const slideType: "content" | "two_column" | "comparison" =
      i % 3 === 0 && i > 0 ? "two_column" : i % 3 === 1 && i > 0 ? "comparison" : "content";

    if (slideType === "content") {
      slides.push({
        id: generateId(),
        page: pageNum,
        type: "content",
        title: templates[Math.min(i, templates.length - 1)],
        bullets,
      });
    } else if (slideType === "two_column") {
      slides.push({
        id: generateId(),
        page: pageNum,
        type: "two_column",
        title: templates[Math.min(i, templates.length - 1)],
        leftTitle: "核心优势",
        leftBullets: bullets.slice(0, 2),
        rightTitle: "市场机会",
        rightBullets: bullets.slice(2),
      });
    } else {
      slides.push({
        id: generateId(),
        page: pageNum,
        type: "comparison",
        title: templates[Math.min(i, templates.length - 1)],
        leftTitle: "传统方案",
        leftBullets: ["流程复杂", "周期长", "成本高"],
        rightTitle: "我们的方案",
        rightBullets: ["简单易用", "高效快速", "成本低"],
      });
    }
  }

  // N+1. 总结页
  slides.push({
    id: generateId(),
    page: slideCount,
    type: "summary",
    title: "谢谢观看",
    subtitle: "欢迎交流反馈",
  });

  return slides;
}

export function mockGeneratePPT(
  topic: string,
  scene: Scene,
  slideCount: number,
  contentStyle: ContentStyle,
  visualStyle: VisualStyle,
): Project {
  const projectId = generateId();
  const now = new Date().toISOString();
  const pointsUsed = POINTS_COST[slideCount as keyof typeof POINTS_COST] || 20;

  const slides = generateSlides(topic, slideCount, scene, contentStyle);

  const project: Project = {
    id: projectId,
    title: topic,
    subtitle: `AI 自动生成的 ${slideCount} 页 ${scene} PPT`,
    scene,
    slideCount,
    visualStyle,
    contentStyle,
    createdAt: now,
    updatedAt: now,
    pointsUsed,
    slides,
  };

  return project;
}
