"use client";

import React, { useState, useEffect } from "react";

export default function OceanViewDashboard() {
  // Real-time fluctuating state simulations for undersea atmosphere
  const [temp, setTemp] = useState("24.2");
  const [salinity, setSalinity] = useState("35.4");
  const [oxygen, setOxygen] = useState("6.8");
  const [currentSpeed, setCurrentSpeed] = useState("0.12");
  const [noiseLevel, setNoiseLevel] = useState("28.4");
  const [lastUpdated, setLastUpdated] = useState("たった今更新");

  useEffect(() => {
    const timer = setInterval(() => {
      setTemp((24.0 + Math.random() * 0.4).toFixed(1));
      setSalinity((35.3 + Math.random() * 0.2).toFixed(1));
      setOxygen((6.7 + Math.random() * 0.3).toFixed(1));
      setCurrentSpeed((0.09 + Math.random() * 0.05).toFixed(2));
      setNoiseLevel((27.5 + Math.random() * 2.0).toFixed(1));
      const hours = new Date().getHours().toString().padStart(2, '0');
      const mins = new Date().getMinutes().toString().padStart(2, '0');
      const secs = new Date().getSeconds().toString().padStart(2, '0');
      setLastUpdated(`${hours}時${mins}分${secs}秒 受信`);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const resetSensors = () => {
    setLastUpdated("手動調整完了 （全センサー稼働中）");
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="marine-panel p-6 sm:p-10 border border-aqua-300/30 shadow-[0_0_40px_rgba(34,211,238,0.15)] relative overflow-hidden font-sans text-xs sm:text-sm space-y-8">
        
        {/* Decorative corner indicators */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-aqua-300"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-aqua-300"></div>
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-aqua-300"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-aqua-300"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-aqua-300/20 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-aqua-300 text-[11px] uppercase font-bold tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>水底環境リアルタイムモニタリング及び環境センサーデータ</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wider">
              現在の館外深層海域 ・ 測定テレメトリー
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded bg-ocean-950 border border-aqua-300/40 text-[11px] text-pearl-silver">
              システム状態: <strong className="text-emerald-400 font-normal">正常稼働中 (1.0気圧維持制御)</strong>
            </span>
            <button
              onClick={resetSensors}
              className="px-3 py-1 rounded bg-aqua-400/20 text-aqua-300 border border-aqua-300/40 hover:bg-aqua-400/30 transition-colors text-[11px] font-semibold"
            >
              センサー再計測
            </button>
          </div>
        </div>

        {/* Real-time Metric Cards Matrix */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Card 1: Water Temperature */}
          <div className="bg-ocean-950/80 border border-aqua-300/15 p-4 rounded-lg space-y-2 text-center flex flex-col justify-center">
            <span className="text-[11px] text-pearl-silver font-bold block">館外海水温度 (水深30米)</span>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              {temp} <span className="text-sm font-normal text-aqua-300">℃</span>
            </div>
            <span className="text-[10px] text-emerald-400 block">サンゴ生育適正水域保持</span>
          </div>

          {/* Card 2: Salinity */}
          <div className="bg-ocean-950/80 border border-aqua-300/15 p-4 rounded-lg space-y-2 text-center flex flex-col justify-center">
            <span className="text-[11px] text-pearl-silver font-bold block">海水塩分濃度</span>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              {salinity} <span className="text-sm font-normal text-aqua-300">実用塩分単位</span>
            </div>
            <span className="text-[10px] text-pearl-silver/80 block">極めて高い透明度を確保</span>
          </div>

          {/* Card 3: Dissolved Oxygen */}
          <div className="bg-ocean-950/80 border border-aqua-300/15 p-4 rounded-lg space-y-2 text-center flex flex-col justify-center">
            <span className="text-[11px] text-pearl-silver font-bold block">海水溶存酸素量</span>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              {oxygen} <span className="text-sm font-normal text-aqua-300">mg/L</span>
            </div>
            <span className="text-[10px] text-emerald-400 block">回遊魚群による好適回遊域</span>
          </div>

          {/* Card 4: Current Velocity */}
          <div className="bg-ocean-950/80 border border-aqua-300/15 p-4 rounded-lg space-y-2 text-center flex flex-col justify-center">
            <span className="text-[11px] text-pearl-silver font-bold block">深層海流速度</span>
            <div className="text-2xl sm:text-3xl font-bold text-white">
              {currentSpeed} <span className="text-sm font-normal text-aqua-300">m/s</span>
            </div>
            <span className="text-[10px] text-pearl-silver/80 block">微弱かつ極めて穏やかな海流</span>
          </div>

          {/* Card 5: Ambient Noise Decibel */}
          <div className="col-span-2 lg:col-span-1 bg-ocean-950/80 border border-aqua-300/15 p-4 rounded-lg space-y-2 text-center flex flex-col justify-center">
            <span className="text-[11px] text-pearl-silver font-bold block">客室環境静けさ指数</span>
            <div className="text-2xl sm:text-3xl font-bold text-aqua-300">
              {noiseLevel} <span className="text-sm font-normal text-pearl-white">デシベル</span>
            </div>
            <span className="text-[10px] text-emerald-400 block">深夜の森林を超える静寂保証</span>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-aqua-300/10 text-[11px] text-pearl-silver/80">
          <span>※ 水中キャビン内の温度は常時 24.0℃、気圧は地上と同一の 1.0 気圧に自動継続維持されています。</span>
          <span className="text-aqua-300 font-bold">最終計測通信時刻: {lastUpdated}</span>
        </div>

      </div>
    </section>
  );
}
