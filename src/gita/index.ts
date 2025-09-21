import { Chapter, Verse, ScriptureModule } from '../type.js';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const loadChapterData = (): Chapter[] => {
  const chapters: Chapter[] = [];
  
  for (let i = 1; i <= 18; i++) {
    try {
      const filePath = join(__dirname, 'Data', `chapter-${i}.json`);
      const fileContent = readFileSync(filePath, 'utf-8');
      const chapterData = JSON.parse(fileContent) as Chapter;
      chapters.push(chapterData);
    } catch (error) {
      console.error(`Error loading chapter ${i}:`, error);
    }
  }
  
  return chapters.sort((a, b) => a.chapter_number - b.chapter_number);
};

const chapters: Chapter[] = loadChapterData();


export const BhagavadGita: ScriptureModule = {
  
  all(): Chapter[] {
    return chapters;
  },

  chapter(num: number): Chapter | undefined {
    return chapters.find(chapter => chapter.chapter_number === num);
  },

  verse(chapterNum: number, verseNum: number): Verse | undefined {
    const chapter = this.chapter(chapterNum);
    if (!chapter) return undefined;
    
    return chapter.verses.find(verse => verse.verse_number === verseNum);
  },

  search(query: string): Verse[] {
    const searchTerm = query.toLowerCase();
    const results: Verse[] = [];

    for (const chapter of chapters) {
      for (const verse of chapter.verses) {
        if (
          verse.english.toLowerCase().includes(searchTerm) ||
          verse.hindi?.toLowerCase().includes(searchTerm) ||
          verse.sanskrit?.toLowerCase().includes(searchTerm) ||
          verse.transliteration?.toLowerCase().includes(searchTerm) ||
          verse.commentary?.toLowerCase().includes(searchTerm)
        ) {
          results.push(verse);
        }
      }
    }

    return results;
  }
};

export const getAllChapters = (): Chapter[] => BhagavadGita.all();
export const getChapter = (num: number): Chapter | undefined => BhagavadGita.chapter(num);
export const getVerse = (chapterNum: number, verseNum: number): Verse | undefined => BhagavadGita.verse(chapterNum, verseNum);
export const searchVerses = (query: string): Verse[] => BhagavadGita.search(query);

export default BhagavadGita;
