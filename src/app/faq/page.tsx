import React from "react";
import FAQSection from "@/components/FAQSection";
import ReservationCTA from "@/components/ReservationCTA";

export default function FAQPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          よくあるお答え・施設ご案内情報
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          海底ホテルご滞在に関する、<br />
          <span className="aqua-gradient-text">疑問とご不安な点に対するお答え。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          海中施設に対する構造的安全性や気圧維持機構、Wi-Fiの電波環境やチェックインまでのプライベート送迎フローなど、お客様がお感じになるあらゆる事項を詳細に公開申し上げます。
        </p>
      </div>

      <div className="-mt-8">
        <FAQSection />
      </div>

      <ReservationCTA />
    </div>
  );
}
