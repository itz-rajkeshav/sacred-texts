export interface Verse {
    verse_number: number;
    sanskrit?: string;
    hindi?: string;
    english: string;
    transliteration?: string;
    commentary?: string;
  }
  export interface RamcharitmanasVerse{
    verse_number:number;
    content:string;
  }
  export interface MahabharataSection{
    section_number:number;
    title:string;
    content:string;
  }
  export interface MahabharataParva{
    parva_name:string;
    total_sections:number;
    sections:MahabharataSection[];
  }
  
  export interface Chapter {
    chapter_number: number;
    title: string;
    summary?: string;
    verses: Verse[];
  }
  
  export interface RamcharitmanasChapter{
    chapter_number:number;
    title: string;
    verses:RamcharitmanasVerse[];
  }
  
  export interface ScriptureModule {
    all(): Chapter[];
    chapter(num: number): Chapter | undefined;
    verse(chapterNum: number, verseNum: number): Verse | undefined;
    search(query: string): Verse[];
  }
  export interface MahabharatModule{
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

  // RigVeda interfaces
  export interface RigVedaVerse {
    verse_number: number;
    sanskrit: string;
  }

  export interface RigVedaHymn {
    hymn_number: number;
    verses: RigVedaVerse[];
  }

  export interface RigVedaBook {
    book_number: number;
    title: string;
    summary: string;
    hymns: RigVedaHymn[];
  }

  export interface RigVedaModule {
    all(): RigVedaBook[];
    book(num: number): RigVedaBook | undefined;
    hymn(bookNum: number, hymnNum: number): RigVedaHymn | undefined;
    verse(bookNum: number, hymnNum: number, verseNum: number): RigVedaVerse | undefined;
    search(query: string): RigVedaVerse[];
  }

  // Atharvaveda interfaces (uses same structure as RigVeda)
  export interface AtharvavedaVerse {
    verse_number: number;
    sanskrit: string;
  }

  export interface AtharvavedaHymn {
    hymn_number: number;
    verses: AtharvavedaVerse[];
  }

  export interface AtharvavedaBook {
    book_number: number;
    title: string;
    summary: string;
    hymns: AtharvavedaHymn[];
  }

  export interface AtharvavedaModule {
    all(): AtharvavedaBook[];
    book(num: number): AtharvavedaBook | undefined;
    hymn(bookNum: number, hymnNum: number): AtharvavedaHymn | undefined;
    verse(bookNum: number, hymnNum: number, verseNum: number): AtharvavedaVerse | undefined;
    search(query: string): AtharvavedaVerse[];
  }

  // Samaveda interfaces (uses same structure as RigVeda)
  export interface SamavedaVerse {
    verse_number: number;
    sanskrit: string;
  }

  export interface SamavedaHymn {
    hymn_number: number;
    verses: SamavedaVerse[];
  }

  export interface SamavedaBook {
    book_number: number;
    title: string;
    summary: string;
    hymns: SamavedaHymn[];
  }

  export interface SamavedaModule {
    all(): SamavedaBook[];
    book(num: number): SamavedaBook | undefined;
    hymn(bookNum: number, hymnNum: number): SamavedaHymn | undefined;
    verse(bookNum: number, hymnNum: number, verseNum: number): SamavedaVerse | undefined;
    search(query: string): SamavedaVerse[];
  }

  // Upanishad interfaces
  export interface UpanishadMantra {
    mantra_number: string;
    sanskrit: string;
    transliteration?: string;
    english?: string;
  }

  export interface UpanishadText {
    title: string;
    mantras: UpanishadMantra[];
  }

  export interface UpanishadModule {
    all(): UpanishadText[];
    upanishad(name: string): UpanishadText | undefined;
    mantra(upanishadName: string, mantraNumber: string): UpanishadMantra | undefined;
    search(query: string): UpanishadMantra[];
  }
