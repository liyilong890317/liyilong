"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getCredits } from "@/src/lib/storage";

export default function Navbar() {
  const [credits, setCredits] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCredits(getCredits());
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">PP</span>
          </div>
          <span className="font-bold text-lg text-gray-900">PPTCraft AI</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link href="/generate" className="text-gray-700 hover:text-gray-900 transition">
            生成PPT
          </Link>
          <Link href="/projects" className="text-gray-700 hover:text-gray-900 transition">
            我的作品
          </Link>
          <Link href="/credits" className="text-gray-700 hover:text-gray-900 transition">
            积分中心
          </Link>
          <Link
            href="/credits"
            className="ml-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition"
          >
            {mounted ? `${credits} 积分` : "加载中..."}
          </Link>
        </div>
      </div>
    </nav>
  );
}
