import Image from "next/image";

export default function Guide() {
  return (
    <section className="relative py-24 text-center overflow-hidden">
      
      {/* Background kiri */}
<div className="absolute left-0 top-1/2 -translate-y-1/2 w-[250px] h-[250px] opacity-50">
  <Image
    src="/1.png"
    alt="bg1"
    fill
    className="object-contain brightness-125 contrast-125"
  />
</div>

<div className="absolute right-0 top-1/2 -translate-y-1/2 w-[250px] h-[250px] opacity-50">
  <Image
    src="/2.png"
    alt="bg2"
    fill
    className="object-contain brightness-125 contrast-125"
  />
</div>

      {/* Title */}
      <h2 className="text-5xl font-bold leading-tight text-white relative z-10">
        Your{" "}
        <span className="bg-gradient-to-r from-purple-500 to-cyan-500 text-transparent bg-clip-text">
          Guide
        </span>{" "}
        Before
        <br />
        the Journey
      </h2>

      {/* Subtitle */}
      <p className="text-white mt-4 max-w-xl mx-auto relative z-10">
        Pastikan kamu memahami seluruh ketentuan, alur pendaftaran,
        dan detail perlombaan yang telah disusun.
      </p>

      {/* Card */}
      <div className="relative mt-16 flex justify-center z-10">
        <div className="absolute w-[380px] h-[330px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-40 blur-2xl rounded-2xl"></div>
        <div className="relative w-[350px] h-[300px] bg-white rounded-2xl shadow-lg"></div>
      </div>

    </section>
  );
}