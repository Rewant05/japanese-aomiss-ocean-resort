import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function MarineDining() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left: Editorial Content */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-900 border border-gold-soft/40 text-gold-soft text-xs font-sans tracking-widest uppercase">
            <span>四季の魚介と海中貯蔵ワイン</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
            揺らめく海中アーチで味わう、<br />
            <span className="gold-gradient-text">海中レストラン「深龍宮」。</span>
          </h2>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans pt-1">
            頭上三百六十度を水深二十五メートルの天然自然海流が覆う極上のダイニング「深龍宮」。地元沖縄・奄美の厳選された近海一本釣り魚介、久米島産活き車海老、石垣牛フィレ肉を、日本近海ならではの会席仕立てでご提供申し上げます。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-aqua-300/15 text-xs font-sans text-left">
            <div className="space-y-2 bg-ocean-950/70 p-4 rounded border border-aqua-300/10">
              <span className="text-gold-soft font-bold block text-sm">海中熟成セラー ・ 奇跡の古酒</span>
              <p className="text-pearl-silver/80 leading-relaxed text-xs">
                水温一定の海中で半年以上間寝かせた「海中貯蔵ヴィンテージキュヴェ」を専任ソムリエがお料理に合わせてグラスへとペアリングいたします。
              </p>
            </div>
            <div className="space-y-2 bg-ocean-950/70 p-4 rounded border border-aqua-300/10">
              <span className="text-aqua-300 font-bold block text-sm">客室直行出張プライベートシェフ</span>
              <p className="text-pearl-silver/80 leading-relaxed text-xs">
                お部屋から一歩も外に出られたくないお客様には、専任シェフが客室のカウンターまで出向き、目の前で出来たての旬肴を整えます。
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="/dining" className="btn-aqua !py-3.5 !px-8 !text-xs font-bold w-full sm:w-auto text-center font-serif">
              「深龍宮」お品書きと献立詳細を拝見する &rarr;
            </Link>
          </div>
        </div>

        {/* Right: Working Dining Photograph */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border-2 border-gold-soft/50 shadow-[0_0_50px_rgba(212,175,55,0.25)] bg-ocean-950 transform hover:scale-[1.02] transition-transform duration-500">
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <Image
                src="/images/underwater_restaurant_dining.png"
                alt="海中レストラン 深龍宮 の会席料理と店内景観"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-transparent to-transparent opacity-75" />
            </div>

            <div className="p-6 space-y-3 bg-ocean-900/90 backdrop-blur border-t border-gold-soft/20">
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="px-2.5 py-1 rounded bg-amber-500/20 text-gold-soft font-bold border border-gold-soft/30">
                  夕宵の極みコース「深美」
                </span>
                <span className="text-pearl-silver text-[11px]">営業時間：17:30〜23:00</span>
              </div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                魚たちを目の前にした、未曾有の晩餐
              </h3>
              <p className="text-xs text-pearl-silver/80 leading-relaxed font-sans">
                季節ごとの禁漁期間と海洋生態系バランスを遵守した「持続可能な魚介調達」にのみ固辞しています。心に残る祝賀をおつくりいたします。
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
