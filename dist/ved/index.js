"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Samaveda = exports.Atharvaveda = exports.RigVeda = void 0;
exports.all = rigVedaAll;
exports.book = rigVedaBook;
exports.hymn = rigVedaHymn;
exports.verse = rigVedaVerse;
exports.search = rigVedaSearch;
// RigVeda imports
const RV_1_json_1 = __importDefault(require("./RigVeda/Data/RV_1.json"));
const RV_2_json_1 = __importDefault(require("./RigVeda/Data/RV_2.json"));
const RV_3_json_1 = __importDefault(require("./RigVeda/Data/RV_3.json"));
const RV_4_json_1 = __importDefault(require("./RigVeda/Data/RV_4.json"));
const RV_5_json_1 = __importDefault(require("./RigVeda/Data/RV_5.json"));
const RV_6_json_1 = __importDefault(require("./RigVeda/Data/RV_6.json"));
const RV_7_json_1 = __importDefault(require("./RigVeda/Data/RV_7.json"));
const RV_8_json_1 = __importDefault(require("./RigVeda/Data/RV_8.json"));
const RV_9_json_1 = __importDefault(require("./RigVeda/Data/RV_9.json"));
const RV_10_json_1 = __importDefault(require("./RigVeda/Data/RV_10.json"));
// Atharvaveda imports
const AV_1_json_1 = __importDefault(require("./Atharvaveda/Data/AV_1.json"));
const AV_2_json_1 = __importDefault(require("./Atharvaveda/Data/AV_2.json"));
const AV_3_json_1 = __importDefault(require("./Atharvaveda/Data/AV_3.json"));
const AV_4_json_1 = __importDefault(require("./Atharvaveda/Data/AV_4.json"));
const AV_5_json_1 = __importDefault(require("./Atharvaveda/Data/AV_5.json"));
const AV_6_json_1 = __importDefault(require("./Atharvaveda/Data/AV_6.json"));
const AV_7_json_1 = __importDefault(require("./Atharvaveda/Data/AV_7.json"));
const AV_8_json_1 = __importDefault(require("./Atharvaveda/Data/AV_8.json"));
const AV_9_json_1 = __importDefault(require("./Atharvaveda/Data/AV_9.json"));
const AV_10_json_1 = __importDefault(require("./Atharvaveda/Data/AV_10.json"));
const AV_11_json_1 = __importDefault(require("./Atharvaveda/Data/AV_11.json"));
const AV_12_json_1 = __importDefault(require("./Atharvaveda/Data/AV_12.json"));
const AV_13_json_1 = __importDefault(require("./Atharvaveda/Data/AV_13.json"));
const AV_14_json_1 = __importDefault(require("./Atharvaveda/Data/AV_14.json"));
const AV_15_json_1 = __importDefault(require("./Atharvaveda/Data/AV_15.json"));
const AV_16_json_1 = __importDefault(require("./Atharvaveda/Data/AV_16.json"));
const AV_17_json_1 = __importDefault(require("./Atharvaveda/Data/AV_17.json"));
const AV_18_json_1 = __importDefault(require("./Atharvaveda/Data/AV_18.json"));
const AV_19_json_1 = __importDefault(require("./Atharvaveda/Data/AV_19.json"));
const AV_20_json_1 = __importDefault(require("./Atharvaveda/Data/AV_20.json"));
// Samaveda imports
const SV_1_json_1 = __importDefault(require("./Samaveda/Data/SV_1.json"));
// RigVeda implementation
function RigVedaBookData(bookData) {
    return {
        book_number: bookData.book_number,
        title: bookData.title,
        summary: bookData.summary,
        hymns: bookData.hymns
    };
}
const rigVedaBooks = [
    RigVedaBookData(RV_1_json_1.default),
    RigVedaBookData(RV_2_json_1.default),
    RigVedaBookData(RV_3_json_1.default),
    RigVedaBookData(RV_4_json_1.default),
    RigVedaBookData(RV_5_json_1.default),
    RigVedaBookData(RV_6_json_1.default),
    RigVedaBookData(RV_7_json_1.default),
    RigVedaBookData(RV_8_json_1.default),
    RigVedaBookData(RV_9_json_1.default),
    RigVedaBookData(RV_10_json_1.default)
].sort((a, b) => a.book_number - b.book_number);
function rigVedaAll() {
    return rigVedaBooks;
}
function rigVedaBook(num) {
    return rigVedaBooks.find(book => book.book_number === num);
}
function rigVedaHymn(bookNum, hymnNum) {
    const bk = rigVedaBook(bookNum);
    if (!bk)
        return undefined;
    return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}
