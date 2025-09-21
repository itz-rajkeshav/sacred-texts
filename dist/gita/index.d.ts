import { Chapter, Verse, ScriptureModule } from '../type.js';
/**
 * Bhagavad Gita module providing access to all 18 chapters and 700 verses
 * with Sanskrit, Hindi, and English translations
 */
export declare const BhagavadGita: ScriptureModule;
export declare const getAllChapters: () => Chapter[];
export declare const getChapter: (num: number) => Chapter | undefined;
export declare const getVerse: (chapterNum: number, verseNum: number) => Verse | undefined;
export declare const searchVerses: (query: string) => Verse[];
export default BhagavadGita;
//# sourceMappingURL=index.d.ts.map