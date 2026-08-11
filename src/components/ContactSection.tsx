"use client";

import React, { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("ご宿泊・空き状況に関する事前ご相談");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          私設コンシェルジュ直通ご相談デスク
        </span>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold text-pearl-white tracking-widest">
          専任バトラー長への直通メッセージ
        </h2>
        <p className="text-xs sm:text-sm text-pearl-silver/80 font-sans">
          特別記念日のサプライズ演出、法人貸切チャーターのお見積もり、お食事のアレルギー配慮などのお問い合わせはこちらの専用窓口よりお申し付けください。
        </p>
      </div>

      <div className="bg-ocean-900/80 border border-aqua-300/25 rounded-2xl p-6 sm:p-12 shadow-2xl backdrop-blur">
        {submitted ? (
          <div className="text-center space-y-6 py-8 animate-fadeIn font-sans">
            <div className="w-16 h-16 rounded-full bg-aqua-300 text-ocean-950 flex items-center justify-center text-2xl font-bold mx-auto shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              ✓
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">メッセージを謹んでお預かりいたしました</h3>
            <p className="text-xs sm:text-sm text-pearl-silver/90 max-w-md mx-auto leading-relaxed">
              ご相談の送信まことにありがとうございます。蒼海リゾート・専任コンシェルジュデスクより、二十四時間以内に高セキュリティ暗号回線メールならびにお電話にて個別にお返事申し上げます。
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
              className="btn-outline-aqua !text-xs !py-2.5 !px-8 font-bold font-serif"
            >
              続けて新たなお問い合わせを記入する
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-sans font-semibold text-aqua-300 mb-2">
                  第一項目 ・ ご用件の分類
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 font-sans"
                >
                  <option value="ご宿泊・空き状況に関する事前ご相談">ご宿泊・空き状況に関する事前ご相談</option>
                  <option value="海中レストラン「深龍宮」での貸切お見積り">海中レストラン「深龍宮」での貸切お見積り</option>
                  <option value="特別記念日・プロポーズ・サプライズ手配">特別記念日・プロポーズ・サプライズ手配</option>
                  <option value="テレビ・メディア取材及びプレスキット請求">テレビ・メディア取材及びプレスキット請求</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-sans font-semibold text-aqua-300 mb-2">
                  第二項目 ・ お客様のお名前 （必須）
                </label>
                <input
                  type="text"
                  required
                  placeholder="例: 蒼木 誠一郎 様"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 placeholder:text-pearl-silver/40 font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans font-semibold text-aqua-300 mb-2">
                第三項目 ・ ご返信先メールアドレス （必須・暗号送信対応）
              </label>
              <input
                type="email"
                required
                placeholder="concierge-guest@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 placeholder:text-pearl-silver/40 font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-sans font-semibold text-aqua-300 mb-2">
                第四項目 ・ ご相談および特別リクエストの詳細
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="例: 「青の間」あるいは「深海プレミア」におけまして、今秋の記念日ステイを検討中でございます。プライベートカタマランヨットでの送迎ならびに夕食時のワインテイスティングに関して詳しいご案内をお願いいたします。"
                className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 text-sm placeholder:text-pearl-silver/40 font-sans"
              ></textarea>
            </div>

            <div className="pt-4 text-center border-t border-aqua-300/15">
              <button
                type="submit"
                disabled={loading}
                className="btn-aqua !py-3.5 !px-12 !text-xs font-bold tracking-widest uppercase shadow-xl disabled:opacity-50 font-serif"
              >
                {loading ? "セキュリティ通信送信中..." : "コンシェルジュデスクへ送信する"}
              </button>
              <p className="text-[11px] text-pearl-silver/70 mt-3 font-sans">
                ※ 個人のごプライバシーならびに医療情報等は、当社専務の秘密保持規程に基づき厳粛にお守りいたします。
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
