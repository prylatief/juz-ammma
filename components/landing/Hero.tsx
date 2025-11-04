
import React from 'react';
import { BookOpen, Moon, Star } from 'lucide-react';

export default function Hero() {
  return (
    <header className="relative min-h-[85vh] flex flex-col items-center justify-center text-center p-4 overflow-hidden bg-gradient-to-br from-emerald-500 via-blue-500 to-gold-400 text-white">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_50%),radial-gradient(circle_at_80%_80%,white,transparent_50%)]" aria-hidden="true"/>
      <div className="relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-200 via-white to-emerald-100 bg-clip-text text-transparent drop-shadow-md">
          Belajar Juz Amma dengan Ceria 🌙
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-emerald-50">
          Worksheet Interaktif & Hafalan Islami untuk Anak — Arab & Transliterasi Indonesia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <a href="#/worksheet" className="px-6 py-3 rounded-2xl bg-gold-400 text-slate-900 font-semibold hover:scale-105 transition-transform shadow-lg">
            🧾 Mulai Worksheet
          </a>
          <a href="#daftar" className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-lg">
            📖 Daftar Santri
          </a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 justify-center mt-10 text-yellow-100 animate-pulse">
          <div className="flex items-center gap-2"><BookOpen size={20}/> 30+ Juz</div>
          <div className="flex items-center gap-2"><Star size={20}/> 500+ Santri</div>
          <div className="flex items-center gap-2"><Moon size={20}/> 10+ Tahun</div>
        </div>
      </div>
    </header>
  );
}
