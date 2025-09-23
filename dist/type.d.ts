export interface Verse {
    verse_number: number;
    sanskrit?: string;
    hindi?: string;
    english: string;
    transliteration?: string;
    commentary?: string;
}
export interface RamcharitmanasVerse {
    verse_number: number;
    content: string;
}
export interface MahabharataSection {
    section_number: number;
    title: string;
    content: string;
}
export interface MahabharataParva {
    parva_name: string;
    total_sections: number;
    sections: MahabharataSection[];
}
export interface Chapter {
    chapter_number: number;
    title: string;
    summary?: string;
    verses: Verse[];
}
export interface RamcharitmanasChapter {
    chapter_number: number;
    title: string;
    verses: RamcharitmanasVerse[];
}
export interface ScriptureModule {
    all(): Chapter[];
    chapter(num: number): Chapter | undefined;
    verse(chapterNum: number, verseNum: number): Verse | undefined;
    search(query: string): Verse[];
}
export interface MahabharatModule {
    all(): MahabharataParva[];
    parva(num: number): MahabharataParva | undefined;
    parvaByName(name: string): MahabharataParva | undefined;
    section(parvaNum: number, sectionNum: number): MahabharataSection | undefined;
    sectionByName(parvaName: string, sectionNum: number): MahabharataSection | undefined;
    search(query: string): MahabharataSection[];
}
export interface RamcharitmanasModule {
    all(): RamcharitmanasChapter[];
    chapter(num: number): RamcharitmanasChapter | undefined;
    verse(chapterNum: number, verseNum: number): RamcharitmanasVerse | undefined;
    search(query: string): RamcharitmanasVerse[];
}
//# sourceMappingURL=type.d.ts.map