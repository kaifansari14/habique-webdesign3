import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#171717] text-[#F4F1EB] flex flex-col items-center justify-center p-6 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-serif tracking-[0.25em] text-[#F4F1EB] uppercase font-light">
          HABIQUE
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xs uppercase tracking-[0.35em] text-[#A58B68] mt-4 font-medium"
        >
          Unique Habitats. Thoughtfully Designed.
        </motion.p>

        {/* Minimal Progress Bar */}
        <div className="w-48 h-[1px] bg-stone-800 mx-auto mt-10 overflow-hidden relative">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-full h-full bg-[#A58B68]"
          />
        </div>
      </motion.div>
    </div>
  );
};
