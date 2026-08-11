import React from "react";
import SuiteShowcase from "@/components/SuiteShowcase";
import ReservationCTA from "@/components/ReservationCTA";

export default function SuitesPage() {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans text-aqua-300 tracking-[0.3em] uppercase bg-ocean-800 px-4 py-1.5 rounded-full border border-aqua-300/30 font-semibold">
          水中客室の仕様・料金体系
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-pearl-white tracking-widest leading-snug">
          水晶の巨大ウィンドウに輝く、<br />
          <span className="aqua-gradient-text">選ばれし四つのプライベートスイート。</span>
        </h1>
        <p className="text-sm sm:text-base text-pearl-silver/90 leading-relaxed font-sans pt-2">
          青の間、珊瑚スイート、月光ラグーン、そして深海プレミア。すべての客室は完全事前お申し込みによる特別個室です。広々とした室内から手の届きそうなご様子で、青の世界の住人たちとの素晴らしい奇跡のお時間をお過ごしください。
        </p>
      </div>

      <div className="-mt-10">
        <SuiteShowcase />
      </div>

      <div className="max-w-5xl mx-auto bg-ocean-900/80 rounded-2xl border border-aqua-300/25 p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="border-b border-aqua-300/15 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">水中客室 ・ 仕様比較表</h3>
          <span className="text-[11px] font-sans text-aqua-300 font-semibold">全客室：標準気圧 (1.0気圧) 常時自動維持</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-aqua-300/20 font-sans text-aqua-300 text-xs font-bold">
                <th className="py-3.5 px-3">客室名称</th>
                <th className="py-3.5 px-3">設置水深階層</th>
                <th className="py-3.5 px-3">面積 / 定員</th>
                <th className="py-3.5 px-3">水中アクリル窓の仕様</th>
                <th className="py-3.5 px-3">専用特典及び付帯サービス</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-aqua-300/10 font-sans text-pearl-silver">
              <tr className="hover:bg-ocean-800/50 transition-colors">
                <td className="py-4 px-3 font-bold text-white font-serif">青の間 <span className="block text-[11px] text-aqua-300/80 font-sans">水深十五米特別室</span></td>
                <td className="py-4 px-3 text-aqua-300 font-bold">水深 -15 米</td>
                <td className="py-4 px-3">九十五 平米 / 二名様</td>
                <td className="py-4 px-3">幅七米 パノラマウォール （湾曲クリスタルチタン構造）</td>
                <td className="py-4 px-3 text-xs">プライベートチェックイン / 海洋スパ優待 / 海中懐石ディナー</td>
              </tr>
              <tr className="hover:bg-ocean-800/50 transition-colors">
                <td className="py-4 px-3 font-bold text-white font-serif">珊瑚スイート <span className="block text-[11px] text-coral-400/80 font-sans">天然サンゴ庭園室</span></td>
                <td className="py-4 px-3 text-coral-400 font-bold">水深 -18 米</td>
                <td className="py-4 px-3">百十 平米 / 三名様</td>
                <td className="py-4 px-3">養殖サンゴ保護庭園及び熱帯魚ビュー （正面三方向）</td>
                <td className="py-4 px-3 text-xs">干潮時リーフ散策ご招待 / 海洋深層水テラピーバス</td>
              </tr>
              <tr className="hover:bg-ocean-800/50 transition-colors">
                <td className="py-4 px-3 font-bold text-white font-serif">月光ラグーン <span className="block text-[11px] text-gold-soft/80 font-sans">複層階メゾネット別荘</span></td>
                <td className="py-4 px-3 text-gold-soft font-bold">海上 ＋ 水深 -12米</td>
                <td className="py-4 px-3">百四十五 平米 / 四名様</td>
                <td className="py-4 px-3">海上星空インフィニティデッキ ＋ 海中寝室パノラマ</td>
                <td className="py-4 px-3 text-xs">専用水上チャーターヨット直結 / 夜間星空バスタイム</td>
              </tr>
              <tr className="hover:bg-ocean-800/50 transition-colors">
                <td className="py-4 px-3 font-bold text-white font-serif">深海プレミア <span className="block text-[11px] text-emerald-400/80 font-sans">最深部迎賓特別室</span></td>
                <td className="py-4 px-3 text-emerald-400 font-bold">水深 -30米 （最深部）</td>
                <td className="py-4 px-3">二百二十 平米 / 六名様</td>
                <td className="py-4 px-3">三百六十度曲面天井アクリル及び深海インディゴビュー</td>
                <td className="py-4 px-3 text-xs">二十四時間専従執事・専属料理人 / 直通秘密昇降機</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] font-sans text-pearl-silver/80 pt-2 font-semibold">
          ※ すべての客室ご宿泊代金には、朝夕の旬魚会석ディナー、専用ハイヤー及びヨット送迎、ならびに海洋保全協力金が完全網羅されております。
        </p>
      </div>

      <ReservationCTA />
    </div>
  );
}
