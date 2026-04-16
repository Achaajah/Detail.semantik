"use client";

import Image from "next/image";

const data = [
  "Design Grafis",
  "Typing Competition",
  "Competitive Programming",
];

export default function Challenge() {
  return (
    <section className="relative pt-40 pb-32 text-white overflow-hidden">

      {/* 👑 MAHKOTA (SESUAI FIGMA) */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-6 z-20">
        <Image
          src="/Crown.png"
          alt="crown"
          width={143}
          height={134}
          className="drop-shadow-[0_0_40px_rgba(255,0,255,0.9)]"
        />
      </div>

      {/* 🌌 BACKGROUND GLOW */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[600px] h-[300px] bg-fuchsia-600/40 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">

        {/* 🪽 SAYAP + TITLE */}
        <div className="relative flex flex-col items-center">

          {/* SAYAP KIRI */}
          <div className="absolute left-0 -translate-x-[100%] top-0">
            <Image
              src="/left.png"
              alt="wing"
              width={320}
              height={320}
              className="drop-shadow-[0_0_40px_rgba(0,255,255,0.6)]"
            />
          </div>

          {/* SAYAP KANAN */}
          <div className="absolute right-0 translate-x-[100%] top-0">
            <Image
              src="/left.png"
              alt="wing"
              width={320}
              height={320}
              className="scale-x-[-1] drop-shadow-[0_0_40px_rgba(255,0,255,0.6)]"
            />
          </div>

          {/* TITLE */}
          <h2 className="text-5xl font-bold mt-24 text-center">
            Choose Your
          </h2>

          <h2 className="text-5xl font-bold text-cyan-400 text-center
            drop-shadow-[0_0_20px_rgba(0,255,255,1)]">
            Challenge
          </h2>
        </div>

        {/* DESC */}
        <p className="max-w-md text-center text-gray-300 mt-6 mb-16 text-sm leading-relaxed">
          Jelajahi berbagai kompetisi dan temukan tantangan
          yang sesuai dengan keterampilan dan minat kamu
        </p>

        {/*  CARDS */}
        <div className="grid md:grid-cols-3 gap-10">

          {data.map((item, i) => (
            <div key={i} className="relative">

              {/* CARD */}
              <div className="relative w-[260px] h-[180px] rounded-[30px] bg-[#D9D9D9] overflow-hidden">

                {/* NOTCH */}
                <div className="absolute -bottom-10 left-6 w-28 h-28 bg-[#050014] rounded-full"></div>

                {/* CONTENT */}
                <div className="p-6 text-black">
                  <h3 className="text-lg font-semibold leading-snug">
                    {item}
                  </h3>
                </div>

              </div>

              {/* BUTTON */}
              <button className="absolute bottom-0 left-10 translate-y-1/2
                px-4 py-1 text-xs rounded-full
                bg-gradient-to-r from-cyan-400 to-fuchsia-500
                shadow-[0_0_12px_rgba(0,255,255,0.8)] text-white">
                Daftar →
              </button>

              {/* BAR */}
              <div className="absolute bottom-3 right-5 w-24 h-2 
                rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500">
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}