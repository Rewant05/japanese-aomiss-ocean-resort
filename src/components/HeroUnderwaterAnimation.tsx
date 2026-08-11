"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroUnderwaterAnimation() {
  return (
    <section className="relative w-full min-h-[92vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      
      {/* Deep Ocean Blue Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030A14] via-ocean-900 to-ocean-950 -z-30" />

      {/* Sunlight Caustic Rays Simulation */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-400/15 via-aqua-400/5 to-transparent blur-2xl pointer-events-none -z-20 caustic-wave" />
      
      {/* Decorative ambient glowing coral reflections */}
      <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-coral-400/10 rounded-full blur-3xl pointer-events-none -z-20" />
      <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-aqua-400/15 rounded-full blur-3xl pointer-events-none -z-20" />

      {/* Floating Bubbles Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 text-aqua-300/30">
        <div className="bubble-rise absolute left-[10%] bottom-0 w-3 h-3 rounded-full border border-aqua-300/60 bg-aqua-300/20 shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ animationDelay: "0s" }}></div>
        <div className="bubble-rise absolute left-[25%] bottom-0 w-5 h-5 rounded-full border border-aqua-300/70 bg-aqua-300/15 shadow-[0_0_12px_rgba(34,211,238,0.6)]" style={{ animationDelay: "1.5s" }}></div>
        <div className="bubble-rise absolute left-[45%] bottom-0 w-2 h-2 rounded-full border border-aqua-300/80 bg-aqua-300/30" style={{ animationDelay: "3.2s" }}></div>
        <div className="bubble-rise absolute left-[70%] bottom-0 w-6 h-6 rounded-full border border-aqua-300/50 bg-aqua-300/10 shadow-[0_0_15px_rgba(34,211,238,0.4)]" style={{ animationDelay: "0.8s" }}></div>
        <div className="bubble-rise absolute left-[88%] bottom-0 w-4 h-4 rounded-full border border-aqua-300/60 bg-aqua-300/20" style={{ animationDelay: "2.1s" }}></div>
      </div>

      {/* Swimming Fish Silhouettes */}
      <div className="absolute inset-0 pointer-events-none -z-15 overflow-hidden text-aqua-300/20 opacity-40">
        <div className="fish-swim absolute top-1/4 -left-32 flex items-center gap-4">
          <svg className="w-12 h-6 fill-current transform -scale-x-100" viewBox="0 0 24 24">
            <path d="M22 12c-4-4-8-6-14-3-3 1.5-6 1.5-8 3 2 1.5 5 1.5 8 3 6 3 10 1 14-3zm-17 0c-1-1-2-1-3 0 1 1 2 1 3 0z" />
          </svg>
          <svg className="w-8 h-4 fill-current transform -scale-x-100 mt-3" viewBox="0 0 24 24">
            <path d="M22 12c-4-4-8-6-14-3-3 1.5-6 1.5-8 3 2 1.5 5 1.5 8 3 6 3 10 1 14-3zm-17 0c-1-1-2-1-3 0 1 1 2 1 3 0z" />
          </svg>
        </div>
      </div>

      {/* Main Hero Content & Working Image Showcase Container */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Japanese Editorial Text & CTAs */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-ocean-900/80 border border-aqua-300/40 text-aqua-300 text-xs font-sans tracking-widest shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            <span className="w-2 h-2 rounded-full bg-aqua-300 animate-pulse"></span>
            <span className="font-semibold">日本初 ・ 水深三十メートルの最高峰海中リゾート</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-pearl-white tracking-wider leading-[1.2]">
            蒼き海に包まれる、<br />
            <span className="aqua-gradient-text">静けさと神秘の聖域。</span>
          </h1>

          <p className="text-sm sm:text-base text-pearl-silver/90 font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
            日常のあらゆる喧騒から解き放たれた深層世界の片隅で、水晶ウィンドウの向こう側を優雅に舞うウミガメや回遊魚たちと息を合わせる奇跡の時間。一日わずか四組様のためだけに紡がれる、日本的おもてなしと最高峰海洋工学が融和した至上の休日をお約束いたします。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/reservation"
              className="btn-aqua !py-4 !px-9 text-sm font-serif font-bold tracking-widest uppercase shadow-[0_0_30px_rgba(34,211,238,0.35)] w-full sm:w-auto text-center"
            >
              ご宿泊 ・ 空き状況の相談 &rarr;
            </Link>
            <Link
              href="/suites"
              className="btn-outline-aqua !py-4 !px-8 text-sm font-serif w-full sm:w-auto text-center font-bold"
            >
              海中客室の全貌を拝見する
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-aqua-300/20 text-center lg:text-left text-xs font-sans">
            <div>
              <span className="block text-lg font-serif font-bold text-aqua-300">水深 30 メートル</span>
              <span className="text-pearl-silver/70">天候に左右されない静かな楽園</span>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-coral-300">一日 4 組限定</span>
              <span className="text-pearl-silver/70">プライベートチェックイン徹底</span>
            </div>
            <div>
              <span className="block text-lg font-serif font-bold text-gold-soft">1.0 気圧維持</span>
              <span className="text-pearl-silver/70">地上と同じ心地よさと安全性</span>
            </div>
          </div>
        </div>

        {/* Right Column: Working Hero Image in Glassmorphic Frame */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border-2 border-aqua-300/50 shadow-[0_0_50px_rgba(34,211,238,0.3)] bg-ocean-900/90 transform hover:scale-[1.02] transition-transform duration-500">
            
            {/* Working Generated Hero Image */}
            <div className="relative aspect-[4/3] w-full bg-ocean-950 overflow-hidden">
              <Image
                src="/images/underwater_hero_resort.png"
                alt="蒼海リゾート 水中ラウンジ館の景観"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Overlay Glass Badge */}
            <div className="p-6 space-y-3 bg-ocean-900/90 backdrop-blur border-t border-aqua-300/20">
              <div className="flex items-center justify-between text-xs font-sans">
                <span className="px-3 py-1 rounded bg-aqua-400/20 text-aqua-300 font-bold border border-aqua-300/30">
                  メインアトリウム「蒼穹」
                </span>
                <span className="text-pearl-silver font-sans text-[11px]">厚さ18cm チタン強化クリスタル窓</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                海面から降り立つ、夢現のロビーラウンジ
              </h3>
              <p className="text-xs text-pearl-silver/80 leading-relaxed font-sans">
                専用カタマランヨットより水中直行エントランスを降ると、頭上三百六十度を天然のサンゴ庭園に包まれる感動が貴方を待っています。
              </p>
            </div>

            {/* Decorative Corner Glows */}
            <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-aqua-300 animate-ping" />
          </div>
        </div>

      </div>
    </section>
  );
}
