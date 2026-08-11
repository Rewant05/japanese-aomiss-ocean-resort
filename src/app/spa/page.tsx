import React from "react";
import SpaExperience from "@/components/SpaExperience";
import ReservationCTA from "@/components/ReservationCTA";

export default function SpaPage() {
  const spaPackages = [
    {
      name: "タラソ・アクアティカ （全身オイル＆深層水施術）",
      duration: "施術時間：百二十分 / 海洋ミネラル浸透コース",
      desc: "温熱化した高濃度海洋深層水ミネラルジェルで全身をほぐした後、温水インフィニティミネラルバスにて筋肉と心身の緊張を解き放ちます。当館で最もご用命の多いシグネチャーコースです。",
      tag: "深い熟睡への導きに極めて好適"
    },
    {
      name: "コーラルサンクチュアリ （天然珊瑚ピンクソルト磨き）",
      duration: "施術時間：九十分 / 透明肌再生トリートメント",
      desc: "極小の滑らかな粒子に精製された沖縄産天然塩とサンゴパウダーを用いた優しい角質調整コース。驚きのみずみずしさと滑らかな手触りを生み出す至高の全身アプローチです。",
      tag: "日差し・海浜浴後の集中ケア"
    },
    {
      name: "ディープ・ホエールソング （音響浮遊プール＆頭部釈放）",
      duration: "施術時間：六十分 / 無重力浮遊＆熟睡ヘッドスパ",
      desc: "耳元から低音で穏やかなクジラたちの発声が響く、貸切音響浮遊プールでおくつろぎいただきます。熟練のハンドによる頭皮緊張の完全開放とあわせ、まるで深海でただようような至福の瞑想タイムをご体感いただけます。",
      tag: "究極の精神鎮静・メンタル調和"
    },
    {
      name: "ペア・フルーティング （ご夫婦・パートナー様 完全貸切）",
      duration: "施術時間：百八十分 / 二名様専用VIPトリートメント",
      desc: "海中の絶景を貸し切りで見渡せる特別VIPスパルームにて、お二人のための温熱ジャグジータイムとフルハンド全身ケアをご賞味いただく限定プログラム。シャンパンおよびオーガニックショコラの饗応付。",
      tag: "記念日のための最高峰ロマンティックタイム"
    }
  ];

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-coral-400 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-coral-400/30 font-semibold">
          海洋深層水の癒しとタラソテラピー
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          海洋深層水の神秘の雫で、<br />
          <span className="coral-gradient-text">心と魂の奥深くまですぎかわる。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          タラソ海洋スパ「海月（うみづき）」は、海の純度高いミネラル（マグネシウム、カルシウム、カリウム等）を活かした極上の施術メニューを整備しております。穏やかな水温と熟練セラピストによるオールハンド技術が貴方をお迎え申し上げます。
        </p>
      </div>

      <div className="-mt-8">
        <SpaExperience />
      </div>

      <div className="max-w-5xl mx-auto space-y-10">
        <div className="border-b border-coral-400/20 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-2xl font-serif font-bold text-white">タラソ海洋スパ 施術メニュー</h3>
          <p className="text-xs font-sans font-semibold text-coral-300">事前ご相談制 ・ 当日枠もお気軽に執事までご相談ください</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {spaPackages.map((p, idx) => (
            <div key={idx} className="bg-ocean-900/75 p-6 sm:p-8 rounded-xl border border-coral-400/25 shadow-xl space-y-4 transition-all hover:border-coral-400/60 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-coral-400/15 pb-3">
                  <span className="text-xs font-sans text-coral-300 font-bold">{p.duration.split(" / ")[0]}</span>
                  <span className="text-[11px] font-sans px-2.5 py-0.5 rounded bg-coral-500/20 text-coral-200 border border-coral-400/30 font-bold">{p.tag}</span>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-white">{p.name}</h4>
                  <p className="text-xs font-sans text-pearl-silver/80 pt-1 font-semibold">{p.duration.split(" / ")[1]}</p>
                </div>
                <p className="text-xs text-pearl-silver/90 leading-relaxed font-sans pt-1">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ReservationCTA />
    </div>
  );
}
