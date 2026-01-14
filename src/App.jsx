import React from "react";
import { motion } from "framer-motion";

export default function AnimatedButton() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&family=VT323&display=swap');
      `}</style>
     

      <motion.button
        className="relative w-102 h-35 rounded-[33px] bg-white/50 border-none shadow-[0_4px_10px_rgba(0,0,0,0.1)] overflow-hidden "
        style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
        whileTap={{ scale: 0.98 }}
      >
        
        <motion.div className="absolute inset-0 w-full h-full scale-[1.4]  bg-[conic-gradient(at_center,yellow,orange)] blur-[40px]  opacity-100 animate-spin" />

        <motion.span className="inline-block rounded-[25px] text-[42px]  bg-linear-to-b from-[#424242] to-[#343434] text-white px-5 py-3.75 relative shadow-[0_8px_10px_rgba(0,0,0,0.3)]">
          <span className="block rounded-[50px]  px-7.5 py-3  bg-linear-to-b from-[#2d2d2d] to-[#424242]">
            + Add to cart
          </span>
        </motion.span>
      </motion.button>
    </div>
  );
}
