"use client";
import { motion } from "framer-motion";
export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.4 }} className="mx-auto max-w-5xl scroll-mt-40 px-5 py-14 lg:scroll-mt-24">
      <h2 className="mb-8 text-3xl font-semibold uppercase tracking-widest text-accent">{title}</h2>
      {children}
    </motion.section>
  );
}
