import { MahabharatModule, MahabharataParva, MahabharataSection } from '../type';
declare const mahabharata: MahabharatModule;
export default mahabharata;
export declare const all: () => MahabharataParva[];
export declare const parva: (num: number) => MahabharataParva | undefined;
export declare const parvaByName: (name: string) => MahabharataParva | undefined;
export declare const section: (parvaNum: number, sectionNum: number) => MahabharataSection | undefined;
export declare const sectionByName: (parvaName: string, sectionNum: number) => MahabharataSection | undefined;
export declare const search: (query: string) => MahabharataSection[];
//# sourceMappingURL=index.d.ts.map