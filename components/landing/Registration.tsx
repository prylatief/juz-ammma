
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Registration() {
  return (
    <section id="daftar" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute -z-10 inset-0" aria-hidden="true">
        <div className="w-80 h-80 bg-emerald-200/30 blur-3xl rounded-full absolute -top-10 right-10"/>
        <div className="w-80 h-80 bg-yellow-200/30 blur-3xl rounded-full absolute -bottom-20 left-10"/>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
           <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-800">Hubungi Kami</h2>
           <p className="text-slate-600 mb-6">Jangan ragu untuk bertanya tentang program kami atau proses pendaftaran.</p>
           <div className="space-y-4 text-slate-700">
            <div className="flex items-center gap-3"><Phone className="text-emerald-600 flex-shrink-0"/> +62-812-0000-0000</div>
            <div className="flex items-center gap-3"><Mail className="text-emerald-600 flex-shrink-0"/> info@albanna.sch.id</div>
            <div className="flex items-center gap-3"><MapPin className="text-emerald-600 flex-shrink-0"/> Jl. Pendidikan Islami No. 1, Jakarta, Indonesia</div>
          </div>
        </div>
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-emerald-500 to-gold-400 text-white shadow-xl">
            <h3 className="text-2xl font-bold">Gelombang Pendaftaran Telah Dibuka!</h3>
            <p>Dapatkan diskon khusus untuk pendaftaran lebih awal hingga 31 Desember.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {name:'Reguler', color:'bg-emerald-50 border-emerald-200'},
              {name:'Gold', color:'bg-yellow-50 border-yellow-200'},
              {name:'Emerald', color:'bg-blue-50 border-blue-200'}
            ].map((plan, index) => (
              <div key={index} className={`rounded-2xl border p-5 shadow-sm text-center ${plan.color}`}>
                <div className="font-semibold text-lg">{plan.name}</div>
                <div className="text-3xl font-bold mt-2 text-slate-800">RpXXX rb</div>
                <button className="mt-4 w-full py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors">Daftar</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
