import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ocean-950 border-t border-aqua-300/20 text-pearl-silver text-xs pt-16 pb-12 overflow-hidden relative font-sans">
      {/* Subtle bottom environmental light effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-2 bg-gradient-to-r from-transparent via-aqua-300/40 to-transparent blur-sm pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Tier: Identity & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-aqua-300/15 pb-12">
          
          {/* Brand Philosophy */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-ocean-900 border border-aqua-300/40 flex items-center justify-center font-serif text-lg font-bold text-aqua-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                蒼
              </div>
              <span className="text-xl font-serif font-bold text-pearl-white tracking-widest">
                蒼海リゾート
              </span>
            </Link>
            <p className="text-xs text-pearl-silver/90 leading-relaxed font-sans">
              海を征服するのではなく、海の懐で息を重ねる。日本で最初となる完全プライベートの水中ラグジュアリーホテル。全室から広がる水深三十メートルの劇的な青い世界でお待ち申し上げます。
            </p>
            <div className="pt-2 flex items-center gap-3 text-[11px] font-sans text-aqua-300">
              <span>環境省指定サンゴ養殖共同事業指定ホテル</span>
              <span>・</span>
              <span>耐圧安全性能公式認証取得済み</span>
            </div>
          </div>

          {/* Locations & Coordinates */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-sm font-serif font-bold text-white tracking-widest border-l-2 border-aqua-300 pl-3">
              所在地及び海域座標
            </h4>
            <div className="space-y-3 font-sans text-xs text-pearl-silver/90">
              <div>
                <strong className="text-white block font-sans font-bold">沖縄 ・ 慶良間諸島沖 水深三十米別邸</strong>
                <span className="text-[11px] text-pearl-silver/70">北緯 26°11′24″ / 東経 127°19′58″ （専用カタマランヨット・ヘリポート発着場完備）</span>
              </div>
              <div>
                <strong className="text-white block font-sans font-bold">鹿児島 ・ 奄美大島沖 珊瑚サンクチュアリ</strong>
                <span className="text-[11px] text-pearl-silver/70">北緯 28°19′02″ / 東経 129°29′14″ （全館貸切及び研究調査特別ドーム）</span>
              </div>
              <div>
                <strong className="text-white block font-sans font-bold">那覇及び奄美 各空港 VIP出迎えハイヤー窓口</strong>
                <span className="text-[11px] text-pearl-silver/70">ご到着ゲートより専用保安ハイヤーにて桟橋まで直行ご送迎をお約束いたします。</span>
              </div>
            </div>
          </div>

          {/* Newsletter / Seasonal Journal Subscription */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-serif font-bold text-white tracking-widest border-l-2 border-aqua-300 pl-3">
              最新情報および季節のお便り受信
            </h4>
            <p className="text-xs text-pearl-silver/80">
              メールアドレスをご登録いただくことで、四季の海中懐石献立の更新や先行貸切空き日程をご案内いたします。
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="vip-guest@example.com"
                className="w-full px-3.5 py-2.5 bg-ocean-900/80 border border-aqua-300/30 rounded text-xs text-white placeholder:text-pearl-silver/40 focus:outline-none focus:border-aqua-300 font-sans"
                required
              />
              <button type="submit" className="btn-outline-aqua w-full !py-2.5 !text-xs font-bold">
                季節のお便りを受信する
              </button>
            </form>
          </div>

        </div>

        {/* Middle Tier: Navigation Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-4 text-xs font-sans">
          <div className="space-y-3">
            <span className="text-xs text-aqua-300 font-bold block tracking-wider">リゾート体験の数々</span>
            <ul className="space-y-2 text-pearl-silver">
              <li><Link href="/" className="hover:text-white transition-colors">ホームページトップ</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">建築理念と魅力</Link></li>
              <li><Link href="/suites" className="hover:text-white transition-colors">水中客室の仕様一覧</Link></li>
              <li><Link href="/dining" className="hover:text-white transition-colors">海中レストラン「深龍宮」</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-xs text-coral-400 font-bold block tracking-wider">至福のくつろぎと活動</span>
            <ul className="space-y-2 text-pearl-silver">
              <li><Link href="/spa" className="hover:text-white transition-colors">タラソテラピー海洋スパ</Link></li>
              <li><Link href="/experiences" className="hover:text-white transition-colors">干潮時リーフ散策体験</Link></li>
              <li><Link href="/experiences" className="hover:text-white transition-colors">神秘の夜間ダイビング</Link></li>
              <li><Link href="/experiences" className="hover:text-white transition-colors">水晶の洞窟ワインセッション</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-xs text-gold-soft font-bold block tracking-wider">ご案内・お問い合わせ</span>
            <ul className="space-y-2 text-pearl-silver">
              <li><Link href="/reservation" className="hover:text-white transition-colors">宿泊事前お申し込み窓口</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">コンシェルジュ直通デスク</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">よくあるご質問 (医学および気圧等)</Link></li>
              <li><Link href="/sustainability" className="hover:text-white transition-colors">環境保全及びサンゴ保護活動</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-xs text-emerald-400 font-bold block tracking-wider">法務・個人情報規約</span>
            <ul className="space-y-2 text-pearl-silver">
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">個人情報保護方針</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">著名人様向け秘密保持対応</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">宿泊および施設利用規約</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">荒天時の安心優先振替保証</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier: Copyright & Environmental Statement */}
        <div className="pt-8 border-t border-aqua-300/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] font-sans text-pearl-silver/60">
          <p>
            著作権所有 &copy; {new Date().getFullYear()} 蒼海リゾート株式会社 無断転載および無断複写を固く禁じます。
          </p>
          <div className="flex items-center gap-4">
            <span className="hover:text-aqua-300 cursor-pointer">公式インスタグラム</span>
            <span>・</span>
            <span className="hover:text-aqua-300 cursor-pointer">公式エックス</span>
            <span>・</span>
            <span className="hover:text-aqua-300 cursor-pointer">公式フェイスブック</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
