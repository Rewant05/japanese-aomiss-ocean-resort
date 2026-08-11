import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function SpaExperience() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left: Working Spa Photograph */}
        <div className="lg:col-span-5 relative order-2 lg:order-1">
          <div className="relative rounded-2xl overflow-hidden border-2 border-coral-400/50 shadow-[0_0_50px_rgba(255,126,126,0.25)] bg-ocean-950 transform hover:scale-[1.02] transition-transform duration-500">
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <Image
                src="/images/marine_spa_thalasso.png"
                alt="海洋ミネラルタラソスパ 海月 のトリートメントルーム"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-transparent to-transparent opacity-75" />
            </div>

            <div className="p-6 space-y-3 bg-ocean-900/90 backdrop-blur border-t border-coral-400/20">
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="px-3 py-1 rounded bg-coral-500/20 text-coral-300 font-bold border border-coral-400/30">
                  音響浮遊カプセルプール
                </span>
                <span className="text-pearl-silver text-[11px]">事前予約限定施術</span>
              </div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                遠くのクジラたちの歌声を聞く瞑想浴
              </h3>
              <p className="text-xs text-pearl-silver/80 leading-relaxed font-sans">
                人体の塩分濃度と完璧に同一化されたミネラル浮遊プールの中で、心身のあらゆる重力を解き放ちます。
              </p>
            </div>
          </div>
        </div>

        {/* Right: Japanese Editorial Text */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-900 border border-coral-400/40 text-coral-300 text-xs font-sans tracking-widest uppercase">
            <span>タラソテラピー及び海洋ミネラル静養</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
            海洋深層水の豊富ミネラルで、<br />
            <span className="coral-gradient-text">心身の奥まで生まれ変わる。</span>
          </h2>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans pt-1">
            タラソ海洋スパ「海月（うみづき）」では、水深六百メートルから汲み上げられたピュアな海洋深層水のミネラル（マグネシウム・カリウム等）を濃縮配合した施術プログラムを開発。確かなフルハンドセラピストによる温熱スクラブと浮遊プールで、魂の疲弊までをやさしく洗い流します。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-coral-400/15 text-xs font-sans text-left">
            <div className="space-y-2 bg-ocean-950/70 p-4 rounded border border-coral-400/15">
              <span className="text-coral-300 font-bold block text-sm">天然サンゴソルト 磨きトリートメント</span>
              <p className="text-pearl-silver/80 leading-relaxed text-xs">
                細かい粒子に精製された沖縄産サンゴピンクソルトが、お肌に驚くほどの透明感とみずみずしさを再生させます。
              </p>
            </div>
            <div className="space-y-2 bg-ocean-950/70 p-4 rounded border border-coral-400/15">
              <span className="text-white font-bold block text-sm">ご夫婦 ・ パートナー様 完全貸切VIP室</span>
              <p className="text-pearl-silver/80 leading-relaxed text-xs">
                お二人だけの広々としたオーシャンビュー施術室で、温熱インフィニティバスと共に味わう記念日プランをご用意しております。
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="/spa" className="btn-aqua !py-3.5 !px-8 !text-xs font-bold w-full sm:w-auto text-center font-serif">
              タラソ海洋スパ「海月」のメニュー詳細へ &rarr;
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
