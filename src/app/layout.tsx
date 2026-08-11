import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "蒼海リゾート | Aomi Ocean Resort - 日本発 極上の海中ラグジュアリーホテル",
  description: "静寂の海底に抱かれる唯一無二の滞在体験「蒼海リゾート / Aomi Ocean Resort」。水深30メートルのパノラマスイート『深海プレミア』『青の間』、海のミネラルスパ、旬の鮮魚を駆使した極上の海中ダイニングへご案内いたします。",
  keywords: "蒼海リゾート, Aomi Ocean Resort, 海中ホテル, 海底リゾート, 水中スイート, 沖縄ラグジュアリー, サンゴ保全, 海中レストラン, マリンスパ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className="bg-ocean-950 text-pearl-white antialiased selection:bg-aqua-300/30 selection:text-aqua-200 overflow-x-hidden min-h-screen flex flex-col justify-between m-0 p-0">
        <Navbar />
        <main className="flex-grow w-full overflow-x-hidden pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
