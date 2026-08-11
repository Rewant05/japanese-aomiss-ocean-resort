import React from "react";
import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 font-sans text-pearl-silver text-xs sm:text-sm leading-relaxed">
      <div className="border-b border-aqua-300/20 pb-6 space-y-3 text-center sm:text-left">
        <span className="text-xs text-aqua-300 font-bold tracking-widest block uppercase">宿泊・利用規約および海上安全運行方針</span>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white">ご宿泊に関する公式規約及びご利用条件</h1>
        <p className="text-xs text-pearl-silver/80">
          改定日：二〇二六年 施行 ・ 蒼海リゾート（Aomi Ocean Resort）運営委員会
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">1. 事前ご相談制度および本お申し込みの確定について</h2>
          <p>
            蒼海リゾートにおける宿泊契約の確定は、事前ご相談フォームの送信ならびに執事からの手配書承認へのご署名がなされた時点をもって有効となります。
          </p>
        </section>

        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">2. 天候トラブル時及び海洋条件に応じた船舶変更対応</h2>
          <p>
            台風などの著しい海上荒天が起きた際も、水深十五〜三十メートルに位置する海中客室自体の居住環境は平穏および安全が維持されます。ただし送迎ヨットから直行ヘリコプター等への切り替え調整が行われる場合がございます。
          </p>
        </section>

        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">3. 海洋保全規程およびサンゴ庭園保護ルール</h2>
          <p>
            館外の海中環境ならびに干潮時リーフ散策等 において、生長途中のサンゴや海洋生物に悪意をもって危害を加える行為は厳格に禁止されており、違反時には直ちにご退室を申し入れる場合があります。
          </p>
        </section>
      </div>

      <div className="pt-6 text-center">
        <Link href="/" className="btn-outline-aqua !text-xs !py-3 !px-8 font-bold font-serif inline-block">
          &lsaquo; トップページへと戻る
        </Link>
      </div>
    </div>
  );
}
