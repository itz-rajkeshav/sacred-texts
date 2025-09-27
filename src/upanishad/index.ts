import { UpanishadText, UpanishadMantra, UpanishadModule } from '../type';

import aitareyaData from './Data/aitereya_upanishad.json';
import brihadaranyakaData from './Data/brihadaranyaka_upanishad.json';
import isavasyaData from './Data/isavasya_upanishad.json';
import karikaData from './Data/karika_upanishad.json';
import kathaData from './Data/katha_upanishad.json';
import kenaData from './Data/kena_upanishad.json';
import mandukyaData from './Data/mandukya_upanishad.json';
import mundakaData from './Data/mundaka_upanishad.json';
import prasnaData from './Data/prasna_upanishad.json';
import svetashvatraData from './Data/svetashvatra_upanishad.json';
import taittiriyaData from './Data/taittiriya_upanishad.json';

function UpanishadTextData(upanishadData: any): UpanishadText {
  return {
    title: upanishadData.title,
    mantras: upanishadData.mantras
  };
}

const upanishads: UpanishadText[] = [
  UpanishadTextData(aitareyaData),
  UpanishadTextData(brihadaranyakaData),
  UpanishadTextData(isavasyaData),
  UpanishadTextData(karikaData),
  UpanishadTextData(kathaData),
  UpanishadTextData(kenaData),
  UpanishadTextData(mandukyaData),
  UpanishadTextData(mundakaData),
  UpanishadTextData(prasnaData),
  UpanishadTextData(svetashvatraData),
  UpanishadTextData(taittiriyaData)
].sort((a, b) => a.title.localeCompare(b.title));

function all(): UpanishadText[] {
  return upanishads;
}

function upanishad(name: string): UpanishadText | undefined {
  const searchName = name.toLowerCase();
  return upanishads.find(u => 
    u.title.toLowerCase().includes(searchName) ||
    u.title.toLowerCase().replace(/\s+/g, '').includes(searchName.replace(/\s+/g, '')) ||
    u.title.toLowerCase().replace(' upanishad', '').includes(searchName.replace(' upanishad', ''))
  );
}

function mantra(upanishadName: string, mantraNumber: string): UpanishadMantra | undefined {
  const upanishadText = upanishad(upanishadName);
  if (!upanishadText) return undefined;
  
  return upanishadText.mantras.find(m => m.mantra_number === mantraNumber);
}

function search(query: string): UpanishadMantra[] {
  const searchTerm = query.toLowerCase();
  const results: UpanishadMantra[] = [];

  for (const upanishadText of upanishads) {
    for (const m of upanishadText.mantras) {
      if (
        m.sanskrit.toLowerCase().includes(searchTerm) ||
        m.transliteration?.toLowerCase().includes(searchTerm) ||
        m.english?.toLowerCase().includes(searchTerm) ||
        m.mantra_number.includes(searchTerm)
      ) {
        results.push(m);
      }
    }
  }

  return results;
}

const Upanishads: UpanishadModule = {
  all,
  upanishad,
  mantra,
  search
};

export default Upanishads;
export { all, upanishad, mantra, search };

// Export individual upanishads for direct access
export const Aitareya = UpanishadTextData(aitareyaData);
export const Brihadaranyaka = UpanishadTextData(brihadaranyakaData);
export const Isavasya = UpanishadTextData(isavasyaData);
export const Karika = UpanishadTextData(karikaData);
export const Katha = UpanishadTextData(kathaData);
export const Kena = UpanishadTextData(kenaData);
export const Mandukya = UpanishadTextData(mandukyaData);
export const Mundaka = UpanishadTextData(mundakaData);
export const Prasna = UpanishadTextData(prasnaData);
export const Svetashvatra = UpanishadTextData(svetashvatraData);
export const Taittiriya = UpanishadTextData(taittiriyaData);
