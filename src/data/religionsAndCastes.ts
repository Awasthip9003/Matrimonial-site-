import type { Language, Religion } from '../types/matrimony.ts';

export interface LocalizedOption<T extends string = string> {
  en: T;
  mr: string;
}

export const RELIGION_OPTIONS: ReadonlyArray<LocalizedOption<Religion>> = [
  { en: 'Hindu', mr: 'हिंदू' },
  { en: 'Muslim', mr: 'मुस्लिम' },
  { en: 'Buddhist', mr: 'बौद्ध' },
  { en: 'Jain', mr: 'जैन' },
  { en: 'Christian', mr: 'ख्रिश्चन' },
  { en: 'Sikh', mr: 'शीख' },
  { en: 'Parsi', mr: 'पारशी' },
  { en: 'Jewish', mr: 'ज्यू' },
  { en: 'Other', mr: 'इतर' },
];

export const CASTES_BY_RELIGION: Readonly<Record<Religion, ReadonlyArray<LocalizedOption>>> = {
  Hindu: [
    { en: 'Maratha', mr: 'मराठा' },
    { en: 'Rajput', mr: 'राजपूत' },
    { en: 'Brahmin', mr: 'ब्राह्मण' },
    { en: 'Kunbi', mr: 'कुणबी' },
    { en: 'Mali', mr: 'माळी' },
    { en: 'CKP', mr: 'सीकेपी' },
    { en: 'Lingayat', mr: 'लिंगायत' },
    { en: 'Dhangar', mr: 'धनगर' },
    { en: 'Vanjari', mr: 'वंजारी' },
    { en: 'Teli', mr: 'तेली' },
    { en: 'Sonar', mr: 'सोनार' },
    { en: 'Shimpi', mr: 'शिंपी' },
    { en: 'Sutar', mr: 'सुतार' },
    { en: 'Lohar', mr: 'लोहार' },
    { en: 'Kumbhar', mr: 'कुंभार' },
    { en: 'Nhavi', mr: 'न्हावी' },
    { en: 'Parit', mr: 'परीट' },
    { en: 'Agri', mr: 'आगरी' },
    { en: 'Koli', mr: 'कोळी' },
    { en: 'Bhandari', mr: 'भंडारी' },
    { en: 'Chambhar', mr: 'चांभार' },
    { en: 'Mahar', mr: 'महार' },
    { en: 'Matang', mr: 'मातंग' },
    { en: 'Banjara', mr: 'बंजारा' },
    { en: 'Gond', mr: 'गोंड' },
    { en: 'Marwari', mr: 'मारवाडी' },
    { en: 'Vaishya Vani', mr: 'वैश्य वाणी' },
    { en: 'Kayastha', mr: 'कायस्थ' },
    { en: 'Kshatriya', mr: 'क्षत्रिय' },
    { en: 'Yadav', mr: 'यादव' },
    { en: 'Patel', mr: 'पटेल' },
    { en: 'Sindhi', mr: 'सिंधी' },
    { en: 'Gurav', mr: 'गुरव' },
    { en: 'Koshti', mr: 'कोष्टी' },
    { en: 'Leva Patil', mr: 'लेवा पाटील' },
    { en: 'Sali', mr: 'साळी' },
    { en: 'Panchal', mr: 'पांचाळ' },
    { en: 'Gavli', mr: 'गवळी' },
    { en: 'Ramoshi', mr: 'रामोशी' },
    { en: 'Vadar', mr: 'वडार' },
    { en: 'Inter-caste', mr: 'आंतरजातीय' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Muslim: [
    { en: 'Sunni', mr: 'सुन्नी' },
    { en: 'Shia', mr: 'शिया' },
    { en: 'Shaikh', mr: 'शेख' },
    { en: 'Syed', mr: 'सय्यद' },
    { en: 'Pathan', mr: 'पठाण' },
    { en: 'Ansari', mr: 'अन्सारी' },
    { en: 'Qureshi', mr: 'कुरेशी' },
    { en: 'Momin', mr: 'मोमीन' },
    { en: 'Khan', mr: 'खान' },
    { en: 'Bohra', mr: 'बोहरा' },
    { en: 'Khoja', mr: 'खोजा' },
    { en: 'Memon', mr: 'मेमण' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Buddhist: [
    { en: 'Navayana', mr: 'नवयान' },
    { en: 'Mahayana', mr: 'महायान' },
    { en: 'Theravada', mr: 'थेरवाद' },
    { en: 'Buddhist', mr: 'बौद्ध' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Jain: [
    { en: 'Digambar', mr: 'दिगंबर' },
    { en: 'Shwetambar', mr: 'श्वेतांबर' },
    { en: 'Oswal', mr: 'ओसवाल' },
    { en: 'Khandelwal', mr: 'खंडेलवाल' },
    { en: 'Saitwal', mr: 'सैतवाल' },
    { en: 'Chaturtha', mr: 'चतुर्थ' },
    { en: 'Panchama', mr: 'पंचम' },
    { en: 'Jain', mr: 'जैन' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Christian: [
    { en: 'Roman Catholic', mr: 'रोमन कॅथोलिक' },
    { en: 'Protestant', mr: 'प्रोटेस्टंट' },
    { en: 'East Indian', mr: 'ईस्ट इंडियन' },
    { en: 'Marthoma', mr: 'मार्तोमा' },
    { en: 'Syrian Christian', mr: 'सीरियन ख्रिश्चन' },
    { en: 'Pentecostal', mr: 'पेंटेकॉस्टल' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Sikh: [
    { en: 'Khatri', mr: 'खत्री' },
    { en: 'Arora', mr: 'अरोरा' },
    { en: 'Jat', mr: 'जाट' },
    { en: 'Ramgarhia', mr: 'रामगढिया' },
    { en: 'Saini', mr: 'सैनी' },
    { en: 'Ahluwalia', mr: 'अहलुवालिया' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
  ],
  Parsi: [
    { en: 'Irani', mr: 'इराणी' },
    { en: 'Zoroastrian', mr: 'झोरोअस्ट्रियन' },
  ],
  Jewish: [
    { en: 'Bene Israel', mr: 'बेने इस्रायल' },
    { en: 'Jewish', mr: 'ज्यू' },
  ],
  Other: [
    { en: 'Inter-caste', mr: 'आंतरजातीय' },
    { en: 'No Caste Bar', mr: 'जातीचे बंधन नाही' },
    { en: 'Other', mr: 'इतर' },
  ],
};

const RELIGION_MR_MAP: Record<string, string> = Object.fromEntries(
  RELIGION_OPTIONS.map((item) => [item.en, item.mr])
);

const ALL_UNIQUE_CASTE_OPTIONS: LocalizedOption[] = [];
const SEEN_CASTES = new Set<string>();
for (const religion of RELIGION_OPTIONS) {
  for (const caste of CASTES_BY_RELIGION[religion.en]) {
    if (!SEEN_CASTES.has(caste.en)) {
      SEEN_CASTES.add(caste.en);
      ALL_UNIQUE_CASTE_OPTIONS.push(caste);
    }
  }
}

const CASTE_MR_MAP: Record<string, string> = Object.fromEntries(
  ALL_UNIQUE_CASTE_OPTIONS.map((item) => [item.en, item.mr])
);

export const ALL_CASTE_NAMES: ReadonlyArray<string> = ALL_UNIQUE_CASTE_OPTIONS.map(
  (c) => c.en
);

export function getCastesForReligion(religion?: Religion | ''): string[] {
  if (!religion) {
    return [...ALL_CASTE_NAMES];
  }
  const list = CASTES_BY_RELIGION[religion];
  return list ? list.map((c) => c.en) : [...ALL_CASTE_NAMES];
}

export function getCastesForReligions(religions: ReadonlyArray<Religion>): string[] {
  if (!religions || religions.length === 0) {
    return [...ALL_CASTE_NAMES];
  }
  const seen = new Set<string>();
  const out: string[] = [];
  for (const r of religions) {
    for (const item of CASTES_BY_RELIGION[r] ?? []) {
      if (!seen.has(item.en)) {
        seen.add(item.en);
        out.push(item.en);
      }
    }
  }
  return out;
}

export function translateReligionOption(value: string, lang: Language): string {
  if (lang === 'en') return value;
  return RELIGION_MR_MAP[value] ?? value;
}

export function translateCasteOption(value: string, lang: Language): string {
  if (lang === 'en') return value;
  return CASTE_MR_MAP[value] ?? value;
}
