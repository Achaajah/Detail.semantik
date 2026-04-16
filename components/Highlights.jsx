import Image from "next/image";

function HighlightRow() {
  return (
    // Kita gunakan grid 5 kolom: [Kartu] [Kartu] [Logo] [Kartu] [Kartu]
    <div className="relative grid grid-cols-5 items-center gap-2 max-w-6xl mx-auto">
      
      {/* Kartu Kiri 1 */}
      <div className="bg-gray-300 aspect-video rounded-sm w-full"></div>
      
      {/* Kartu Kiri 2 + Efek Sinar */}
      <div className="relative aspect-video">
        {/* <div className="absolute inset-0 bg-gray-300 rounded-sm z-10"></div> */}
        {/* Glow menyembur ke arah logo */}
        <Image
          src="/glow.svg"
          alt="glow"
          width={200}
          height={150}
          className="absolute top-1/2 -right-12 -translate-y-1/2 opacity-80 z-20 mix-blend-screen"
        />
      </div>

      {/* Logo Tengah */}
      <div className="relative flex justify-center z-30">
        <Image
          src="/s.png"
          alt="logo"
          width={120}
          height={120}
          className="drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]"
        />
      </div>

      {/* Kartu Kanan 1 + Efek Sinar */}
      <div className="relative aspect-video">
        {/* <div className="absolute inset-0 bg-gray-300 rounded-sm z-10"></div> */}
        {/* Glow menyembur ke arah logo dari kanan */}
        <Image
          src="/glow.svg"
          alt="glow"
          width={200}
          height={150}
          className="absolute top-1/2 -left-10 -translate-y-1/2 opacity-80 z-20 scale-x-[-1] mix-blend-screen"
        />
      </div>

      {/* Kartu Kanan 2 */}
      <div className="bg-gray-300 aspect-video rounded-sm w-full"></div>
      
    </div>
  );
}

export default function Highlights() {
  return (
    <section className="py-24 text-center  text-white overflow-hidden">
      
      {/* Title */}
      <h2 className="text-5xl font-bold tracking-widest uppercase">
        SEMANTIK <span className="text-cyan-400">Highlights</span>
      </h2>

      {/* Subtitle */}
      <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg px-4">
        Sekilas tentang momen-momen menarik yang menangkap
        energi dan kreativitas para peserta SEMANTIK
      </p>

      {/* Content Container */}
      <div className="mt-20 space-y-20 px-4">
        
        <HighlightRow />

        {/* Divider - Dibuat lebih tipis dan menyebar */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>

        <HighlightRow />

      </div>
    </section>
  );
}