import React from "react";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          専任執事およびコンシェルジュデスク窓口
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          いかなる特別リクエストも、<br />
          <span className="aqua-gradient-text">私たち執事ごええご一任ください。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          お誕生日やご成婚のお祝いのお仕立て、VIP送迎チャーターの調整、また法人様の全館貸切ご相談など、貴方様がお求めになるいかなる願いも迅速にお返事いたします。
        </p>
      </div>

      <div className="-mt-8">
        <ContactSection />
      </div>
    </div>
  );
}
