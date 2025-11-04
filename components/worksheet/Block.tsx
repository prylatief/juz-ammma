
import React from 'react';
import { BlockData, SurahDetails } from '../../types';

interface BlockProps {
  type: BlockData['type'];
  data: SurahDetails;
  payload: any;
}

export default function Block({ type, data, payload }: BlockProps) {
  if (type === 'hafalan') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
        <div className="text-emerald-700 text-xs font-bold uppercase tracking-wider">Hafalan</div>
        <div className="font-arabic text-2xl md:text-3xl text-right my-2 text-emerald-900">{data.arab}</div>
        <div className="italic text-sm text-emerald-800">{data.translit}</div>
        <div className="text-sm text-slate-600 mt-1">"{data.arti}"</div>
      </div>
    );
  }

  if (type === 'aktivitas') {
    return (
      <div className="rounded-xl border border-yellow-200 p-4 bg-yellow-50">
        <div className="text-yellow-800 font-semibold">✏️ Tulis ulang ayat & warnai!</div>
        <div className="mt-3 space-y-3">
          {Array.from({ length: payload?.lines ?? 3 }).map((_, i) => (
            <div key={i} className="h-10 border-b-2 border-dotted border-yellow-300" />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'permainan') {
    return (
      <div className="rounded-xl border border-purple-200 p-4 bg-purple-50">
        <div className="font-semibold text-purple-800">🎲 Tebak Surah</div>
        <p className="text-sm text-slate-600 mt-1">Sebutkan nama surah dari arti ringkas di bawah ini.</p>
        <p className="mt-2 p-3 bg-white rounded-lg italic text-slate-700">“{data.arti}”</p>
      </div>
    );
  }

  return null;
}
