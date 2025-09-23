import { Chapter, Verse, ScriptureModule } from '../type.js';

import chapter1Data from './Data/chapter-1.json' with { type: 'json' };
import chapter2Data from './Data/chapter-2.json' with { type: 'json' };
import chapter3Data from './Data/chapter-3.json' with { type: 'json' };
import chapter4Data from './Data/chapter-4.json' with { type: 'json' };
import chapter5Data from './Data/chapter-5.json' with { type: 'json' };
import chapter6Data from './Data/chapter-6.json' with { type: 'json' };
import chapter7Data from './Data/chapter-7.json' with { type: 'json' };
import chapter8Data from './Data/chapter-8.json' with { type: 'json' };
import chapter9Data from './Data/chapter-9.json' with { type: 'json' };
import chapter10Data from './Data/chapter-10.json' with { type: 'json' };
import chapter11Data from './Data/chapter-11.json' with { type: 'json' };
import chapter12Data from './Data/chapter-12.json' with { type: 'json' };
import chapter13Data from './Data/chapter-13.json' with { type: 'json' };
import chapter14Data from './Data/chapter-14.json' with { type: 'json' };
import chapter15Data from './Data/chapter-15.json' with { type: 'json' };
import chapter16Data from './Data/chapter-16.json' with { type: 'json' };
import chapter17Data from './Data/chapter-17.json' with { type: 'json' };
import chapter18Data from './Data/chapter-18.json' with { type: 'json' };

function ChapterData(chapterData: any): Chapter {
  return {
    chapter_number: chapterData.chapter_number,
    title: chapterData.title || chapterData.chapter_name,
    summary: chapterData.summary,
    verses: chapterData.verses
  };
}

const chapters: Chapter[] = [
  ChapterData(chapter1Data),
  ChapterData(chapter2Data),
  ChapterData(chapter3Data),
  ChapterData(chapter4Data),
  ChapterData(chapter5Data),
  ChapterData(chapter6Data),
  ChapterData(chapter7Data),
  ChapterData(chapter8Data),
  ChapterData(chapter9Data),
  ChapterData(chapter10Data),
  ChapterData(chapter11Data),
  ChapterData(chapter12Data),
  ChapterData(chapter13Data),
  ChapterData(chapter14Data),
  ChapterData(chapter15Data),
  ChapterData(chapter16Data),
  ChapterData(chapter17Data),
  ChapterData(chapter18Data)
].sort((a, b) => a.chapter_number - b.chapter_number);


function all(): Chapter[] {
  return chapters;
}

function chapter(num: number): Chapter | undefined {
  return chapters.find(chapter => chapter.chapter_number === num);
}

function verse(chapterNum: number, verseNum: number): Verse | undefined {
  const ch = chapter(chapterNum);
  if (!ch) return undefined;
  
  return ch.verses.find(verse => verse.verse_number === verseNum);
}

function search(query: string): Verse[] {
  const searchTerm = query.toLowerCase();
  const results: Verse[] = [];

  for (const ch of chapters) {
    for (const v of ch.verses) {
      if (
        v.english.toLowerCase().includes(searchTerm) ||
        v.hindi?.toLowerCase().includes(searchTerm) ||
        v.sanskrit?.toLowerCase().includes(searchTerm) ||
        v.transliteration?.toLowerCase().includes(searchTerm) ||
        v.commentary?.toLowerCase().includes(searchTerm)
      ) {
        results.push(v);
      }
    }
  }

  return results;
}

const BhagavadGita: ScriptureModule = {
  all,
  chapter,
  verse,
  search
};

export default BhagavadGita;
export { all, chapter, verse, search };
