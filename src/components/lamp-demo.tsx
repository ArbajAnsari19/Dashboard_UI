"use client";
import { motion } from "framer-motion";
import { LampContainer } from "./ui/lamp";

interface LampDemoProps {
  title: string;
  subtitle: string;
}

export default function LampDemo({ title, subtitle }: LampDemoProps) {
  return (
    <LampContainer className="h-[300px] bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.5 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          delay: 0.3,
          duration: 1,
          ease: "easeOut",
        }}
        className="text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.3,
            duration: 1,
            ease: "easeOut",
          }}
          className="bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-500 py-4 bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl mb-2"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.6,
            duration: 0.8,
            ease: "easeOut",
          }}
          className="text-cyan-200 text-lg"
        >
          {subtitle}
        </motion.p>
      </motion.div>
    </LampContainer>
  );
}
