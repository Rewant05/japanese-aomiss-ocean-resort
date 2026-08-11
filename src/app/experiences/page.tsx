import React from "react";
import Link from "next/link";
import Image from "next/image";
import ReservationCTA from "@/components/ReservationCTA";

export default function ExperiencesPage() {
  const exps = [
    {
      title: "海洋生物学者と歩く「夕暮れ干潮時のリーフ散策」",
      tag: "ご宿泊特典無料インクルージョン / 所要時間 約九十分",
      image: "/images/guided_reef_walk.png",
      desc: "午後の潮が引き、海面上へ顔を出した広大な天然サンゴ砂州を、専従の海洋学者と共に散歩する人気No.1プログラム。色とりどりの貝殻や幼魚、再生を果たしたばかりの若いサンゴと出逢う至純の時間をお届けします。"
    },
    {
      title: "プライベート水中シータオルカ号による海溝アドベンチャー",
      tag: "特別手配プラン / 乗船時間 六十分・バトラー同伴",
      image: "/images/underwater_hero_resort.png",
      desc: "ホテル専用の小型三面クリア小型潜水艦「シータオルカ」にご乗船いただき、水深五十メートルまでの未知なるリーフドロップオフ海溝を散策いたします。深海に生きる発光魚や神秘的な生き物群れと触れ合う圧巻の航海です。"
    },
    {
      title: "海上インフィニティサンセット カタマランクルーズ",
      tag: "毎日夕暮れ時開催 / シャンパンフリーフロア付属",
      image: "/images/gekko_lagoon_suite.png",
      desc: "海中から地上へと上がり、夕陽が東洋の海を茜色に染めるゴールデンアワーを特注ヨット上で満喫。海風を感じながら極上のヴィンテージワインやソバージュキャビアを味わう至高のトワイライトパーティーです。"
    }
  ];

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          海中・海上における特別なアクティビティ
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          まだ誰も踏み入れたことのない、<br />
          <span className="aqua-gradient-text">蒼海の奇跡との濃密な対話。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          客室からの美しい景観に留まらず、実際に手でふれるサンゴの呼吸や、小型潜水艦で進む深海の散歩道まで。蒼海リゾートならではの知的刺激と冒険心が交差する贅沢なアクティビティを多数整えております。
        </p>
      </div>

      <div className="space-y-12 max-w-5xl mx-auto">
        {exps.map((e, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-ocean-900/85 rounded-2xl border border-aqua-300/25 p-6 sm:p-8 shadow-2xl items-center">
            <div className="md:col-span-5 aspect-[16/10] rounded-xl overflow-hidden border border-aqua-300/20 relative bg-ocean-950">
              <Image 
                src={e.image} 
                alt={e.title} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover" 
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-sans px-3 py-1 rounded bg-ocean-950 text-aqua-300 border border-aqua-300/30 font-bold block w-fit">
                {e.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">{e.title}</h3>
              <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed">{e.desc}</p>
              <div className="pt-2">
                <Link href="/reservation" className="text-xs font-sans text-aqua-300 font-bold hover:underline inline-block">
                  この体験のお申し込み・ご質問を執事に送信 &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ReservationCTA />
    </div>
  );
}
