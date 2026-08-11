import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function SuiteShowcase() {
  const suites = [
    {
      name: "青の間",
      subtitle: "水深一五メートル階層 ・ パノラマクリスタルウィンドウ",
      depth: "水深 -15m",
      area: "広さ 95平米 / 定員 2名様",
      image: "/images/ao_no_ma_suite.png",
      desc: "緩やかな海流が刻む光のコースティクスが床から天井までを美しく揺らめく代表的スイート。琉球畳の上に配置された和の寝台から、眼前に泳ぐウミガメや熱帯の魚群と息を合わせる贅沢をご堪能いただけます。",
      perks: ["プライベートチェックイン対応", "タラソ海洋スパ優先枠", "海中懐石ルームディナー可"],
      accent: "from-cyan-500/30 to-blue-900/50 border-aqua-300/40"
    },
    {
      name: "珊瑚スイート",
      subtitle: "水深一八メートル階層 ・ 天然珊瑚保護庭園ビュー",
      depth: "水深 -18m",
      area: "広さ 110平米 / 定員 3名様",
      image: "/images/sango_suite_coral.png",
      desc: "専属の海洋生物学者チームが手入れを行う美しいサンゴナーサリー（育成庭園）が正面に広がるお部屋。色鮮やかなカクレクマノミや小さな生態系が生き生きと躍動する姿を、専用のテラスデスクから眺められます。",
      perks: ["干潮時リーフ散策無料ご招待", "海洋深層水ジャグジー", "厳選オーガニックシャンパン"],
      accent: "from-coral-400/30 to-orange-950/50 border-coral-400/40"
    },
    {
      name: "月光ラグーン",
      subtitle: "海上テラス＆水中寝室 ・ 複層階メゾネット別邸",
      depth: "海上 ＋ 水深 -12m",
      area: "広さ 145平米 / 定員 4名様",
      image: "/images/gekko_lagoon_suite.png",
      desc: "海上の星空インフィニティデッキで夕暮れの祝杯を挙げ、夜には階段を降りて水中の寝室で魚たちに包まれて眠る二層式ラグジュアリー villa。洋上のお時間を味わいたいご夫婦やファミリーに愛されています。",
      perks: ["専用チャーター船舶 桟橋直結", "星空インフィニティバス", "二十四時間ルームサービス"],
      accent: "from-gold-soft/30 to-yellow-950/40 border-gold-soft/40"
    },
    {
      name: "深海プレミア",
      subtitle: "最深三十メートル階層 ・ 三百六十度クリスタルドーム",
      depth: "水深 -30m",
      area: "広さ 220平米 / 定員 6名様",
      image: "/images/shinkai_premier_suite.png",
      desc: "当リゾートが誇る最高峰の迎賓特別室。頭上に広がる曲面アクリルドームの向こう側は、神秘的な深紅とインディゴが交錯する世界。夜間にわずかに発光する深海の稀少生物との一期一会の対話が叶います。",
      perks: ["二十四時間専属バトラー・執事対応", "専用直通秘密エレベーター", "最高峰ヴィンテージワインセラー"],
      accent: "from-emerald-400/30 to-teal-950/50 border-emerald-400/40"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          水中客室の全貌及びご案内
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-[1.3]">
          選ばれし四組様のみを誘う、<br />
          <span className="aqua-gradient-text">水晶ウィンドウの私空間。</span>
        </h2>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          厚さ十八センチメートルの多層チタン複合クリスタルアクリルがもたらす圧倒的な広視界と、完全無音の静けさ。すべてのお部屋に地上と同じ気圧環境（1.0 気圧）が保持されており、お身体に何の負担もなく深海の楽園へとお入りいただけます。
        </p>
      </div>

      {/* Grid of 4 Suites with Working Images */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {suites.map((suite, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border bg-gradient-to-b ${suite.accent} p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] relative overflow-hidden`}
          >
            <div className="space-y-6">
              
              {/* Image Thumbnail Showcase */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-aqua-300/30 shadow-inner bg-ocean-950">
                <Image
                  src={suite.image}
                  alt={`${suite.name} 客室写真`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-ocean-950/85 backdrop-blur border border-aqua-300/40 px-3 py-1 rounded text-[11px] text-aqua-300 font-sans font-bold">
                  {suite.depth}
                </div>
                <div className="absolute bottom-3 right-3 bg-ocean-950/85 backdrop-blur border border-white/20 px-3 py-1 rounded text-[11px] text-pearl-white font-sans">
                  {suite.area}
                </div>
              </div>

              {/* Suite Title & Subtitle */}
              <div className="space-y-2 border-b border-aqua-300/15 pb-4">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
                  {suite.name}
                </h3>
                <p className="text-xs font-sans text-aqua-300 font-semibold tracking-wider">
                  {suite.subtitle}
                </p>
              </div>

              {/* Suite Description */}
              <p className="text-xs sm:text-sm text-pearl-silver/90 font-sans leading-relaxed">
                {suite.desc}
              </p>

              {/* Perks List */}
              <div className="bg-ocean-950/70 p-4 rounded-lg border border-aqua-300/10 space-y-2">
                <span className="text-[11px] font-sans text-aqua-300 font-bold block">
                  【このお部屋専用のインクルーシブ特典】
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-pearl-silver font-sans">
                  {suite.perks.map((perk, pIdx) => (
                    <li key={pIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-aqua-300"></span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Bottom Section */}
            <div className="pt-4 border-t border-aqua-300/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-sans text-pearl-silver/80">
                完全事前相談 ・ ご招待枠調整中
              </span>
              <Link
                href={`/reservation?suite=${encodeURIComponent(suite.name)}`}
                className="btn-aqua !py-2.5 !px-6 !text-xs w-full sm:w-auto text-center font-serif font-bold"
              >
                この客室の空き日程を問い合わせる &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <Link
          href="/suites"
          className="inline-flex items-center gap-3 py-3 px-8 rounded-full bg-ocean-900 border border-aqua-300/30 hover:border-aqua-300 text-pearl-white hover:text-aqua-300 text-xs sm:text-sm transition-all font-sans tracking-wider"
        >
          <span>水中客室の全仕様 ・ 徹底比較表ページを見る</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
