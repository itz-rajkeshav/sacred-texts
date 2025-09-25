"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchRigVedaVerses = exports.getRigVedaVerse = exports.getRigVedaHymn = exports.getRigVedaBook = exports.getAllRigVedaBooks = exports.Samaveda = exports.Atharvaveda = exports.RigVeda = exports.Ved = exports.searchMahabharataSections = exports.getMahabharataSectionByName = exports.getMahabharataSection = exports.getMahabharataParvaByName = exports.getMahabharataParva = exports.getAllMahabharataParvas = exports.Mahabharata = exports.searchRamcharitmanasVerses = exports.getRamcharitmanasVerse = exports.getRamcharitmanasChapter = exports.getAllRamcharitmanasChapters = exports.Ramcharitmanas = exports.searchBhagavadGitaVerses = exports.getBhagavadGitaVerse = exports.getBhagavadGitaChapter = exports.getAllBhagavadGitaChapters = exports.BhagavadGita = void 0;
__exportStar(require("./type"), exports);
var index_1 = require("./gita/index");
Object.defineProperty(exports, "BhagavadGita", { enumerable: true, get: function () { return __importDefault(index_1).default; } });
Object.defineProperty(exports, "getAllBhagavadGitaChapters", { enumerable: true, get: function () { return index_1.all; } });
Object.defineProperty(exports, "getBhagavadGitaChapter", { enumerable: true, get: function () { return index_1.chapter; } });
Object.defineProperty(exports, "getBhagavadGitaVerse", { enumerable: true, get: function () { return index_1.verse; } });
Object.defineProperty(exports, "searchBhagavadGitaVerses", { enumerable: true, get: function () { return index_1.search; } });
var index_2 = require("./ramcharitmanas/index");
Object.defineProperty(exports, "Ramcharitmanas", { enumerable: true, get: function () { return __importDefault(index_2).default; } });
Object.defineProperty(exports, "getAllRamcharitmanasChapters", { enumerable: true, get: function () { return index_2.all; } });
Object.defineProperty(exports, "getRamcharitmanasChapter", { enumerable: true, get: function () { return index_2.chapter; } });
Object.defineProperty(exports, "getRamcharitmanasVerse", { enumerable: true, get: function () { return index_2.verse; } });
Object.defineProperty(exports, "searchRamcharitmanasVerses", { enumerable: true, get: function () { return index_2.search; } });
var index_3 = require("./mahabharata/index");
Object.defineProperty(exports, "Mahabharata", { enumerable: true, get: function () { return __importDefault(index_3).default; } });
Object.defineProperty(exports, "getAllMahabharataParvas", { enumerable: true, get: function () { return index_3.all; } });
Object.defineProperty(exports, "getMahabharataParva", { enumerable: true, get: function () { return index_3.parva; } });
Object.defineProperty(exports, "getMahabharataParvaByName", { enumerable: true, get: function () { return index_3.parvaByName; } });
Object.defineProperty(exports, "getMahabharataSection", { enumerable: true, get: function () { return index_3.section; } });
Object.defineProperty(exports, "getMahabharataSectionByName", { enumerable: true, get: function () { return index_3.sectionByName; } });
Object.defineProperty(exports, "searchMahabharataSections", { enumerable: true, get: function () { return index_3.search; } });
var index_4 = require("./ved/index");
Object.defineProperty(exports, "Ved", { enumerable: true, get: function () { return __importDefault(index_4).default; } });
Object.defineProperty(exports, "RigVeda", { enumerable: true, get: function () { return index_4.RigVeda; } });
Object.defineProperty(exports, "Atharvaveda", { enumerable: true, get: function () { return index_4.Atharvaveda; } });
Object.defineProperty(exports, "Samaveda", { enumerable: true, get: function () { return index_4.Samaveda; } });
Object.defineProperty(exports, "getAllRigVedaBooks", { enumerable: true, get: function () { return index_4.all; } });
Object.defineProperty(exports, "getRigVedaBook", { enumerable: true, get: function () { return index_4.book; } });
Object.defineProperty(exports, "getRigVedaHymn", { enumerable: true, get: function () { return index_4.hymn; } });
Object.defineProperty(exports, "getRigVedaVerse", { enumerable: true, get: function () { return index_4.verse; } });
Object.defineProperty(exports, "searchRigVedaVerses", { enumerable: true, get: function () { return index_4.search; } });
//# sourceMappingURL=index.js.map