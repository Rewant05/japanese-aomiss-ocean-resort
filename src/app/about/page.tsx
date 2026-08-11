import React from "react";
import ResortJourneyTimeline from "@/components/ResortJourneyTimeline";
import ReservationCTA from "@/components/ReservationCTA";

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          当リゾートの理念および設計構想
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          海を征するのではなく、<br />
          <span className="aqua-gradient-text">母なる海と調和する聖域。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          蒼海リゾート（Aomi Ocean Resort）の創業は、「自然生態系と人類の至高の安らぎを、争うことなく共存させる」という純粋な夢から始まりました。水深十五米〜三十米という誰も知らない海域に築かれた日本最先端のラグジュアリー迎賓空間が、お越しになるゲスト様をお待ち申し上げます。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5 bg-ocean-900/80 p-8 rounded-2xl border border-aqua-300/25 shadow-xl">
          <span className="text-xs text-aqua-300 font-bold tracking-widest uppercase">第一の信念 ・ 無音と気圧の完全保持</span>
          <h3 className="text-2xl font-serif font-bold text-white">地上と変わらぬ1.0気圧の安息地</h3>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans">
            厚さ十八センチメートルの多層チタンクリスタルが耐水圧構造を支え、キャビン内は常時地上と同じ一気圧を死守します。耳をすませば聞こえるのは、完全無音に近い静寂の中にわずかに共鳴する海流の癒しのゆらぎのみです。
          </p>
        </div>

        <div className="space-y-5 bg-ocean-900/80 p-8 rounded-2xl border border-aqua-300/25 shadow-xl">
          <span className="text-xs text-coral-300 font-bold tracking-widest uppercase">第二の信念 ・ 共栄するおもてなし</span>
          <h3 className="text-2xl font-serif font-bold text-white">一日わずか四組様に捧ぐ誠意</h3>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans">
            私たちは大規模な観光ホテルではありません。「青の間」「珊瑚スイート」「月光ラグーン」「深海プレミア」の四棟だけが持つ独立した尊い時間を、専業バトラーと料理長がお客様だけの完全オーダーメイドで織り上げます。
          </p>
        </div>
      </div>

      <div className="-mt-8">
        <ResortJourneyTimeline />
      </div>

      <ReservationCTA />
    </div>
  );
}
