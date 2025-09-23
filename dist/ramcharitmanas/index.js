"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.all = all;
exports.chapter = chapter;
exports.verse = verse;
exports.search = search;
const balkand_json_1 = __importDefault(require("./Data/balkand.json"));
const ayodhyakanda_json_1 = __importDefault(require("./Data/ayodhyakanda.json"));
const aranyakanda_json_1 = __importDefault(require("./Data/aranyakanda.json"));
const kishkindhakanda_json_1 = __importDefault(require("./Data/kishkindhakanda.json"));
const sundarkanda_json_1 = __importDefault(require("./Data/sundarkanda.json"));
const lankakanda_json_1 = __importDefault(require("./Data/lankakanda.json"));
const uttarakanda_json_1 = __importDefault(require("./Data/uttarakanda.json"));
const chapterTitles = {
    1: 'Balkand',
    2: 'Ayodhyakanda',
    3: 'Aranyakanda',
    4: 'Kishkindhakanda',
    5: 'Sundarkanda',
    6: 'Lankakanda',
    7: 'Uttarakanda'
};
function createChapter(chapterNum, rawData, title) {
    const verses = rawData.map((item) => ({
        verse_number: item.verse_number,
        content: item.content
    }));
    return {
        chapter_number: chapterNum,
        title,
        verses
    };
}
const ramcharitmanasData = [
    createChapter(1, balkand_json_1.default, chapterTitles[1]),
    createChapter(2, ayodhyakanda_json_1.default, chapterTitles[2]),
    createChapter(3, aranyakanda_json_1.default, chapterTitles[3]),
    createChapter(4, kishkindhakanda_json_1.default, chapterTitles[4]),
    createChapter(5, sundarkanda_json_1.default, chapterTitles[5]),
    createChapter(6, lankakanda_json_1.default, chapterTitles[6]),
    createChapter(7, uttarakanda_json_1.default, chapterTitles[7])
];
function all() {
    return ramcharitmanasData;
}
function chapter(num) {
    return ramcharitmanasData.find(ch => ch.chapter_number === num);
}
function verse(chapterNum, verseNum) {
    const ch = chapter(chapterNum);
    if (!ch)
        return undefined;
    return ch.verses.find(v => v.verse_number === verseNum);
}
function search(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();
    for (const ch of ramcharitmanasData) {
        for (const v of ch.verses) {
            if (v.content.toLowerCase().includes(lowerQuery)) {
                results.push(v);
            }
        }
    }
    return results;
}
const ramcharitmanas = {
    all,
    chapter,
    verse,
    search
};
exports.default = ramcharitmanas;
//# sourceMappingURL=index.js.map