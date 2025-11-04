// Fix: Removed the import of SurahData and the type annotation on SURAH_DATA
// to break a circular dependency with `types.ts`.
// Using `as const` provides a deep readonly type and infers string literal types
// for keys, which allows `SurahName` to be correctly derived.
export const SURAH_DATA = {
  'Al-Fatihah': {
    arab: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    translit: 'Bismillāhir-raḥmānir-raḥīm…',
    arti: 'Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.'
  },
  'An-Nas': {
    arab: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
    translit: "Qul a'ūḏu bi rabbinnās…",
    arti: 'Katakanlah: Aku berlindung kepada Tuhan manusia.'
  }
} as const;
