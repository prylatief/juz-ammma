
import React, { useState } from 'react';
import { FileText } from 'lucide-react';

type ExportOptions = {
  mode: 'all' | 'current' | 'range';
  start?: number;
  end?: number;
  includeAnswerKey?: boolean;
};

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (options: ExportOptions) => void;
  totalPages: number;
}

export default function ExportModal({ isOpen, onClose, onConfirm, totalPages }: ExportModalProps) {
  const [mode, setMode] = useState<'all' | 'current' | 'range'>('all');
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(totalPages);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(false);

  if (!isOpen) return null;
  
  const handleConfirm = () => {
      onConfirm({ mode, start: startPage, end: endPage, includeAnswerKey });
  };

  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <FileText className="text-emerald-600"/>
          <h3 className="text-xl font-bold text-slate-800">Ekspor Worksheet (PDF)</h3>
        </div>
        
        <div className="mt-4 space-y-3">
          <label className="flex items-center gap-3 p-3 rounded-lg border has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-300 transition-colors">
            <input type="radio" name="mode" value="all" checked={mode === 'all'} onChange={() => setMode('all')} className="accent-emerald-600"/>
            <span>Semua Halaman ({totalPages})</span>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-lg border has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-300 transition-colors">
            <input type="radio" name="mode" value="current" checked={mode === 'current'} onChange={() => setMode('current')} className="accent-emerald-600"/>
            <span>Halaman Saat Ini</span>
          </label>
          <label className="flex flex-col gap-2 p-3 rounded-lg border has-[:checked]:bg-emerald-50 has-[:checked]:border-emerald-300 transition-colors">
            <div className="flex items-center gap-3">
              <input type="radio" name="mode" value="range" checked={mode === 'range'} onChange={() => setMode('range')} className="accent-emerald-600"/>
              <span>Rentang Kustom</span>
            </div>
            {mode === 'range' && (
              <div className="flex items-center gap-3 pl-6">
                <input type="number" min="1" max={totalPages} className="border rounded p-1 w-20" value={startPage} onChange={e => setStartPage(Math.max(1, +e.target.value))} />
                <span>-</span>
                <input type="number" min="1" max={totalPages} className="border rounded p-1 w-20" value={endPage} onChange={e => setEndPage(Math.min(totalPages, +e.target.value))} />
              </div>
            )}
          </label>
        </div>
        
        <label className="flex items-center gap-3 mt-4 p-3">
          <input type="checkbox" checked={includeAnswerKey} onChange={() => setIncludeAnswerKey(prev => !prev)} className="accent-emerald-600"/>
          <span>Sertakan Kunci Jawaban</span>
        </label>
        
        <div className="flex justify-end gap-3 mt-6">
          <button className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 font-semibold hover:bg-slate-300 transition-colors" onClick={onClose}>Batal</button>
          <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors" onClick={handleConfirm}>Konfirmasi & Unduh</button>
        </div>
      </div>
    </div>
  );
}
