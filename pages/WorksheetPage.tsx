
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { ChevronLeft, ChevronRight, Download, Info, Loader2 } from 'lucide-react';
import { useWorksheetStore } from '../store/worksheetStore';
import { SURAH_DATA } from '../constants';
import { SurahName, PageData } from '../types';
import ExportModal from '../components/worksheet/ExportModal';
import Block from '../components/worksheet/Block';

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

function useAutoPage(pageContentRef: React.RefObject<HTMLDivElement>) {
  const addPage = useWorksheetStore(s => s.addPage);
  const [notification, setNotification] = useState<string>('');

  useEffect(() => {
    if (!pageContentRef.current) return;

    const element = pageContentRef.current;
    const resizeObserver = new ResizeObserver(() => {
      const MAX_HEIGHT_HEURISTIC = 1050; // A bit less than A4 height in pixels for margin
      if (element.scrollHeight > MAX_HEIGHT_HEURISTIC) {
        setNotification('Halaman penuh. Halaman baru dibuat otomatis 🌙');
        addPage();
      } else {
        setNotification('');
      }
    });

    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, [pageContentRef, addPage]);

  return notification;
}

export default function WorksheetPage() {
  const [selectedSurah, setSelectedSurah] = useState<SurahName>('Al-Fatihah');
  const { pages, currentPageIndex, setPageIndex, addBlockToCurrentPage } = useWorksheetStore();
  const pageRef = useRef<HTMLDivElement>(null);
  const autoPageNotification = useAutoPage(pageRef);
  const [isExportModalOpen, setExportModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const currentPage = pages[currentPageIndex];
  const surahData = SURAH_DATA[selectedSurah];

  const handleExport = useCallback(async ({ mode, start, end, includeAnswerKey }: { mode: 'all' | 'current' | 'range'; start?: number; end?: number; includeAnswerKey?: boolean }) => {
    setExportModalOpen(false);
    setIsExporting(true);

    const pdf = new jsPDF({ unit: 'in', format: 'a4', compress: true });
    
    let pagesToExport: PageData[] = [];
    if (mode === 'all') {
      pagesToExport = pages;
    } else if (mode === 'current') {
      pagesToExport.push(pages[currentPageIndex]);
    } else if (mode === 'range' && start && end) {
      pagesToExport = pages.slice(Math.max(0, start - 1), Math.min(pages.length, end));
    }
    
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    document.body.appendChild(tempContainer);

    for (let i = 0; i < pagesToExport.length; i++) {
      const page = pagesToExport[i];
      const pageElement = document.createElement('div');
      pageElement.className = `worksheet-page bg-white p-8 w-[${A4_WIDTH_PX}px] h-[${A4_HEIGHT_PX}px] flex flex-col font-sans`;
      tempContainer.appendChild(pageElement);
      
      const pageIndex = pages.findIndex(p => p.id === page.id);
      
      pageElement.innerHTML = `
        <header class="border-b pb-3 mb-3">
          <div class="text-sm text-slate-500">Surah</div>
          <div class="text-xl font-bold">${selectedSurah}</div>
        </header>
        <div class="space-y-4 flex-grow">
          ${page.blocks.map(b => {
              if (b.type === 'hafalan') return `<div class="rounded-xl border p-4"><div class="text-slate-500 text-xs">Hafalan</div><div class="font-arabic text-2xl">${surahData.arab}</div><div class="italic text-sm">${surahData.translit}</div><div class="text-sm text-slate-600">${surahData.arti}</div></div>`;
              if (b.type === 'aktivitas') return `<div class="rounded-xl border p-4 bg-yellow-50"><div class="text-slate-700 font-semibold">✏️ Tulis ulang ayat & warnai!</div><div class="mt-3 space-y-2">${Array.from({ length: b.payload?.lines ?? 3 }).map(() => `<div class="h-10 border-b border-dotted"></div>`).join('')}</div></div>`;
              if (b.type === 'permainan') return `<div class="rounded-xl border p-4 bg-purple-50"><div class="font-semibold">🎲 Tebak Surah</div><div class="text-sm text-slate-600 mt-1">Sebutkan nama surah dari arti ringkas di bawah ini.</div><div class="mt-2 italic">“${surahData.arti}”</div></div>`;
              return '';
          }).join('')}
        </div>
        <footer class="mt-auto pt-6 text-xs text-slate-400">© Al Banna • Worksheet - Halaman ${pageIndex + 1}</footer>
      `;

      const canvas = await html2canvas(pageElement, { scale: 3, backgroundColor: '#FFFFFF' });
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      tempContainer.removeChild(pageElement);
    }
    
    document.body.removeChild(tempContainer);

    if (includeAnswerKey) {
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.text('📘 Kunci Jawaban Worksheet', 0.5, 1);
      pdf.setFontSize(12);
      pdf.text(`Untuk permainan "Tebak Surah", jawabannya adalah: ${selectedSurah}`, 0.5, 1.5);
    }

    pdf.save('worksheet-juzamma.pdf');
    setIsExporting(false);
  }, [pages, currentPageIndex, selectedSurah, surahData]);

  const addHafalanBlock = () => addBlockToCurrentPage({ type: 'hafalan' });
  const addAktivitasBlock = () => addBlockToCurrentPage({ type: 'aktivitas', payload: { lines: 3 } });
  const addPermainanBlock = () => addBlockToCurrentPage({ type: 'permainan' });

  return (
    <div className="min-h-screen bg-[#FFF8E7] font-sans">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <header className="flex flex-wrap gap-3 items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">🌙 Worksheet Juz Amma</h1>
          <div className="flex gap-2 items-center">
            <select
              value={selectedSurah}
              onChange={e => setSelectedSurah(e.target.value as SurahName)}
              className="border rounded-xl p-2 bg-white shadow-sm focus:ring-2 focus:ring-emerald-500"
            >
              {Object.keys(SURAH_DATA).map(k => <option key={k} value={k}>{k}</option>)}
            </select>
            <button
              onClick={() => setExportModalOpen(true)}
              disabled={isExporting}
              className="px-4 py-2 rounded-xl bg-gold-400 text-slate-900 font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExporting ? <Loader2 size={18} className="animate-spin"/> : <Download size={18}/>}
              {isExporting ? 'Mengekspor...' : 'Unduh PDF'}
            </button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          <button onClick={addHafalanBlock} className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors">+ Hafalan</button>
          <button onClick={addAktivitasBlock} className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors">+ Aktivitas</button>
          <button onClick={addPermainanBlock} className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors">+ Permainan</button>
        </div>

        {autoPageNotification && (
          <div className="mt-4 p-3 rounded-xl bg-yellow-100 border border-yellow-200 text-sm flex items-center gap-2 text-yellow-800">
            <Info size={16} className="text-yellow-600"/>
            {autoPageNotification}
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          <button
            disabled={currentPageIndex === 0}
            onClick={() => setPageIndex(currentPageIndex - 1)}
            className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft size={20}/>
          </button>
          <div className="text-sm font-medium text-slate-600">
            Halaman {currentPageIndex + 1} dari {pages.length}
          </div>
          <button
            disabled={currentPageIndex === pages.length - 1}
            onClick={() => setPageIndex(currentPageIndex + 1)}
            className="p-2 rounded-full bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Halaman berikutnya"
          >
            <ChevronRight size={20}/>
          </button>
        </div>

        <main className="mt-4 grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3">
            <div ref={pageRef} className="worksheet-page bg-white rounded-2xl shadow-lg p-8 min-h-[500px]">
              <header className="border-b pb-3 mb-3">
                <div className="text-sm text-slate-500">Surah</div>
                <div className="text-2xl font-bold">{selectedSurah}</div>
              </header>
              <div className="space-y-4">
                {currentPage.blocks.length === 0 && (
                  <div className="text-slate-500 text-center py-10">Belum ada konten. Tambahkan Hafalan, Aktivitas, atau Permainan.</div>
                )}
                {currentPage.blocks.map((block, idx) => (
                  <Block key={idx} type={block.type} data={surahData} payload={block.payload} />
                ))}
              </div>
              <footer className="mt-8 pt-4 border-t text-xs text-slate-400 text-center">
                © Al Banna • Worksheet - Halaman {currentPageIndex + 1}
              </footer>
            </div>
          </div>
          <aside className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6 self-start">
            <h3 className="font-bold text-lg mb-3">Pratinjau Surah</h3>
            <div className="border rounded-xl p-4 bg-emerald-50/50">
              <p className="font-arabic text-3xl text-right leading-relaxed text-emerald-900">{surahData.arab}</p>
              <p className="italic mt-4 text-emerald-800">{surahData.translit}</p>
              <p className="text-sm text-slate-600 mt-2">"{surahData.arti}"</p>
            </div>
          </aside>
        </main>
      </div>

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setExportModalOpen(false)}
        onConfirm={handleExport}
        totalPages={pages.length}
      />
    </div>
  );
}
