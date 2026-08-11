"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ReservationBookingForm() {
  const searchParams = useSearchParams();
  const defaultSuite = searchParams.get("suite") || "青の間 (水深 -15m 特別室)";

  const [suite, setSuite] = useState(defaultSuite);
  const [transfer, setTransfer] = useState("専用高級カタマランヨット乗船送迎 （無料プライベートチェックイン付属）");
  const [guests, setGuests] = useState("二名様 （ご夫婦・パートナー様）");
  const [dateMonth, setDateMonth] = useState("今年度 秋季 （九月〜十一月） ご希望枠");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requests, setRequests] = useState("");
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [loading, setLoading] = useState(false);

  const handleToConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("confirm");
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleFinalSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
      window.scrollTo({ top: 180, behavior: "smooth" });
    }, 1100);
  };

  if (step === "success") {
    return (
      <div className="bg-ocean-900 border-2 border-aqua-300/60 rounded-2xl p-8 sm:p-14 max-w-3xl mx-auto text-center space-y-8 my-8 shadow-2xl animate-fadeIn font-sans">
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-aqua-400 to-teal-300 text-ocean-950 flex items-center justify-center text-4xl mx-auto font-bold shadow-[0_0_30px_rgba(34,211,238,0.5)]">
          ✓
        </div>
        <div className="space-y-3">
          <span className="text-xs font-sans text-aqua-300 font-bold tracking-widest block">
            宿泊事前ご予約の申し込み手続 完了証明
          </span>
          <h3 className="text-2xl sm:text-4xl font-serif font-bold text-pearl-white">
            宿泊事前ご予約のお申し込みを確かに確約いたしました。
          </h3>
          <p className="text-xs sm:text-sm text-pearl-silver/90 leading-relaxed max-w-xl mx-auto pt-2">
            蒼海リゾート・専任コンシェルジュデスクにて、お客様のご希望日とお部屋（{suite}）のお手配・調整の準備に入らせていただきます。二十四時間以内に、専用暗号化ダイヤルまたはご返信メールにて個別にご挨拶申し上げます。
          </p>
        </div>

        <div className="p-5 bg-ocean-950/90 rounded-xl border border-aqua-300/20 text-left text-xs space-y-2 max-w-md mx-auto">
          <p className="text-aqua-300 font-bold">【お客様ご控えシート概要】</p>
          <p className="text-pearl-silver flex justify-between"><span>客室指定：</span> <span className="text-white font-medium">{suite.split(" ")[0]}</span></p>
          <p className="text-pearl-silver flex justify-between"><span>送迎プラン：</span> <span className="text-white font-medium">{transfer.split(" （")[0]}</span></p>
          <p className="text-pearl-silver flex justify-between"><span>希望時期：</span> <span className="text-white font-medium">{dateMonth}</span></p>
        </div>

        <div className="pt-4 flex justify-center gap-4">
          <Link href="/" className="btn-aqua !text-xs !py-3.5 !px-10 font-bold font-serif">
            ホームページトップへ戻る
          </Link>
        </div>
      </div>
    );
  }

  if (step === "confirm") {
    return (
      <div className="bg-ocean-900/95 border border-aqua-300/50 rounded-2xl p-6 sm:p-12 max-w-4xl mx-auto space-y-8 my-6 shadow-2xl animate-fadeIn font-sans">
        <div className="text-center space-y-2 border-b border-aqua-300/15 pb-6">
          <span className="text-xs font-sans text-aqua-300 font-semibold tracking-widest block">最終ご送信前 ご確認画面</span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">ご入力内容の最終確認</h3>
          <p className="text-xs text-pearl-silver/80">
            ご入力いただいた項目に間違いがなければ、「確定送信を行う」ボタンを押してください。情報は高強度セキュリティ暗号化により専任執事に直接送信されます。
          </p>
        </div>

        <div className="bg-ocean-950/80 rounded-xl p-6 border border-aqua-300/10 space-y-4 text-xs sm:text-sm font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">ご希望客室</span>
            <span className="sm:col-span-2 text-white font-bold">{suite}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">プライベート送迎方法</span>
            <span className="sm:col-span-2 text-white font-medium">{transfer}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">ご宿泊時期・月枠</span>
            <span className="sm:col-span-2 text-white font-medium">{dateMonth}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">ご滞在予定人数</span>
            <span className="sm:col-span-2 text-white font-medium">{guests}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">代表者様 お名前</span>
            <span className="sm:col-span-2 text-white font-bold">{name} 様</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">お電話番号 （直通）</span>
            <span className="sm:col-span-2 text-white font-sans">{phone}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5 border-b border-aqua-300/10">
            <span className="font-sans text-aqua-300 font-bold">メールアドレス</span>
            <span className="sm:col-span-2 text-white font-sans">{email}</span>
          </div>
          {requests && (
            <div className="grid grid-cols-1 sm:grid-cols-3 py-2.5">
              <span className="font-sans text-aqua-300 font-bold">サプライズ・お食事配慮等</span>
              <span className="sm:col-span-2 text-white whitespace-pre-wrap">{requests}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setStep("form")}
            className="btn-outline-aqua w-full sm:w-auto !py-3.5 !px-8 !text-xs font-bold font-serif"
          >
            &lsaquo; 前の画面へ戻って修正する
          </button>
          <button
            onClick={handleFinalSubmit}
            disabled={loading}
            className="btn-aqua w-full sm:w-auto !py-4 !px-14 text-center font-bold tracking-widest uppercase disabled:opacity-50 shadow-xl font-serif"
          >
            {loading ? "暗号通信プロトコル処理中..." : "確定送信を行う"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleToConfirm} className="bg-ocean-900/85 border border-aqua-300/20 rounded-2xl p-6 sm:p-12 shadow-2xl space-y-8 max-w-4xl mx-auto my-6 backdrop-blur-md font-sans">
      <div className="border-b border-aqua-300/15 pb-6 space-y-2">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-aqua-300 inline-block"></span>
          <span>プライベートステイ 事前ご予約ご相談シート</span>
        </h3>
        <p className="text-xs text-pearl-silver/90">
          当リゾートは一日わずか四組様限定の完全事前ご予約制となります。仮のお日にちで構いませんので、ご希望項目をお気軽にお選びください。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm">
        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第一項目 ・ ご検討中の水中客室
          </label>
          <select
            value={suite}
            onChange={(e) => setSuite(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 font-sans font-medium"
          >
            <option value="青の間 (水深 -15m 特別室)">青の間 (水深 -15米 特別室)</option>
            <option value="珊瑚スイート (サンゴ庭園正面ルーム)">珊瑚スイート (サンゴ庭園正面ルーム)</option>
            <option value="月光ラグーン (メゾネット星空デッキ付)">月光ラグーン (メゾネット星空デッキ付)</option>
            <option value="深海プレミア (水深 -30m 迎賓館最深階)">深海プレミア (水深 -30米 迎賓館最深階)</option>
            <option value="全館貸切・チャーター (ウェディング・長期静穏ステイ)">全館貸切・チャーターについて詳しく相談したい</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第二項目 ・ プライベートチェックイン送迎方法
          </label>
          <select
            value={transfer}
            onChange={(e) => setTransfer(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 font-sans font-medium"
          >
            <option value="専用高級カタマランヨット乗船送迎 （無料プライベートチェックイン付属）">専用高級カタマランヨット乗船送迎 （無料付属）</option>
            <option value="那覇および奄美空港からの直行VIPヘリコプター送迎">那覇及び奄美からの直行VIPヘリコプター送迎</option>
            <option value="ご所有ヨット・船舶によるプライベート桟橋直接入港">ご自身ご所有船舶によるプライベート直接入港</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第三項目 ・ ご希望の宿泊時期・月枠
          </label>
          <select
            value={dateMonth}
            onChange={(e) => setDateMonth(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 font-sans font-medium"
          >
            <option value="今年度 秋季 （九月〜十一月） ご希望枠">今年度 秋季 （九月〜十一月） ご希望枠</option>
            <option value="今年度 冬季 （十二月〜二月・年末年始静穏ステイ）">今年度 冬季 （十二月〜二月・年末年始静穏ステイ）</option>
            <option value="来年度 春夏シーズン 先行優先ご相談">来年度 春夏シーズン 先行優先ご相談</option>
            <option value="特定日指定 （記念日・お誕生日・プロポーズ専用枠）">特定日指定 （記念日・お誕生日・プロポーズ等）</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第四項目 ・ ご宿泊希望の人数
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 font-sans font-medium"
          >
            <option value="一名様 （至高のソロ・リトリート静養）">一名様 （至高のソロ・リトリート静養）</option>
            <option value="二名様 （ご夫婦・パートナー様）">二名様 （ご夫婦・パートナー様ペア）</option>
            <option value="三〜四名様 （ファミリー及びVIPスイート利用）">三〜四名様 （ファミリー及びVIPスイート利用）</option>
            <option value="五名様以上のお仲間 ・ 特別グループ貸切">五名様以上のお仲間 ・ 特別グループ貸切</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm pt-2">
        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第五項目 ・ 代表者様 お名前 （必須）
          </label>
          <input
            type="text"
            required
            placeholder="例: 海月 宗二 郎 様"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 placeholder:text-pearl-silver/40 font-sans"
          />
        </div>

        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第六項目 ・ ご連絡先お電話番号 （必須）
          </label>
          <input
            type="tel"
            required
            placeholder="090-0000-0000 （直通）"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 placeholder:text-pearl-silver/40 font-sans"
          />
        </div>

        <div>
          <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
            第七項目 ・ メールアドレス （必須）
          </label>
          <input
            type="email"
            required
            placeholder="vip-reservation@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 placeholder:text-pearl-silver/40 font-sans"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-sans font-bold text-aqua-300 mb-2">
          第八項目 ・ ご要望・記念日の演出・お食事嗜好など （任意）
        </label>
        <textarea
          rows={3}
          value={requests}
          onChange={(e) => setRequests(e.target.value)}
          placeholder="お食事のアレルギー・ご嗜好、お誕生日シャンパンケーキの準備、報道や外部に対するプライベート徹底保護のご要望などございましたら、何なりとご記載ください。"
          className="w-full bg-ocean-950 border border-aqua-300/30 rounded p-3 text-white focus:outline-none focus:border-aqua-300 text-sm placeholder:text-pearl-silver/40 font-sans"
        ></textarea>
      </div>

      <div className="pt-6 border-t border-aqua-300/15 text-center">
        <button type="submit" className="btn-aqua !py-4 !px-14 !text-sm tracking-widest uppercase shadow-xl font-bold font-serif">
          ご相談内容の確認画面に進む &rarr;
        </button>
        <p className="text-[11px] text-pearl-silver/70 mt-3 font-sans">
          ※ こちらのフォームをご送信いただいた段階で、直ちにキャンセル諸費用等の金銭支払いが発生することは一切ございません。
        </p>
      </div>
    </form>
  );
}

export default function ReservationPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 font-sans">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          ご宿泊お申し込みおよび事前ご相談
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          極上の海底の宿へ、<br />
          <span className="aqua-gradient-text">ご招待席をお誂え申し上げます。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          蒼海リゾートは完全事前ご相談予約制を原則とさせていただいております。専任コンシェルジュバトラーとの細やかな事前すり合わせを通じ、一生の思い出に残る奇跡の海中ステイを組み立てます。
        </p>
      </div>

      <Suspense fallback={<div className="text-center text-pearl-silver font-sans py-10">コンシェルジュデスク読み込み中...</div>}>
        <ReservationBookingForm />
      </Suspense>
    </div>
  );
}
