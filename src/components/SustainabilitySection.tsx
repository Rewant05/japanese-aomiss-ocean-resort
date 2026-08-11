import React from "react";
import Link from "next/link";

export default function SustainabilitySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="bg-gradient-to-r from-ocean-900 via-[#0B253E] to-ocean-900 rounded-2xl border border-teal-400/40 p-8 sm:p-14 shadow-2xl space-y-12 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-950/80 border border-teal-400/40 text-teal-300 text-xs font-sans tracking-widest">
            <span>&bull;</span>
            <span className="font-semibold">持続可能な海洋観光及びサンゴ保護宣言</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
            私たちが愛する美ら海を、<br />
            <span className="aqua-gradient-text">次の千年へ繋ぐ誓い。</span>
          </h2>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans pt-1">
            蒼海リゾートでは、最高峰の歓びと自然生態系の永続的な共栄を両立させています。すべてのご滞在費用に自動組み込みされている「海洋保全協力金」は、百パーセント全額が周囲の天然サンゴ再生および海洋クリーンプログラムの直販出資として運用されます。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm font-sans relative z-10">
          <div className="bg-ocean-950/80 p-6 rounded-lg border border-teal-400/20 space-y-3">
            <span className="text-teal-300 font-sans text-xs block font-bold">第一方針 ・ 天然サンゴ養殖所</span>
            <h4 className="font-serif text-base font-bold text-white">専属海洋生物学者によるサンゴ育成</h4>
            <p className="text-xs text-pearl-silver/80 leading-relaxed">
              客室ウィンドウの前に広がる庭園は、自社研究施設で卵から着床させた二十種類超の天然サンゴ育成ナーサリー（養殖所）となっています。
            </p>
          </div>

          <div className="bg-ocean-950/80 p-6 rounded-lg border border-teal-400/20 space-y-3">
            <span className="text-aqua-300 font-sans text-xs block font-bold">第二方針 ・ 干潮時リーフ散策</span>
            <h4 className="font-serif text-base font-bold text-white">学者と共に歩く干潮時の海中授業</h4>
            <p className="text-xs text-pearl-silver/80 leading-relaxed">
              ご宿泊のお客様無料特典であるリーフ散策体験では、干潮時の天然礁にて生態系の豊かな循環と美しさを実際に触れ、学ぶ感動をご提示します。
            </p>
          </div>

          <div className="bg-ocean-950/80 p-6 rounded-lg border border-teal-400/20 space-y-3">
            <span className="text-gold-soft font-sans text-xs block font-bold">第三方針 ・ 完全循環型浄化</span>
            <h4 className="font-serif text-base font-bold text-white">海へ排水を出さないクリーンシステム</h4>
            <p className="text-xs text-pearl-silver/80 leading-relaxed">
              館内の生活および浴用洗浄排水は、宇宙ステーション規格の多重ろ過とバイオ酵素還元を経るため、海へと有害排水が一滴も流出しない環境基準を確立しています。
            </p>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-teal-400/20 text-xs">
          <span className="font-sans text-pearl-silver font-semibold">
            &bull; 環境NPO及び大学研究機関との共同パートナーシップ報告書 公開対応中
          </span>
          <Link href="/sustainability" className="btn-outline-aqua !text-xs !py-2.5 !px-8 w-full sm:w-auto text-center font-bold font-serif">
            サステナビリティ理念の詳細と成果 &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
