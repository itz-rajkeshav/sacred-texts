import { Chapter, Verse, ScriptureModule } from '../type.js';
declare function all(): Chapter[];
declare function chapter(num: number): Chapter | undefined;
declare function verse(chapterNum: number, verseNum: number): Verse | undefined;
declare function search(query: string): Verse[];
declare const BhagavadGita: ScriptureModule;
export default BhagavadGita;
export { all, chapter, verse, search };
//# sourceMappingURL=index.d.ts.map