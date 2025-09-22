import { RamcharitmanasModule, RamcharitmanasChapter, RamcharitmanasVerse } from '../type.js';
declare function all(): RamcharitmanasChapter[];
declare function chapter(num: number): RamcharitmanasChapter | undefined;
declare function verse(chapterNum: number, verseNum: number): RamcharitmanasVerse | undefined;
declare function search(query: string): RamcharitmanasVerse[];
declare const ramcharitmanas: RamcharitmanasModule;
export default ramcharitmanas;
export { all, chapter, verse, search };
//# sourceMappingURL=index.d.ts.map