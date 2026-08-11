import React from "react";
import Link from "next/link";

export default function ReservationCTA() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-ocean-900 via-[#0B2A4A] to-ocean-900 border-2 border-aqua-300/50 shadow-[0_0_40px_rgba(34,211,238,0.25)] p-8 sm:p-16 text-center space-y-8">
        
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-80 h-1 bg-gradient-to-r from-transparent via-aqua-300 to-transparent shadow-[0_0_15px_rgba(34,211,238,1)]"></div>

        <div className="space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-sans text-aqua-300 tracking-[0.25em] uppercase bg-ocean-950 px-4 py-1.5 rounded-full border border-aqua-300/40 inline-block font-semibold">
            一日四組様限定 ・ 完全事前ご予約制
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
            海の楽園で、<br />
            <span className="aqua-gradient-text">貴方だけの指定席を。</span>
          </h2>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed font-sans pt-2">
            蒼海リゾートは全客室が一日わずか四組様限定の完全プライベート空間でございます。お客様ごとに最適なヨット送迎や記念サプライズをお揃えするため、まずはお気軽に事前のご案内デスクへとお声がけください。
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-2">
          <Link
            href="/reservation"
            className="btn-aqua !text-sm !py-4 !px-12 font-serif font-bold tracking-widest uppercase shadow-2xl shadow-aqua-400/30 w-full sm:w-auto text-center"
          >
            宿泊相談・空き状況を問い合わせる &rarr;
          </Link>
          <Link
            href="/contact"
            className="btn-outline-aqua !text-sm !py-4 !px-10 font-serif font-bold w-full sm:w-auto text-center"
          >
            VIP直通電話・パンフレット請求
          </Link>
        </div>

        <div className="pt-6 border-t border-aqua-300/20 text-center flex flex-wrap justify-center gap-6 text-[11px] font-sans text-pearl-silver/90">
          <span>&bull; プライベートチェックイン送迎無料</span>
          <span>&bull; タラソ海洋スパ 優先枠ご案内</span>
          <span>&bull; 秘密保持誓約およびお忍び対応徹底</span>
        </div>
      </div>
    </section>
  );
}
