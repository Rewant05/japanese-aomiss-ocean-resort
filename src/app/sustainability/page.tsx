import React from "react";
import SustainabilitySection from "@/components/SustainabilitySection";
import ReservationCTA from "@/components/ReservationCTA";

export default function SustainabilityPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-teal-400 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-teal-400/30 font-semibold">
          持続可能な海洋生態系保護ポリシー
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          美しき白サンゴを、<br />
          <span className="aqua-gradient-text">未来千年の子世代へと受け継ぐ。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          蒼海リゾートのご滞在は、海を愛しあがめる慈善のステップと完全同義です。宿泊プラン費用に統合された「海洋保全協力金」を水源に、天然サンゴの卵着床支援、漁場の保護、そして循環型排水システムの徹底を実行しております。
        </p>
      </div>

      <div className="-mt-8">
        <SustainabilitySection />
      </div>

      <div className="max-w-5xl mx-auto space-y-10 bg-ocean-900/80 p-8 sm:p-14 rounded-2xl border border-teal-400/25 shadow-2xl">
        <h3 className="text-2xl font-serif font-bold text-white border-b border-teal-400/20 pb-4">当リゾートの環境活動および研究成果</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs sm:text-sm">
          <div className="space-y-2 bg-ocean-950 p-6 rounded-xl border border-teal-400/15">
            <h4 className="text-teal-300 font-serif font-bold text-lg">二千株を超える天然サンゴの海中株主定着</h4>
            <p className="text-pearl-silver/90 leading-relaxed">
              客室正面のサンゴ庭園ナーサリーから、過去五年間にわたって二千を超える元気なミドリシキ・テーブルサンゴが自然海洋へと還されました。
            </p>
          </div>
          <div className="space-y-2 bg-ocean-950 p-6 rounded-xl border border-teal-400/15">
            <h4 className="text-teal-300 font-serif font-bold text-lg">太陽光および洋上バイオ風力エネルギー活用</h4>
            <p className="text-pearl-silver/90 leading-relaxed">
              水面上のラウンジ施設および浮体式ユニットによって生産される自然グリーンエネルギーが、館内の電力・空調システムの七割以上を自給いたします。
            </p>
          </div>
        </div>
      </div>

      <ReservationCTA />
    </div>
  );
}
