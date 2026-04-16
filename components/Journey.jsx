"use client";
import { useState } from "react";

export default function Journey() {
  const [active, setActive] = useState("desain");

  const menus = [
    { id: "desain", label: "Desain Grafis" },
    { id: "typing", label: "Typing Competition" },
    { id: "cp", label: "Competitive Programming" },
  ];

  return (
    <section className="py-24 text-center  text-white">
      
      {/* Title */}
      <h2 className="text-5xl font-bold tracking-wide">
        Your Competition
      </h2>

      <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text mt-2">
        Journey
      </h2>

      {/* Buttons */}
      <div className="flex justify-center gap-6 mt-10">
        {menus.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`px-6 py-2 rounded-full transition-all duration-300
              
              ${
                active === item.id
                  ? "border border-purple-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.7)] bg-[#0a0f1f]"
                  : "bg-[#0a0f1f] text-gray-400 hover:text-white"
              }
            `}
          >
            {item.label}
          </button>
        ))}
      </div>

    </section>
  );
}