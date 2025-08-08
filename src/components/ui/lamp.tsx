"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-[300px] flex-col items-center justify-center overflow-hidden bg-transparent w-full rounded-md z-0",
        className
      )}
    >
      <div className="relative flex w-full h-full items-center justify-center isolate z-0">
        {/* Left light ray */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-40 overflow-visible w-[30rem] bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top] opacity-40"
        >
          <div className="absolute w-[100%] left-0 bg-transparent h-32 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-transparent bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        
        {/* Right light ray */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-40 w-[30rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top] opacity-40"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-transparent bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-transparent h-32 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        
        {/* Soft ambient glow */}
        <div className="absolute top-1/2 h-32 w-full translate-y-12 scale-x-150 bg-transparent blur-3xl"></div>
        <div className="absolute top-1/2 z-50 h-32 w-full bg-transparent opacity-3 backdrop-blur-md"></div>
        
        {/* Main light source - soft and natural */}
        <div className="absolute inset-auto z-50 h-24 w-[28rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-20 blur-3xl"></div>
        
        {/* Secondary light sources - multiple layers for natural effect */}
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-24 w-64 -translate-y-[4rem] rounded-full bg-cyan-400 blur-3xl opacity-25"
        ></motion.div>
        
        {/* Additional soft light layers */}
        <div className="absolute inset-auto z-35 h-20 w-[25rem] -translate-y-[6rem] rounded-full bg-cyan-300 opacity-15 blur-2xl"></div>
        <div className="absolute inset-auto z-40 h-16 w-[20rem] -translate-y-[7rem] rounded-full bg-cyan-200 opacity-10 blur-xl"></div>
        
        {/* Soft light line - more natural gradient */}
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-1 w-[30rem] -translate-y-[5rem] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-40 blur-sm"
        ></motion.div>

        {/* Bottom glow layer */}
        <div className="absolute inset-auto z-40 h-32 w-full -translate-y-[8rem] bg-transparent"></div>
      </div>

      <div className="relative z-50 flex -translate-y-20 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};
