
import React from 'react';

const items = [
  {emoji:'🎨', title:'Mewarnai Kaligrafi', text:'Melatih motorik halus dan fokus anak.'},
  {emoji:'📚', title:'Bimbingan Iqro’', text:'Latihan membaca Al-Qur\'an secara terstruktur.'},
  {emoji:'🕌', title:'Adab Sehari-hari', text:'Menerapkan adab makan, tidur, dan bergaul.'},
  {emoji:'🧩', 'title':'Puzzle Islami', 'text':'Mencocokkan huruf, gambar, dan potongan ayat.'},
];

export default function Extracurriculars() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-slate-800">Ekstrakurikuler</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div key={index} className="rounded-2xl border p-6 bg-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="text-5xl" aria-hidden="true">{item.emoji}</div>
              <h3 className="mt-3 font-semibold text-lg text-slate-800">{item.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
