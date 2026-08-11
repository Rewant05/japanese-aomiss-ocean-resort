"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactDrawerOpen, setContactDrawerOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "ホーム", href: "/" },
    { name: "理念と魅力", href: "/about" },
    { name: "水中客室", href: "/suites" },
    { name: "海中懐石", href: "/dining" },
    { name: "海洋スパ", href: "/spa" },
    { name: "アクティビティ", href: "/experiences" },
    { name: "環境保全", href: "/sustainability" },
    { name: "よくあるご質問", href: "/faq" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-ocean-950/90 backdrop-blur-md border-b border-aqua-300/20 shadow-[0_4px_30px_rgba(4,13,26,0.8)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-ocean-900 via-teal-950 to-aqua-400 p-[1px] shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all duration-500">
            <div className="w-full h-full bg-ocean-950 rounded-full flex items-center justify-center font-serif text-lg font-bold text-aqua-300 group-hover:text-white transition-colors">
              蒼
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-serif font-bold tracking-widest text-pearl-white group-hover:text-aqua-300 transition-colors">
              蒼海リゾート
            </span>
            <span className="text-[10px] font-sans tracking-[0.25em] text-aqua-300 font-semibold uppercase">
              日本初 ・ 水中ラグジュアリーホテル
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 text-xs font-sans tracking-widest text-pearl-silver">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 relative font-medium transition-colors hover:text-aqua-300 ${
                  isActive ? "text-aqua-300 font-bold" : ""
                }`}
              >
                <span>{item.name}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-aqua-300 to-transparent shadow-[0_0_8px_rgba(34,211,238,1)]"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Actions & Concierge Drawer Trigger */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={() => setContactDrawerOpen(true)}
            className="text-xs text-pearl-silver hover:text-aqua-300 transition-colors py-2 px-3 border border-aqua-300/30 rounded bg-ocean-900/50 hover:bg-ocean-900 hover:border-aqua-300/60 shadow-sm"
          >
            コンシェルジュ窓口
          </button>
          <Link
            href="/reservation"
            className="btn-aqua !py-2.5 !px-5 !text-xs shadow-lg shadow-aqua-400/20"
          >
            ご宿泊 ・ 空き枠相談
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex xl:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-pearl-silver hover:text-aqua-300 focus:outline-none"
            aria-label="メニュー切り替え"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between overflow-hidden">
              <span className={`w-full h-0.5 bg-current transition-all duration-300 origin-right ${mobileMenuOpen ? "-rotate-45 -translate-y-0.5" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? "opacity-0 translate-x-3" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 origin-right ${mobileMenuOpen ? "rotate-45 translate-y-0.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-ocean-950 border-b border-aqua-300/20 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-3 text-sm font-sans tracking-wide">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded border border-aqua-300/10 bg-ocean-900/60 text-center hover:bg-ocean-900 hover:text-aqua-300 hover:border-aqua-300/40 transition-all ${
                  pathname === item.href ? "text-aqua-300 font-bold border-aqua-300/40 bg-ocean-900" : "text-pearl-silver"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-aqua-300/10 flex flex-col sm:hidden gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setContactDrawerOpen(true);
              }}
              className="w-full text-center py-2.5 text-xs border border-aqua-300/30 rounded text-pearl-white bg-ocean-900/50 font-sans"
            >
              コンシェルジュ直通窓口を開く
            </button>
            <Link
              href="/reservation"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-aqua w-full text-center !py-3 !text-xs font-bold"
            >
              ご宿泊 ・ 空き枠相談画面へ
            </Link>
          </div>
          <p className="text-[11px] text-pearl-silver/60 font-sans text-center">
            一日四組限定 ・ 水深三十メートルの静謐空間
          </p>
        </div>
      )}
    </header>

      {/* Concierge VIP Quick Contact Modal / Drawer */}
      {contactDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ocean-950/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-ocean-900 border-2 border-aqua-300/50 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-[0_0_50px_rgba(34,211,238,0.3)] text-pearl-silver relative">
            <button
              onClick={() => setContactDrawerOpen(false)}
              className="absolute top-4 right-4 text-pearl-silver hover:text-aqua-300 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full bg-ocean-950 border border-aqua-300/20"
            >
              &times;
            </button>
            <div className="space-y-2 text-center border-b border-aqua-300/20 pb-4">
              <span className="text-[10px] text-aqua-300 tracking-[0.25em] font-sans block font-semibold">
                お客様専用コンシェルジュご相談窓口
              </span>
              <h3 className="text-xl font-serif font-bold text-white">専従バトラー直通サービス</h3>
              <p className="text-xs text-pearl-silver/80 font-sans">
                宿泊日時やお祝いの演出、ヘリコプターやヨット送迎等のお手配は、こちらの総合デスクがご対応申し上げます。
              </p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-3 bg-ocean-950 rounded border border-aqua-300/20 space-y-1">
                <span className="text-aqua-300 font-bold block text-[11px]">お電話でのお問い合わせ・事前調整</span>
                <a href="tel:090-0000-0000" className="text-base text-white hover:underline font-serif block font-bold tracking-wider">
                  098-900-8800 <span className="text-xs text-pearl-silver/70">(年中無休 ・ 二十四時間対応)</span>
                </a>
              </div>
              <div className="p-3 bg-ocean-950 rounded border border-aqua-300/20 space-y-1">
                <span className="text-coral-400 font-bold block text-[11px]">秘密保持契約 (機密保護対応) 窓口</span>
                <p className="text-[11px] text-pearl-silver leading-relaxed font-sans">
                  著名人様、王室関係者様のお忍び宿泊や企業全館チャーターにおける秘密保持誓約のご請求はお申し込み時にお申し付けください。
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/contact"
                onClick={() => setContactDrawerOpen(false)}
                className="btn-outline-aqua text-center !py-3 !text-xs font-bold font-serif"
              >
                WEB専用メッセージ送信フォームへ移動する
              </Link>
              <button
                onClick={() => setContactDrawerOpen(false)}
                className="text-xs text-pearl-silver hover:text-white transition-colors text-center py-1 font-sans"
              >
                画面を閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
