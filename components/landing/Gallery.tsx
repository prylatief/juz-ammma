
import React from 'react';

const images = [
  {src:'https://picsum.photos/seed/class1/500/300', title:'Kelas Hafalan Pagi'},
  {src:'https://picsum.photos/seed/coloring2/500/700', title:'Mewarnai Huruf Hijaiyah'},
  {src:'https://picsum.photos/seed/craft3/500/500', title:'Membuat Miniatur Masjid'},
  {src:'https://picsum.photos/seed/game4/500/400', title:'Permainan Bingo Ayat'},
  {src:'https://picsum.photos/seed/group5/500/600', title:'Kegiatan Kelompok'},
  {src:'https://picsum.photos/seed/story6/500/350', title:'Mendengarkan Kisah Nabi'},
];

export default function Gallery() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-slate-800">Galeri Kegiatan</h2>
        <div className="columns-2 sm:columns-3 gap-4 [column-fill:_balance]">
          {images.map((image, index) => (
            <div key={index} className="relative rounded-xl overflow-hidden block mb-4 group">
              <img src={image.src} alt={image.title} className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white p-4 text-sm font-semibold">{image.title}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a className="font-semibold text-emerald-600 hover:text-emerald-700 underline" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            Lihat Lebih Banyak di Instagram 📸
          </a>
        </div>
      </div>
    </section>
  );
}
