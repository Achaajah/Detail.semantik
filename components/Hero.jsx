import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <Image
        src="/night.png"
        alt="background"
        fill
        className="object-cover opacity-40"
      />
      <Image
        src="/semantik.png"
        alt="background"
        fill
        className="object-cover opacity-40"
      />

      {/* GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-purple-600 opacity-20 blur-[150px] rounded-full"></div>

      {/* CONTENT */}
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold tracking-widest">
          SEMANTIK
        </h1>

        <p className="mt-4 text-gray-300">
          Informatics Competition
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <button className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400">
            Daftar
          </button>

          <button className="px-6 py-2 rounded-full border border-white">
            Learn More
          </button>
        </div>
      </div>

    </section>
  );
}