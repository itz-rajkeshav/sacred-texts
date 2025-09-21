import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Load all chapter data
const loadChapterData = () => {
    const chapters = [];
    for (let i = 1; i <= 18; i++) {
        try {
            const filePath = join(__dirname, 'Data', `chapter-${i}.json`);
            const fileContent = readFileSync(filePath, 'utf-8');
            const chapterData = JSON.parse(fileContent);
            chapters.push(chapterData);
        }
        catch (error) {
            console.error(`Error loading chapter ${i}:`, error);
        }
    }
    return chapters.sort((a, b) => a.chapter_number - b.chapter_number);
};
const chapters = loadChapterData();
/**
 * Bhagavad Gita module providing access to all 18 chapters and 700 verses
 * with Sanskrit, Hindi, and English translations
 */
export const BhagavadGita = {
    /**
     * Get all chapters of the Bhagavad Gita
     * @returns Array of all 18 chapters
     */
    all() {
        return chapters;
    },
    /**
     * Get a specific chapter by number
     * @param num Chapter number (1-18)
     * @returns Chapter object or undefined if not found
     */
    chapter(num) {
        return chapters.find(chapter => chapter.chapter_number === num);
    },
    /**
     * Get a specific verse by chapter and verse number
     * @param chapterNum Chapter number (1-18)
     * @param verseNum Verse number
     * @returns Verse object or undefined if not found
     */
    verse(chapterNum, verseNum) {
        const chapter = this.chapter(chapterNum);
        if (!chapter)
            return undefined;
        return chapter.verses.find(verse => verse.verse_number === verseNum);
    },
    /**
     * Search for verses containing the query string
     * @param query Search term to look for in verse text
     * @returns Array of matching verses
     */
    search(query) {
        const searchTerm = query.toLowerCase();
        const results = [];
        for (const chapter of chapters) {
            for (const verse of chapter.verses) {
                if (verse.english.toLowerCase().includes(searchTerm) ||
                    verse.hindi?.toLowerCase().includes(searchTerm) ||
                    verse.sanskrit?.toLowerCase().includes(searchTerm) ||
                    verse.transliteration?.toLowerCase().includes(searchTerm) ||
                    verse.commentary?.toLowerCase().includes(searchTerm)) {
                    results.push(verse);
                }
            }
        }
        return results;
    }
};
// Export individual functions for convenience
export const getAllChapters = () => BhagavadGita.all();
export const getChapter = (num) => BhagavadGita.chapter(num);
export const getVerse = (chapterNum, verseNum) => BhagavadGita.verse(chapterNum, verseNum);
export const searchVerses = (query) => BhagavadGita.search(query);
export default BhagavadGita;
//# sourceMappingURL=index.js.map