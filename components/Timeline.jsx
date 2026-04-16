"use client";
import { motion } from "framer-motion";

export default function Timeline() {
  return (
    <section className="py-32 text-center text-white relative">

      <h2 className="text-3xl mb-10">Timeline</h2>

      <motion.div
        initial={{ y: 200 }}
        whileInView={{ y: -200 }}
        transition={{ duration: 2 }}
        className="text-3xl"
      >
        🚀
      </motion.div>

      <div className="mt-10 space-y-6">
        <p>Pendaftaran</p>
        <p>Penyisihan</p>
        <p>Final</p>
      </div>

    </section>
  );
}