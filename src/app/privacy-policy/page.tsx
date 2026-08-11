import React from "react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12 font-sans text-pearl-silver text-xs sm:text-sm leading-relaxed">
      <div className="border-b border-aqua-300/20 pb-6 space-y-3 text-center sm:text-left">
        <span className="text-xs text-aqua-300 font-bold tracking-widest block uppercase">個人情報の取り扱いおよび秘密保持の誓約</span>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white">プライバシーポリシー及び個人情報取扱方針</h1>
        <p className="text-xs text-pearl-silver/80">
          改定日：二〇二六年 施行 ・ 蒼海リゾート（Aomi Ocean Resort）運営委員会
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">1. ご収集する個人情報および特別な医療・嗜好配慮情報の保護</h2>
          <p>
            当ホテル（蒼海リゾート）では、最高峰の執事サービス及び安全な気圧・海洋滞在をご提供するため、ご予約時にお客様のお名前、ご連絡先メールアドレス、アレルギー嗜好情報をお伺いいたします。お預かりしたすべてのデータは高セキュリティで保管され、外部のメディアや第三者への漏洩・開示は断じて行いません。
          </p>
        </section>

        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">2. 著名人・VIPゲスト様向け秘密保持（お忍びステイ）規程</h2>
          <p>
            当ホテルでは、ご滞在されるすべてのお客さまにお忍びで心身の休養をご提供するため、従業員全員との間で最高裁判所基準に準拠した厳格な守秘義務契約（NDA）を結んでおります。館内における情報発信も保護されています。
          </p>
        </section>

        <section className="space-y-3 bg-ocean-900/70 p-6 rounded-xl border border-aqua-300/15">
          <h2 className="text-lg font-serif font-bold text-white">3. クッキー（Cookie）およびサーバー分析について</h2>
          <p>
            本公式ウェブサイトでは、お客様の利便性向上ならびに暗号化セッション保持を目的にクッキーを利用いたします。個人特定を伴う広告販売等の二次利用はお断りしております。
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
