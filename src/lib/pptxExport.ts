import PptxGenJS from "pptxgenjs";
import { Project, Slide } from "./types";

interface SlideOptions {
  bgColor?: string;
  textColor?: string;
}

const STYLE_COLORS: Record<string, SlideOptions> = {
  minimal_white: { bgColor: "FFFFFF", textColor: "1a1a1a" },
  business_blue: { bgColor: "F0F4FB", textColor: "003366" },
  tech_black: { bgColor: "1a1a1a", textColor: "FFFFFF" },
  vibrant_gradient: { bgColor: "E8F4F8", textColor: "2c3e50" },
  premium_gray: { bgColor: "F5F5F5", textColor: "333333" },
};

function getStyleColors(visualStyle: string): SlideOptions {
  return STYLE_COLORS[visualStyle] || STYLE_COLORS.minimal_white;
}

function addCoverSlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 1.8,
    w: 9,
    h: 1.5,
    fontSize: 54,
    bold: true,
    color: styleOptions.textColor,
    align: "center",
    fontFace: "Microsoft YaHei",
  });

  // 副标题
  if (slide.subtitle) {
    layout.addText(slide.subtitle, {
      x: 0.5,
      y: 3.5,
      w: 9,
      h: 1,
      fontSize: 24,
      color: styleOptions.textColor,
      align: "center",
      fontFace: "Microsoft YaHei",
      opacity: 0.7,
    });
  }
}

function addAgendaSlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 0.4,
    w: 9,
    h: 0.6,
    fontSize: 40,
    bold: true,
    color: styleOptions.textColor,
    fontFace: "Microsoft YaHei",
  });

  // 分割线
  layout.addShape(prs.ShapeType.line, {
    x: 0.5,
    y: 1.1,
    w: 9,
    h: 0,
    line: { color: styleOptions.textColor, width: 2 },
  });

  // 项目列表
  const bullets = slide.bullets || [];
  const startY = 1.4;
  const lineHeight = 0.6;

  bullets.forEach((bullet, index) => {
    layout.addText(`• ${bullet}`, {
      x: 1,
      y: startY + index * lineHeight,
      w: 8.5,
      h: lineHeight,
      fontSize: 20,
      color: styleOptions.textColor,
      fontFace: "Microsoft YaHei",
    });
  });
}

function addContentSlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 0.4,
    w: 9,
    h: 0.6,
    fontSize: 40,
    bold: true,
    color: styleOptions.textColor,
    fontFace: "Microsoft YaHei",
  });

  // 分割线
  layout.addShape(prs.ShapeType.line, {
    x: 0.5,
    y: 1.1,
    w: 9,
    h: 0,
    line: { color: styleOptions.textColor, width: 2 },
  });

  // 副标题（如果有）
  if (slide.subtitle) {
    layout.addText(slide.subtitle, {
      x: 0.5,
      y: 1.3,
      w: 9,
      h: 0.4,
      fontSize: 18,
      color: styleOptions.textColor,
      fontFace: "Microsoft YaHei",
      italic: true,
    });
  }

  // 项目列表
  const bullets = slide.bullets || [];
  const startY = slide.subtitle ? 1.9 : 1.4;
  const lineHeight = 0.55;

  bullets.forEach((bullet, index) => {
    layout.addText(`• ${bullet}`, {
      x: 1,
      y: startY + index * lineHeight,
      w: 8.5,
      h: lineHeight,
      fontSize: 18,
      color: styleOptions.textColor,
      fontFace: "Microsoft YaHei",
    });
  });
}

function addTwoColumnSlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 0.4,
    w: 9,
    h: 0.6,
    fontSize: 40,
    bold: true,
    color: styleOptions.textColor,
    fontFace: "Microsoft YaHei",
  });

  // 分割线
  layout.addShape(prs.ShapeType.line, {
    x: 0.5,
    y: 1.1,
    w: 9,
    h: 0,
    line: { color: styleOptions.textColor, width: 2 },
  });

  const contentStartY = 1.4;
  const colWidth = 4;
  const spacing = 0.5;

  // 左列
  if (slide.leftTitle) {
    layout.addText(slide.leftTitle, {
      x: 0.5,
      y: contentStartY,
      w: colWidth,
      h: 0.5,
      fontSize: 22,
      bold: true,
      color: styleOptions.textColor,
      fontFace: "Microsoft YaHei",
    });

    const leftBullets = slide.leftBullets || [];
    const lineHeight = 0.45;
    leftBullets.forEach((bullet, index) => {
      layout.addText(`• ${bullet}`, {
        x: 0.7,
        y: contentStartY + 0.6 + index * lineHeight,
        w: colWidth - 0.4,
        h: lineHeight,
        fontSize: 16,
        color: styleOptions.textColor,
        fontFace: "Microsoft YaHei",
      });
    });
  }

  // 右列
  if (slide.rightTitle) {
    layout.addText(slide.rightTitle, {
      x: 5 + spacing,
      y: contentStartY,
      w: colWidth,
      h: 0.5,
      fontSize: 22,
      bold: true,
      color: styleOptions.textColor,
      fontFace: "Microsoft YaHei",
    });

    const rightBullets = slide.rightBullets || [];
    const lineHeight = 0.45;
    rightBullets.forEach((bullet, index) => {
      layout.addText(`• ${bullet}`, {
        x: 5 + spacing + 0.2,
        y: contentStartY + 0.6 + index * lineHeight,
        w: colWidth - 0.4,
        h: lineHeight,
        fontSize: 16,
        color: styleOptions.textColor,
        fontFace: "Microsoft YaHei",
      });
    });
  }
}

function addComparisonSlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 0.4,
    w: 9,
    h: 0.6,
    fontSize: 40,
    bold: true,
    color: styleOptions.textColor,
    fontFace: "Microsoft YaHei",
  });

  // 分割线
  layout.addShape(prs.ShapeType.line, {
    x: 0.5,
    y: 1.1,
    w: 9,
    h: 0,
    line: { color: styleOptions.textColor, width: 2 },
  });

  const tableX = 0.5;
  const tableY = 1.4;
  const tableW = 9;
  const tableH = 3.8;
  const colW = tableW / 2;

  const data = [
    [
      { text: slide.leftTitle || "选项 1", options: { bold: true, fontSize: 18, color: styleOptions.textColor } },
      { text: slide.rightTitle || "选项 2", options: { bold: true, fontSize: 18, color: styleOptions.textColor } },
    ],
  ];

  const maxRows = Math.max(slide.leftBullets?.length || 0, slide.rightBullets?.length || 0);
  for (let i = 0; i < maxRows; i++) {
    data.push([
      { text: slide.leftBullets?.[i] || "", options: { fontSize: 16, color: styleOptions.textColor } },
      { text: slide.rightBullets?.[i] || "", options: { fontSize: 16, color: styleOptions.textColor } },
    ]);
  }

  layout.addTable(data, {
    x: tableX,
    y: tableY,
    w: tableW,
    h: tableH,
    colW: [colW, colW],
    border: { pt: 1, color: styleOptions.textColor },
    fill: { color: styleOptions.bgColor },
    align: "center",
    valign: "middle",
    fontFace: "Microsoft YaHei",
  });
}

function addSummarySlide(slide: Slide, styleOptions: SlideOptions): void {
  const layout = prs.addSlide();
  layout.background = { color: styleOptions.bgColor };

  // 标题
  layout.addText(slide.title, {
    x: 0.5,
    y: 1.8,
    w: 9,
    h: 1.2,
    fontSize: 54,
    bold: true,
    color: styleOptions.textColor,
    align: "center",
    fontFace: "Microsoft YaHei",
  });

  // 副标题
  if (slide.subtitle) {
    layout.addText(slide.subtitle, {
      x: 0.5,
      y: 3.3,
      w: 9,
      h: 0.8,
      fontSize: 28,
      color: styleOptions.textColor,
      align: "center",
      fontFace: "Microsoft YaHei",
      opacity: 0.7,
    });
  }
}

export function exportToPPTX(project: Project, filename: string): void {
  const prsNew = new PptxGenJS();
  prsNew.defineLayout({ name: "LAYOUT1", width: 10, height: 5.625 });
  prsNew.setDefaultLayout({ name: "LAYOUT1" });

  const styleOptions = getStyleColors(project.visualStyle);

  project.slides.forEach((slide) => {
    switch (slide.type) {
      case "cover":
        addCoverSlide(slide, styleOptions);
        break;
      case "agenda":
        addAgendaSlide(slide, styleOptions);
        break;
      case "content":
        addContentSlide(slide, styleOptions);
        break;
      case "two_column":
        addTwoColumnSlide(slide, styleOptions);
        break;
      case "comparison":
        addComparisonSlide(slide, styleOptions);
        break;
      case "summary":
        addSummarySlide(slide, styleOptions);
        break;
      default:
        addContentSlide(slide, styleOptions);
    }
  });

  prsNew.save({ fileName: `${filename}.pptx` });
}
