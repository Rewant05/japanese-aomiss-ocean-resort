import React from "react";
import MarineDining from "@/components/MarineDining";
import ReservationCTA from "@/components/ReservationCTA";

export default function DiningPage() {
  const menus = [
    {
      course: "夕宵の宴 ・ 極み海中懐石「深美（ふかみ）」",
      time: "夕食時間：午後 17:30 〜 夜間 23:00",
      desc: "水深二十五メートルのメインダイニングにて供される全十一品の特別フルコース。沖縄が誇る高級逸品魚・赤仁ミーバイの昆布締め、久米島産活き車海老の踊り炙り、そして石垣牛フィレ肉と島野菜の極みローストを、深海底セラーから目覚める希少ワインとお出しします。",
      items: ["前菜：夜光貝の極み刺身と海ぶどう 柑橘シトラス仕立て", "お造り：近海天然赤仁ミーバイと本マグロ大とろ 三段氷器盛り", "主菜：最高級石垣牛フィレ肉とフォアグラ 天然海水塩焼き", "御食事：タラバ蟹と島芋の炊き込み土鍋御飯", "甘味：海洋深層水ミネラルソルベと特製黒蜜くず餅"]
    },
    {
      course: "早朝の光 ・ オーシャンサンライズ朝食会",
      time: "朝食時間：早朝 07:00 〜 10:30",
      desc: "窓を透過する朝日が、水面でエメラルドグリーンの光の波紋（コースティクス）となり美しく揺れるモーニングテーブル。搾りたてのフレッシュな南国果実ジュースと、シェフ仕込みのふかふか島卵スフレをお楽しみいただけます。",
      items: ["目覚めの一杯：沖縄産シークヮーサー及び海洋ミネラル炭酸水", "温菜：活き車海老のこだわりエッグベネディクトまたは島だし巻き玉子", "酵母焼き立てパン：天然サンゴミネラルブレッド及び南国ハイビスカスジャム"]
    }
  ];

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-gold-soft tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-gold-soft/30 font-semibold">
          旬の魚介と極められた日本の味覚
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          揺らめくウミガメと祝杯を上げる、<br />
          <span className="gold-gradient-text">海中レストラン「深龍宮」。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          自然海流が織りなす青いグラデーションを目の前に、現地のサンゴ保護および生態系尊重方針を遵守した究極の海の幸を味わうひととき。五感を超えた本物の美食がここに開幕いたします。
        </p>
      </div>

      <div className="-mt-8">
        <MarineDining />
      </div>

      <div className="max-w-5xl mx-auto space-y-12 bg-ocean-900/70 p-8 sm:p-14 rounded-2xl border border-aqua-300/20 shadow-2xl">
        <div className="border-b border-aqua-300/15 pb-4 text-center sm:text-left">
          <span className="text-xs font-sans text-gold-soft font-bold tracking-widest block">特別お仕立て献立</span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">海中レストラン「深龍宮」 代表的会席コース</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {menus.map((m, i) => (
            <div key={i} className="bg-ocean-950/80 p-6 sm:p-8 rounded-xl border border-aqua-300/15 space-y-5 flex flex-col justify-between shadow-xl">
              <div className="space-y-3">
                <span className="text-xs font-sans text-gold-soft font-bold block">{m.time}</span>
                <h4 className="text-xl font-serif font-bold text-white">{m.course}</h4>
                <p className="text-xs text-pearl-silver/90 leading-relaxed font-sans border-t border-aqua-300/10 pt-3">
                  {m.desc}
                </p>
              </div>

              <div className="bg-ocean-900 p-4 rounded-lg border border-aqua-300/10 space-y-2">
                <p className="text-xs font-sans text-aqua-300 font-bold">【コース代表献立品目】</p>
                <ul className="space-y-1.5 text-xs text-pearl-silver font-sans">
                  {m.items.map((it, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-soft"></span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-ocean-950 rounded-lg border border-gold-soft/30 text-xs font-sans text-pearl-silver/90 text-center font-semibold">
          ※ 専任ソムリエによる「海底熟成ヴィンテージセラー古酒テイスティング」、およびお部屋プライベートテラス出張ディナーもご好評承っております。
        </div>
      </div>

      <ReservationCTA />
    </div>
  );
}
