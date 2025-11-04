
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-gold-400 bg-clip-text text-transparent">Al Banna</h3>
          <p className="text-sm mt-2 text-slate-400">Belajar Al-Qur’an dengan Ceria.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="text-sm space-y-2 mt-3">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Home</a></li>
            <li><a href="#daftar" className="hover:text-emerald-400 transition-colors">Pendaftaran</a></li>
            <li><a href="#/worksheet" className="hover:text-emerald-400 transition-colors">Worksheet</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Tentang Kami</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="text-sm space-y-2 mt-3 text-slate-400">
            <li>WA: +62-812-0000-0000</li>
            <li>Email: info@albanna.sch.id</li>
          </ul>
        </div>
         <div>
          <h4 className="font-semibold text-white">Alamat</h4>
          <p className="text-sm mt-3 text-slate-400">Jl. Pendidikan Islami No. 1, Jakarta, Indonesia</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-slate-700 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Al Banna. All rights reserved.
      </div>
    </footer>
  );
}
