
import React from 'react';

const testimonials = [
  { quote: "Anak saya jadi semangat menghafal karena worksheet yang seru dan bisa diwarnai! Terima kasih Al Banna.", name: "Bunda Aisyah", stars: 5 },
  { quote: "Metode belajarnya sangat cocok untuk anak-anak. Interaktif dan tidak membosankan. Sangat direkomendasikan.", name: "Ayah Budi", stars: 5 },
  { quote: "Luar biasa! Perkembangan hafalan anak saya meningkat pesat setelah mengikuti program di sini.", name: "Ibu Fatimah", stars: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center text-slate-800">Testimoni Orang Tua</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="rounded-2xl p-6 bg-white/80 backdrop-blur-sm shadow-lg flex flex-col">
              <div className="text-6xl leading-none text-emerald-300">“</div>
              <p className="flex-grow -mt-8 text-slate-700">{testimonial.quote}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-emerald-200 grid place-content-center font-bold text-emerald-700">{testimonial.name.charAt(0)}</div>
                <div>
                  <div className="font-semibold text-slate-800">{testimonial.name}</div>
                  <div className="text-yellow-500 flex">{'★'.repeat(testimonial.stars)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
