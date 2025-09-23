import { MahabharatModule, MahabharataParva, MahabharataSection } from '../type';
import adiParvaData from "./Data/adi-parva.json";
import sabhaParvaData from "./Data/sabha-parva.json";
import vanaParvaData from "./Data/vana-parva.json";
import virataParvaData from "./Data/virata-parva.json";
import udyogaParvaData from "./Data/udyoga-parva.json";
import bhishmaParvaData from "./Data/bhishma-parva.json";
import dronaParvaData from "./Data/drona-parva.json";
import karnaParvaData from "./Data/karna-parva.json";
import shalyaParvaData from "./Data/shalya-parva.json";
import sauptikaParvaData from "./Data/sauptika-parva.json";
import striParvaData from "./Data/stri-parva.json";
import shantiParvaData from "./Data/shanti-parva.json";
import anusasanaParvaData from "./Data/anusasana-parva.json";
import aswamedhaParvaData from "./Data/aswamedha-parva.json";
import asramavasikParvaData from "./Data/asramavasika-parva.json";
import mausalaParvaData from "./Data/mausala-parva.json";
import mahaprasthaParvaData from "./Data/Mahaprasthanika-parva.json";
import svargarohanikaParvaData from "./Data/Svargarohanika-parva.json";

const parvaDataArray = [
  adiParvaData,
  sabhaParvaData,
  vanaParvaData,
  virataParvaData,
  udyogaParvaData,
  bhishmaParvaData,
  dronaParvaData,
  karnaParvaData,
  shalyaParvaData,
  sauptikaParvaData,
  striParvaData,
  shantiParvaData,
  anusasanaParvaData,
  aswamedhaParvaData,
  asramavasikParvaData,
  mausalaParvaData,
  mahaprasthaParvaData,
  svargarohanikaParvaData
] as MahabharataParva[];

const mahabharata: MahabharatModule = {
  all(): MahabharataParva[] {
    return parvaDataArray;
  },

  parva(num: number): MahabharataParva | undefined {
    if (num < 1 || num > parvaDataArray.length) {
      return undefined;
    }
    return parvaDataArray[num - 1];
  },

  parvaByName(name: string): MahabharataParva | undefined {
    const normalizedName = name.toLowerCase().trim();
    return parvaDataArray.find(parva => 
      parva && parva.parva_name && 
      parva.parva_name.toLowerCase().includes(normalizedName)
    );
  },

  section(parvaNum: number, sectionNum: number): MahabharataSection | undefined {
    const parva = this.parva(parvaNum);
    if (!parva || !parva.sections || !Array.isArray(parva.sections)) {
      return undefined;
    }
    
    const section = parva.sections.find(s => s.section_number === sectionNum);
    return section;
  },

  sectionByName(parvaName: string, sectionNum: number): MahabharataSection | undefined {
    const parva = this.parvaByName(parvaName);
    if (!parva || !parva.sections || !Array.isArray(parva.sections)) {
      return undefined;
    }
    
    const section = parva.sections.find(s => s.section_number === sectionNum);
    return section;
  },

  search(query: string): MahabharataSection[] {
    const results: MahabharataSection[] = [];
    const lowerQuery = query.toLowerCase();
    
    for (const parva of parvaDataArray) {
      if (parva && parva.sections && Array.isArray(parva.sections)) {
        for (const section of parva.sections) {
          if (
            section &&
            section.title &&
            section.content &&
            (section.title.toLowerCase().includes(lowerQuery) ||
             section.content.toLowerCase().includes(lowerQuery))
          ) {
            results.push(section);
          }
        }
      }
    }
    
    return results;
  }
};

export default mahabharata;

// Export individual functions for named imports
export const all = () => mahabharata.all();
export const parva = (num: number) => mahabharata.parva(num);
export const parvaByName = (name: string) => mahabharata.parvaByName(name);
export const section = (parvaNum: number, sectionNum: number) => mahabharata.section(parvaNum, sectionNum);
export const sectionByName = (parvaName: string, sectionNum: number) => mahabharata.sectionByName(parvaName, sectionNum);
export const search = (query: string) => mahabharata.search(query);