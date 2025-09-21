export interface Verse {
    verse_number: number;
    sanskrit?: string;
    hindi?: string;
    english: string;
    transliteration?: string;
    commentary?: string;
}
export interface Chapter {
    chapter_number: number;
    title: string;
    summary?: string;
    verses: Verse[];
}
export interface ScriptureModule {
    all(): Chapter[];
    chapter(num: number): Chapter | undefined;
    verse(chapterNum: number, verseNum: number): Verse | undefined;
    search(query: string): Verse[];
}
//# sourceMappingURL=type.d.ts.map