function rigVedaVerse(bookNum, hymnNum, verseNum) {
    const hy = rigVedaHymn(bookNum, hymnNum);
    if (!hy)
        return undefined;
    return hy.verses.find(verse => verse.verse_number === verseNum);
}
function rigVedaSearch(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    for (const bk of rigVedaBooks) {
        for (const hy of bk.hymns) {
            for (const v of hy.verses) {
                if (v.sanskrit.toLowerCase().includes(searchTerm)) {
                    results.push(v);
                }
            }
        }
    }
    return results;
}
// Atharvaveda implementation
function AtharvavedaBookData(bookData) {
    return {
        book_number: bookData.book_number,
        title: bookData.title,
        summary: bookData.summary,
        hymns: bookData.hymns
    };
}
const atharvavedaBooks = [
    AtharvavedaBookData(AV_1_json_1.default),
    AtharvavedaBookData(AV_2_json_1.default),
    AtharvavedaBookData(AV_3_json_1.default),
    AtharvavedaBookData(AV_4_json_1.default),
    AtharvavedaBookData(AV_5_json_1.default),
    AtharvavedaBookData(AV_6_json_1.default),
    AtharvavedaBookData(AV_7_json_1.default),
    AtharvavedaBookData(AV_8_json_1.default),
    AtharvavedaBookData(AV_9_json_1.default),
    AtharvavedaBookData(AV_10_json_1.default),
    AtharvavedaBookData(AV_11_json_1.default),
    AtharvavedaBookData(AV_12_json_1.default),
    AtharvavedaBookData(AV_13_json_1.default),
    AtharvavedaBookData(AV_14_json_1.default),
    AtharvavedaBookData(AV_15_json_1.default),
    AtharvavedaBookData(AV_16_json_1.default),
    AtharvavedaBookData(AV_17_json_1.default),
    AtharvavedaBookData(AV_18_json_1.default),
    AtharvavedaBookData(AV_19_json_1.default),
    AtharvavedaBookData(AV_20_json_1.default)
].sort((a, b) => a.book_number - b.book_number);
function atharvavedaAll() {
    return atharvavedaBooks;
}
function atharvavedaBook(num) {
    return atharvavedaBooks.find(book => book.book_number === num);
}
function atharvavedaHymn(bookNum, hymnNum) {
    const bk = atharvavedaBook(bookNum);
    if (!bk)
        return undefined;
    return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}
function atharvavedaVerse(bookNum, hymnNum, verseNum) {
    const hy = atharvavedaHymn(bookNum, hymnNum);
    if (!hy)
        return undefined;
    return hy.verses.find(verse => verse.verse_number === verseNum);
}
function atharvavedaSearch(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    for (const bk of atharvavedaBooks) {
        for (const hy of bk.hymns) {
            for (const v of hy.verses) {
                if (v.sanskrit.toLowerCase().includes(searchTerm)) {
                    results.push(v);
                }
            }
        }
    }
    return results;
}
// Samaveda implementation
function SamavedaBookData(bookData) {
    return {
        book_number: bookData.book_number,
        title: bookData.title,
        summary: bookData.summary,
        hymns: bookData.hymns
    };
}
const samavedaBooks = [
    SamavedaBookData(SV_1_json_1.default)
].sort((a, b) => a.book_number - b.book_number);
function samavedaAll() {
    return samavedaBooks;
}
function samavedaBook(num) {
    return samavedaBooks.find(book => book.book_number === num);
}
function samavedaHymn(bookNum, hymnNum) {
    const bk = samavedaBook(bookNum);
    if (!bk)
        return undefined;
    return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}
function samavedaVerse(bookNum, hymnNum, verseNum) {
    const hy = samavedaHymn(bookNum, hymnNum);
    if (!hy)
        return undefined;
    return hy.verses.find(verse => verse.verse_number === verseNum);
}
function samavedaSearch(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    for (const bk of samavedaBooks) {
        for (const hy of bk.hymns) {
            for (const v of hy.verses) {
                if (v.sanskrit.toLowerCase().includes(searchTerm)) {
                    results.push(v);
                }
            }
        }
    }
    return results;
}
// Module exports
const RigVeda = {
    all: rigVedaAll,
    book: rigVedaBook,
    hymn: rigVedaHymn,
    verse: rigVedaVerse,
    search: rigVedaSearch
};
exports.RigVeda = RigVeda;
const Atharvaveda = {
    all: atharvavedaAll,
    book: atharvavedaBook,
    hymn: atharvavedaHymn,
    verse: atharvavedaVerse,
    search: atharvavedaSearch
};
exports.Atharvaveda = Atharvaveda;
const Samaveda = {
    all: samavedaAll,
    book: samavedaBook,
    hymn: samavedaHymn,
    verse: samavedaVerse,
    search: samavedaSearch
};
exports.Samaveda = Samaveda;
exports.default = { RigVeda, Atharvaveda, Samaveda };
//# sourceMappingURL=index.js.map