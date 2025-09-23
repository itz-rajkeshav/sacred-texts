"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.all = all;
exports.chapter = chapter;
exports.verse = verse;
exports.search = search;
const chapter_1_json_1 = __importDefault(require("./Data/chapter-1.json"));
const chapter_2_json_1 = __importDefault(require("./Data/chapter-2.json"));
const chapter_3_json_1 = __importDefault(require("./Data/chapter-3.json"));
const chapter_4_json_1 = __importDefault(require("./Data/chapter-4.json"));
const chapter_5_json_1 = __importDefault(require("./Data/chapter-5.json"));
const chapter_6_json_1 = __importDefault(require("./Data/chapter-6.json"));
const chapter_7_json_1 = __importDefault(require("./Data/chapter-7.json"));
const chapter_8_json_1 = __importDefault(require("./Data/chapter-8.json"));
const chapter_9_json_1 = __importDefault(require("./Data/chapter-9.json"));
const chapter_10_json_1 = __importDefault(require("./Data/chapter-10.json"));
const chapter_11_json_1 = __importDefault(require("./Data/chapter-11.json"));
const chapter_12_json_1 = __importDefault(require("./Data/chapter-12.json"));
const chapter_13_json_1 = __importDefault(require("./Data/chapter-13.json"));
const chapter_14_json_1 = __importDefault(require("./Data/chapter-14.json"));
const chapter_15_json_1 = __importDefault(require("./Data/chapter-15.json"));
const chapter_16_json_1 = __importDefault(require("./Data/chapter-16.json"));
const chapter_17_json_1 = __importDefault(require("./Data/chapter-17.json"));
const chapter_18_json_1 = __importDefault(require("./Data/chapter-18.json"));
function ChapterData(chapterData) {
    return {
        chapter_number: chapterData.chapter_number,
        title: chapterData.title || chapterData.chapter_name,
        summary: chapterData.summary,
        verses: chapterData.verses
    };
}
const chapters = [
    ChapterData(chapter_1_json_1.default),
    ChapterData(chapter_2_json_1.default),
    ChapterData(chapter_3_json_1.default),
    ChapterData(chapter_4_json_1.default),
    ChapterData(chapter_5_json_1.default),
    ChapterData(chapter_6_json_1.default),
    ChapterData(chapter_7_json_1.default),
    ChapterData(chapter_8_json_1.default),
    ChapterData(chapter_9_json_1.default),
    ChapterData(chapter_10_json_1.default),
    ChapterData(chapter_11_json_1.default),
    ChapterData(chapter_12_json_1.default),
    ChapterData(chapter_13_json_1.default),
    ChapterData(chapter_14_json_1.default),
    ChapterData(chapter_15_json_1.default),
    ChapterData(chapter_16_json_1.default),
    ChapterData(chapter_17_json_1.default),
    ChapterData(chapter_18_json_1.default)
].sort((a, b) => a.chapter_number - b.chapter_number);
function all() {
    return chapters;
}
function chapter(num) {
    return chapters.find(chapter => chapter.chapter_number === num);
}
function verse(chapterNum, verseNum) {
    const ch = chapter(chapterNum);
    if (!ch)
        return undefined;
    return ch.verses.find(verse => verse.verse_number === verseNum);
}
function search(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    for (const ch of chapters) {
        for (const v of ch.verses) {
            if (v.english.toLowerCase().includes(searchTerm) ||
                v.hindi?.toLowerCase().includes(searchTerm) ||
                v.sanskrit?.toLowerCase().includes(searchTerm) ||
                v.transliteration?.toLowerCase().includes(searchTerm) ||
                v.commentary?.toLowerCase().includes(searchTerm)) {
                results.push(v);
            }
        }
    }
    return results;
}
const BhagavadGita = {
    all,
    chapter,
    verse,
    search
};
exports.default = BhagavadGita;
//# sourceMappingURL=index.js.map