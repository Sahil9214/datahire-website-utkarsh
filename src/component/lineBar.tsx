"use client";

import React from "react";
import { motion } from "framer-motion";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

const LineBar = () => {
  return (
    <motion.div
      className="container h-[124px] origin-center"
      style={{
        backgroundImage: `url("/line.webp")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      initial={{ opacity: 0, scaleX: 0.92 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: easeOutExpo }}
    />
  );
};

export default LineBar;
