export default function Inside() {
  return (
    <section className="relative h-[700px] flex items-center justify-center text-white overflow-hidden">
      {/* BACKGROUND SEGITIGA */}
      <img
        src="/segitiga.png"
        alt="bg"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] max-w-none opacity-95"
      />

{/* BINTANG KIRI */}
<img
  src="/Kiri.png"
  className="absolute bottom-10 left-20 w-[260px] md:w-[300px] opacity-90"
/>

{/* BINTANG KANAN */}
<img
  src="/Kanan.png"
  className="absolute bottom-10 right-20 w-[260px] md:w-[300px] opacity-90"
/>

      {/* CONTENT */}
      <div className="relative z-10 text-center flex flex-col items-center gap-6">
        {/* LOGO */}
        <img src="/Logo.png" alt="Logo" className="w-16 md:w-20" />

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
          Inside SEMANTIK
        </h2>

        {/* DESC */}
        <p className="max-w-xl text-gray-200 text-sm md:text-base leading-relaxed">
          SEMANTIK 9.0 adalah wadah bagi mahasiswa informatika unsika untuk
          menunjukan bakat dan keahlian melalui ajang kompetisi hard skill dalam
          bidang informatika.
        </p>
      </div>
    </section>
  );
}
