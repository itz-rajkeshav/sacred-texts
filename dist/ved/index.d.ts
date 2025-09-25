import { RigVedaBook, RigVedaHymn, RigVedaVerse, RigVedaModule, AtharvavedaModule, SamavedaModule } from '../type';
declare function rigVedaAll(): RigVedaBook[];
declare function rigVedaBook(num: number): RigVedaBook | undefined;
declare function rigVedaHymn(bookNum: number, hymnNum: number): RigVedaHymn | undefined;
declare function rigVedaVerse(bookNum: number, hymnNum: number, verseNum: number): RigVedaVerse | undefined;
declare function rigVedaSearch(query: string): RigVedaVerse[];
declare const RigVeda: RigVedaModule;
declare const Atharvaveda: AtharvavedaModule;
declare const Samaveda: SamavedaModule;
declare const _default: {
    RigVeda: RigVedaModule;
    Atharvaveda: AtharvavedaModule;
    Samaveda: SamavedaModule;
};
export default _default;
export { RigVeda, Atharvaveda, Samaveda, rigVedaAll as all, rigVedaBook as book, rigVedaHymn as hymn, rigVedaVerse as verse, rigVedaSearch as search };
//# sourceMappingURL=index.d.ts.map