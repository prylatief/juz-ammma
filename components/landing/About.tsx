
import React from 'react';
import { Heart, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="absolute -z-10 inset-0 pointer-events-none" aria-hidden="true">
        <div className="w-72 h-72 bg-emerald-200/30 blur-3xl rounded-full absolute -top-10 -left-10"/>
        <div className="w-72 h-72 bg-yellow-200/30 blur-3xl rounded-full absolute bottom-0 right-0"/>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div className="rounded-3xl overflow-hidden shadow-lg relative group">
          <img src="https://picsum.photos/seed/quran-kid/600/400" alt="Anak sedang mengaji Al-Qur'an dengan gembira" className="w-full h-auto object-cover"/>
          <blockquote className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur rounded-xl p-4 text-sm italic text-slate-700">
            “Belajar Al-Qur’an dengan cinta dan keceriaan.”
          </blockquote>
        </div>
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-slate-800">Tentang Kami</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="group rounded-2xl border p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
              <div className="flex items-center gap-2 font-semibold text-lg text-slate-800"><Target className="text-emerald-600"/> Visi</div>
              <p className="mt-2 text-sm text-slate-600">Menumbuhkan generasi cinta Al-Qur’an, berakhlak mulia, dan bahagia dalam belajar.</p>
            </div>
            <div className="group rounded-2xl border p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
              <div className="flex items-center gap-2 font-semibold text-lg text-slate-800"><Heart className="text-gold-400"/> Misi</div>
              <p className="mt-2 text-sm text-slate-600">Menyediakan media hafalan kreatif melalui worksheet, permainan, dan aktivitas pembentukan karakter.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
