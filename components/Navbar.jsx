import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="nav-glow fixed top-0 w-full z-50 px-10 py-4 flex justify-between items-center
    backdrop-blur-md border-b border-white/10">

{/* LEFT (LOGO) */}
<Link href="/" className="flex items-center gap-3">
  <img
    src="/Logo.png"
    className="w-10 md:w-12 object-contain"
    alt="logo"
  />

  <h1 className="text-lg md:text-xl font-bold tracking-widest">
    PEKAN IT
  </h1>
</Link>

      {/* RIGHT (MENU) */}
      <ul className="flex items-center gap-10 text-sm">

        <li className="hover:text-cyan-400 transition cursor-pointer">
          Home
        </li>

        <li className="flex items-center gap-1 hover:text-cyan-400 transition cursor-pointer">
          Semantik
          <span className="text-xs">▾</span>
        </li>

        <li className="flex items-center gap-1 hover:text-cyan-400 transition cursor-pointer">
          NIC
          <span className="text-xs">▾</span>
        </li>

        <li className="flex items-center gap-1 hover:text-cyan-400 transition cursor-pointer">
          Seminar
          <span className="text-xs">▾</span>
        </li>

      </ul>
    </nav>
  );
}