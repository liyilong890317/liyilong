"use client";

import { useEffect, useState } from "react";
import { getCredits, addCredits } from "@/src/lib/storage";

const packages = [
  { name: "体验包", price: 9.9, credits: 100, popular: false },
  { name: "标准包", price: 29.9, credits: 350, popular: true },
  { name: "专业包", price: 59.9, credits: 800, popular: false },
  { name: "高级包", price: 99, credits: 1500, popular: false },
];

const creditPlans = [
  { name: "注册默认", credits: 100 },
  { name: "生成 6 页 PPT", credits: -20 },
  { name: "生成 10 页 PPT", credits: -40 },
  { name: "生成 15 页 PPT", credits: -60 },
  { name: "导出 PPTX", credits: 0 },
];

export default function CreditsPage() {
  const [credits, setCredits] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [charging, setCharging] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    setCredits(getCredits());
  }, []);

  const handleCharge = (pkg: (typeof packages)[0]) => {
    setCharging(pkg.name);

    // 模拟充值延迟
    setTimeout(() => {
      if (
        confirm(
          `当前为测试环境，是否模拟充值 "${pkg.name}"？\n\n付款：¥${pkg.price}\n获得：${pkg.credits} 积分`,
        )
      ) {
        const newCredits = addCredits(pkg.credits);
        setCredits(newCredits);
        alert(`充值成功！您获得了 ${pkg.credits} 积分`);
      }
      setCharging(null);
    }, 300);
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
      {/* 积分展示 */}
      <div className="mb-16 text-center">
        <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl px-12 py-8">
          <p className="text-lg mb-2 opacity-90">当前积分余额</p>
          <p className="text-6xl font-bold">{credits}</p>
          <p className="text-sm mt-2 opacity-75">足以生成 {Math.floor(credits / 20)} 个 PPT</p>
        </div>
      </div>

      {/* 充值套餐 */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">选择充值套餐</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-xl p-8 border-2 transition ${
                pkg.popular
                  ? "border-blue-600 bg-blue-50 relative"
                  : "border-gray-300 bg-white hover:border-gray-400"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    热选
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
              <p className="text-4xl font-bold text-blue-600 mb-2">
                {pkg.credits}
                <span className="text-sm text-gray-600 ml-1">积分</span>
              </p>
              <p className="text-gray-600 mb-6">¥{pkg.price}</p>

              <button
                onClick={() => handleCharge(pkg)}
                disabled={charging === pkg.name}
                className={`w-full py-3 rounded-lg font-bold transition ${
                  pkg.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-300 text-gray-900 hover:bg-gray-50"
                } disabled:opacity-50`}
              >
                {charging === pkg.name ? "处理中..." : "立即充值"}
              </button>

              <p className="text-xs text-gray-600 mt-4 text-center">
                ≈ ¥{(pkg.price / pkg.credits).toFixed(3)}/积分
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 积分说明 */}
      <section className="bg-gray-50 rounded-xl p-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">💡 积分说明</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">积分规则</h3>
            <ul className="space-y-3">
              {creditPlans.map((plan, index) => (
                <li key={index} className="flex justify-between items-center text-gray-700">
                  <span>{plan.name}</span>
                  <span
                    className={`font-bold ${
                      plan.credits > 0
                        ? "text-green-600"
                        : plan.credits < 0
                          ? "text-red-600"
                          : "text-gray-600"
                    }`}
                  >
                    {plan.credits > 0 ? "+" : ""}{plan.credits === 0 ? "免费" : plan.credits}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">常见问题</h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                <strong>Q: 积分有有效期吗？</strong>
                <p className="mt-1">A: 暂无有效期限制</p>
              </li>
              <li>
                <strong>Q: 支持退款吗？</strong>
                <p className="mt-1">A: 目前不支持退款，请谨慎充值</p>
              </li>
              <li>
                <strong>Q: 购买哪个套餐最划算？</strong>
                <p className="mt-1">A: 标准包性价比最高</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 提示 */}
      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
        <p className="text-sm text-blue-900">
          <strong>🔔 提示：</strong>
          当前为测试环境，充值点击确认后会直接增加积分，不涉及真实支付。点击"立即充值"按钮会弹出确认框。
        </p>
      </div>
    </div>
  );
}
