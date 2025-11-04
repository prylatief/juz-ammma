
import React from 'react';

const cards = [
  {title:'Worksheet Juz Amma', desc:'Arab & Transliterasi, hafalan, mewarnai, dan mencocokkan.', color:'bg-emerald-50 border-emerald-200 hover:border-emerald-300'},
  {title:'Permainan Bingo Ayat', desc:'Cara seru dan interaktif untuk hafalan kolektif.', color:'bg-blue-50 border-blue-200 hover:border-blue-300'},
  {title:'Maze Huruf Hijaiyah', desc:'Menghubungkan huruf hijaiyah ke surah yang tepat.', color:'bg-purple-50 border-purple-200 hover:border-purple-300'},
  {title:'Craft Islami Kreatif', desc:'Aktivitas gunting-tempel masjid, wudhu, dan lainnya.', color:'bg-rose-50 border-rose-200 hover:border-rose-300'},
  {title:'Karakter Islami', desc:'Belajar adab dasar: Senyum, Salam, Sapa & empati.', color:'bg-yellow-50 border-yellow-200 hover:border-yellow-300'},
  {title:'Kartu Hafalan Visual', desc:'Kartu dengan ilustrasi surah dan arti ringkasnya.', color:'bg-emerald-50 border-emerald-200 hover:border-emerald-300'},
];

export default function Programs() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-slate-800">Program Unggulan Kami</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div key={index} className={`rounded-2xl border p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${card.color}`}>
              <h3 className="font-semibold text-lg text-slate-800">{card.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{card.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#/worksheet" className="px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg">
            Lihat Worksheet Hafalan
          </a>
        </div>
      </div>
    </section>
  );
}
