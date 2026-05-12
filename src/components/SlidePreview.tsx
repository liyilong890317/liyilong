"use client";

import { Slide } from "@/src/lib/types";
import { cn } from "@/src/lib/utils";

interface SlidePreviewProps {
  slide: Slide;
  isActive?: boolean;
  onClick?: () => void;
  visualStyle?: string;
}

const STYLE_COLORS: Record<string, { bg: string; text: string }> = {
  minimal_white: { bg: "#FFFFFF", text: "#1a1a1a" },
  business_blue: { bg: "#F0F4FB", text: "#003366" },
  tech_black: { bg: "#1a1a1a", text: "#FFFFFF" },
  vibrant_gradient: { bg: "#E8F4F8", text: "#2c3e50" },
  premium_gray: { bg: "#F5F5F5", text: "#333333" },
};

export default function SlidePreview({ slide, isActive, onClick, visualStyle = "minimal_white" }: SlidePreviewProps) {
  const colors = STYLE_COLORS[visualStyle] || STYLE_COLORS.minimal_white;

  const renderContent = () => {
    switch (slide.type) {
      case "cover":
        return (
          <div className="flex flex-col justify-center items-center h-full gap-2">
            <div className="text-lg font-bold line-clamp-2 text-center px-2">{slide.title}</div>
            {slide.subtitle && <div className="text-xs text-center opacity-60 line-clamp-1">{slide.subtitle}</div>}
          </div>
        );
      case "agenda":
      case "content":
        return (
          <div className="p-3 h-full flex flex-col gap-1">
            <div className="font-bold text-sm line-clamp-1">{slide.title}</div>
            <div className="text-xs opacity-70 space-y-1">
              {(slide.bullets || []).slice(0, 3).map((bullet, i) => (
                <div key={i} className="line-clamp-1">
                  • {bullet}
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="p-3 h-full">
            <div className="font-bold text-sm line-clamp-2">{slide.title}</div>
          </div>
        );
    }
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "aspect-video rounded-lg border-2 cursor-pointer transition-all overflow-hidden",
        isActive ? "border-blue-600 shadow-lg" : "border-gray-300 hover:border-gray-400",
      )}
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
      }}
    >
      {renderContent()}
    </div>
  );
}
