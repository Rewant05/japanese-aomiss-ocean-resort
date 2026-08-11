"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function FAQSection() {
  const faqs = [
    {
      q: "海中客室（深海プレミア・青の間等）のアクリルウィンドウの安全性や耐水圧はどうなっていますか？",
      a: "蒼海リゾートで採用している耐圧クリアウィンドウは、水深百メートルの潜水艦基準をもクリアする厚さ十八センチメートルの多層チタン複合クリスタルアクリル素材です。台風等の海上荒天時の干渉を一切受けない深層領域に設計されているため、驚くほどの静寂と確固たる安全性を保持しております。"
    },
    {
      q: "チェックインの場所と、プライベートチェックインの送迎の流れを教えてください。",
      a: "那覇空港または奄美空港へのご到着後、リゾート専従保安ハイヤーにて専用プライベート桟橋へとご挨拶申し上げます。そこから当社の特別カタマランヨットにて洋上エントランスまでゆったりとしたクルーズをお楽しみいただき、一般のお客様と誰一人お顔を合わせることのない個別プライベートチェックインにてご案内いたします。"
    },
    {
      q: "水深十五〜三十メートルのホテル施設内で、携帯電話通信や高速無線LAN（Wi-Fi）は利用できますか？",
      a: "はい。海底施設全体へ光ファイバー無線ネットワークおよび専用衛星中継回線が直結されているため、地上と全く同じ高速Wi-Fiならびに5G/4G携帯通信網を制限なくご利用いただけます。重要なご連絡やお写真の共有も遅延なく可能です。"
    },
    {
      q: "お子様の同伴や、ご来館年齢制限についての取り決めはありますか？",
      a: "静寂と深い瞑想を重んじる空間の特性上、通常期間は十二歳以上のお客様に限定させていただいております。ただし、全館貸切のご予約時や、複層階メゾネットタイプの「月光ラグーン」専用ファミリーご招待枠に限り、小さなお子様のご同伴およびお子様向け海中プログラム（干潮時リーフ散策等）をご準備申し上げます。"
    },
    {
      q: "ダイビングの資格や遊泳の技術がなくても、問題なく海中の景色を楽しめますか？",
      a: "もちろん全く問題ございません。ホテル館内は常時地上と同じ標準気圧（1.0 気圧）および心地よい室温二十四℃前後に自動維持されており、特別な呼吸器や水に濡れる必要は一切なく、普段使いのお洋服のままで深海の感動をご体感いただけます。"
    },
    {
      q: "「海洋保全協力金」は宿泊料金にすでに含まれていますか？",
      a: "はい。当リゾートのすべての公式ご滞在プランおよびご提示費用には、サンゴ育成のための海洋保全協力金があらかじめ統合されております。チェックアウトのお時間になってから突如別途に環境債等をご請求することは断じてございません。"
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIdx(openIdx === i ? null : i);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          よくあるご質問とお答え
        </span>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold text-pearl-white tracking-widest">
          海底でのご滞在に関する安心のお答え
        </h2>
        <p className="text-xs sm:text-sm text-pearl-silver/80 font-sans">
          海中施設に対するご不安な点や、気圧やアクリル窓の耐候性、電波状況、プライベートハイヤー体制についての詳細をお答えいたします。
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item, index) => {
          const isOpen = openIdx === index;
          return (
            <div
              key={index}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-ocean-900 border-aqua-300 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                  : "bg-ocean-900/60 border-aqua-300/20 hover:border-aqua-300/50"
              }`}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <div className="flex items-start gap-3">
                  <span className="text-aqua-300 font-sans font-bold text-base mt-0.5">問</span>
                  <span className="text-sm sm:text-base font-serif font-bold text-white tracking-wide">
                    {item.q}
                  </span>
                </div>
                <span className={`text-aqua-300 text-xl font-bold transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-2 border-t border-aqua-300/10 text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans flex items-start gap-3 bg-ocean-950/50">
                  <span className="text-emerald-400 font-sans font-bold text-base mt-0.5">答</span>
                  <div>
                    {item.a}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center pt-6">
        <Link href="/faq" className="text-xs font-sans text-aqua-300 hover:underline inline-flex items-center gap-2 font-bold">
          <span>&rarr; 専門医療及び耐熱力学等を含む、すべてのご質問アーカイブを見る</span>
        </Link>
      </div>
    </section>
  );
}
