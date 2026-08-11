import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function ResortJourneyTimeline() {
  const steps = [
    {
      stage: "第一段階",
      title: "プライベート桟橋へのご到着と出迎ハイヤー",
      time: "午後 14:00 頃 (那覇および奄美・専業ハイヤー出迎え)",
      desc: "空港ご到着ゲートより保安対応ハイヤーにて専用桟橋まで直行。一般のお客様と誰一人お顔を合わせることなく、待機する最高級カタマランヨットにご搭乗いただきます。洋上クルーズにてシャンパンをお召し上がりいただきながら、水中ラウンジがある指定海域へ向け航路を進めます。"
    },
    {
      stage: "第二段階",
      title: "水中ラウンジ館への静寂なる降下",
      time: "午後 15:00 頃 (チェックインおよびウェルカムティー)",
      desc: "洋上エントランスより直通秘密エレベーターに乗り込み、水深十五メートルのアトリウム「蒼穹」へ。扉が開いた瞬間に目の前へ現れるのは、無音の世界で回遊するウミガメや輝くサンゴ庭園です。個別ソファーでおくつろぎいただきながらスムーズにチェックインを完了いたします。"
    },
    {
      stage: "第三段階",
      title: "水晶ウィンドウ客室での特別な午後",
      time: "午後 15:30 〜 夕暮れ時",
      desc: "ご指定の水中客室（青の間・深海プレミア等）に入室。厚さ十八センチのクリアチタンアクリル越しに、まるで深海の中に浮かんでいるかのような不思議な感覚にご満悦いただけます。無料特典である「干潮時リーフ散策」へのご案内もこちらのお時間帯にお受けいたします。"
    },
    {
      stage: "第四段階",
      title: "海中レストラン「深龍宮」での極上会席",
      time: "午後 18:30 〜 夜間 (御都合に合わせて開始調整)",
      desc: "水深二十五メートルに位置するアーチ状水中トンネルダイニングにて、総料理長が腕を振るう四季の近海天然魚介と石垣牛の特別献立をお楽しみください。海中セラーで長期間熟成された幻のヴィンテージワインをお食事に合わせてお出しいたします。"
    },
    {
      stage: "第五段階",
      title: "タラソ海洋スパと深海の瞑想熟睡",
      time: "夜間 21:30 〜 深夜",
      desc: "海洋深層水から調合されたミネラルオイルトリートメントで心身を解き放ち、クジラの歌声（ホエールソング）が共鳴する浮遊プールで脳ストレスをリセット。客室内は気圧1.0に保たれ、これまでにない深い眠りへと誘います。"
    },
    {
      stage: "第六段階",
      title: "光のコースティクスが輝く朝食と洋上出航",
      time: "翌朝 08:30 〜 お見送り",
      desc: "朝の光が水面を通して窓へとエメラルドの波紋（コースティクス）を投げかける心地よいめざめ。フレッシュな島果汁と焼き立てパンのブランチを堪能いただいた後は、再び専用ハイヤーにてご帰路への完璧なエスコートをお見せいたします。"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          ご滞在の旅路 ・ 海底における特別な一日
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          チェックインからお別れまで、<br />
          <span className="aqua-gradient-text">すべてが貴方だけのお誂え。</span>
        </h2>
        <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans pt-1">
          蒼海リゾートはお客様お一人おひとりの時間軸を何よりも大切にしております。こちらの旅路は代表的なスケジュールのご提示です。すべての時間、お食事の場所、送迎のタイミングをお申し付け通りに自由自在へ構成申し上げます。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Working Image Highlights Card */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="rounded-2xl border border-aqua-300/40 p-6 bg-ocean-900/90 shadow-2xl space-y-4">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-aqua-300/20 shadow-inner bg-ocean-950 relative">
              <Image
                src="/images/guided_reef_walk.png"
                alt="干潮時リーフ散策と夕暮れのアクティビティ"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-3 left-3 bg-ocean-950/90 backdrop-blur px-3 py-1 rounded border border-aqua-300/30 text-[11px] text-aqua-300 font-bold">
                無料インクルージョン特典
              </div>
            </div>
            <h3 className="text-xl font-serif font-bold text-white">
              海洋生物学者と歩く、夕暮れ干潮時のリーフ散策
            </h3>
            <p className="text-xs text-pearl-silver/90 font-sans leading-relaxed">
              ご滞在中の午後、遠浅の天然サンゴ砂州へと歩みを進める公式 Guided Reef Walk へとお連れします。干潮時にしか見ることのできない貴重な生き生きとしたサンゴや小さなウミガメの息吹を間近にふれる忘れがたいアクティビティです。
            </p>
            <div className="pt-2">
              <Link href="/experiences" className="btn-outline-aqua w-full text-center !py-2.5 !text-xs font-bold font-serif block">
                アクティビティ一覧と予約枠詳細へ &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Vertical Timeline Steps */}
        <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l-2 border-aqua-300/30 space-y-12">
          {steps.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-ocean-950 border-2 border-aqua-300 group-hover:bg-aqua-300 transition-colors shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div>
              
              <div className="bg-ocean-900/80 p-6 sm:p-8 rounded-xl border border-aqua-300/20 group-hover:border-aqua-300/50 transition-all shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-sans">
                  <span className="text-aqua-300 font-bold tracking-wider uppercase px-2.5 py-0.5 bg-ocean-950 rounded border border-aqua-300/30 w-fit">
                    {item.stage}
                  </span>
                  <span className="text-pearl-silver/80">{item.time}</span>
                </div>
                <h4 className="text-lg sm:text-xl font-serif font-bold text-white tracking-wide pt-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
