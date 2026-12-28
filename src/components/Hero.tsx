'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function Hero() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden bg-[#1b1a6b] py-10">
      {/* 2027 pattern: sun, moon and stars */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ backgroundImage: "url('/images/2027/tapeta.jpg')", backgroundSize: '420px' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1b1a6b]/80 via-[#1b1a6b]/70 to-[#1b1a6b]/95 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 drop-shadow">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-yellow-300 font-semibold">
              {t('subtitle')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
