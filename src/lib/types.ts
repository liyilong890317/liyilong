export type SlideType = "cover" | "agenda" | "content" | "two_column" | "comparison" | "summary";

export interface Slide {
  id: string;
  page: number;
  type: SlideType;
  title: string;
  subtitle?: string;
  bullets?: string[];
  leftTitle?: string;
  leftBullets?: string[];
  rightTitle?: string;
  rightBullets?: string[];
  speakerNotes?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  scene: string;
  slideCount: number;
  visualStyle: string;
  contentStyle: string;
  createdAt: string;
  updatedAt: string;
  pointsUsed: number;
  slides: Slide[];
}

export type Scene = "company_report" | "business_plan" | "financing_pitch" | "course_training" | "thesis_defense" | "product_intro" | "industry_analysis" | "project_proposal";

export type ContentStyle = "professional" | "concise_business" | "consulting" | "academic" | "sales_persuasion";

export type VisualStyle = "minimal_white" | "business_blue" | "tech_black" | "vibrant_gradient" | "premium_gray";

export const POINTS_COST = {
  6: 20,
  10: 40,
  15: 60,
} as const;

export const SCENE_MAP: Record<Scene, string> = {
  company_report: "工作汇报",
  business_plan: "商业计划书",
  financing_pitch: "融资路演",
  course_training: "课程培训",
  thesis_defense: "论文答辩",
  product_intro: "产品介绍",
  industry_analysis: "行业分析",
  project_proposal: "项目方案",
};

export const CONTENT_STYLE_MAP: Record<ContentStyle, string> = {
  professional: "专业正式",
  concise_business: "简洁商务",
  consulting: "咨询顾问风",
  academic: "学术严谨",
  sales_persuasion: "销售说服型",
};

export const VISUAL_STYLE_MAP: Record<VisualStyle, string> = {
  minimal_white: "极简白色",
  business_blue: "商务蓝",
  tech_black: "科技黑",
  vibrant_gradient: "活力渐变",
  premium_gray: "高级灰",
};
