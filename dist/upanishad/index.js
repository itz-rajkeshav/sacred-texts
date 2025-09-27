"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Taittiriya = exports.Svetashvatra = exports.Prasna = exports.Mundaka = exports.Mandukya = exports.Kena = exports.Katha = exports.Karika = exports.Isavasya = exports.Brihadaranyaka = exports.Aitareya = void 0;
exports.all = all;
exports.upanishad = upanishad;
exports.mantra = mantra;
exports.search = search;
const aitereya_upanishad_json_1 = __importDefault(require("./Data/aitereya_upanishad.json"));
const brihadaranyaka_upanishad_json_1 = __importDefault(require("./Data/brihadaranyaka_upanishad.json"));
const isavasya_upanishad_json_1 = __importDefault(require("./Data/isavasya_upanishad.json"));
const karika_upanishad_json_1 = __importDefault(require("./Data/karika_upanishad.json"));
const katha_upanishad_json_1 = __importDefault(require("./Data/katha_upanishad.json"));
const kena_upanishad_json_1 = __importDefault(require("./Data/kena_upanishad.json"));
const mandukya_upanishad_json_1 = __importDefault(require("./Data/mandukya_upanishad.json"));
const mundaka_upanishad_json_1 = __importDefault(require("./Data/mundaka_upanishad.json"));
const prasna_upanishad_json_1 = __importDefault(require("./Data/prasna_upanishad.json"));
const svetashvatra_upanishad_json_1 = __importDefault(require("./Data/svetashvatra_upanishad.json"));
const taittiriya_upanishad_json_1 = __importDefault(require("./Data/taittiriya_upanishad.json"));
function UpanishadTextData(upanishadData) {
    return {
        title: upanishadData.title,
        mantras: upanishadData.mantras
    };
}
const upanishads = [
    UpanishadTextData(aitereya_upanishad_json_1.default),
    UpanishadTextData(brihadaranyaka_upanishad_json_1.default),
    UpanishadTextData(isavasya_upanishad_json_1.default),
    UpanishadTextData(karika_upanishad_json_1.default),
    UpanishadTextData(katha_upanishad_json_1.default),
    UpanishadTextData(kena_upanishad_json_1.default),
    UpanishadTextData(mandukya_upanishad_json_1.default),
    UpanishadTextData(mundaka_upanishad_json_1.default),
    UpanishadTextData(prasna_upanishad_json_1.default),
    UpanishadTextData(svetashvatra_upanishad_json_1.default),
    UpanishadTextData(taittiriya_upanishad_json_1.default)
].sort((a, b) => a.title.localeCompare(b.title));
function all() {
    return upanishads;
}
function upanishad(name) {
    const searchName = name.toLowerCase();
    return upanishads.find(u => u.title.toLowerCase().includes(searchName) ||
        u.title.toLowerCase().replace(/\s+/g, '').includes(searchName.replace(/\s+/g, '')) ||
        u.title.toLowerCase().replace(' upanishad', '').includes(searchName.replace(' upanishad', '')));
}
function mantra(upanishadName, mantraNumber) {
    const upanishadText = upanishad(upanishadName);
    if (!upanishadText)
        return undefined;
    return upanishadText.mantras.find(m => m.mantra_number === mantraNumber);
}
function search(query) {
    const searchTerm = query.toLowerCase();
    const results = [];
    for (const upanishadText of upanishads) {
        for (const m of upanishadText.mantras) {
            if (m.sanskrit.toLowerCase().includes(searchTerm) ||
                m.transliteration?.toLowerCase().includes(searchTerm) ||
                m.english?.toLowerCase().includes(searchTerm) ||
                m.mantra_number.includes(searchTerm)) {
                results.push(m);
            }
        }
    }
    return results;
}
const Upanishads = {
    all,
    upanishad,
    mantra,
    search
};
exports.default = Upanishads;
// Export individual upanishads for direct access
exports.Aitareya = UpanishadTextData(aitereya_upanishad_json_1.default);
exports.Brihadaranyaka = UpanishadTextData(brihadaranyaka_upanishad_json_1.default);
exports.Isavasya = UpanishadTextData(isavasya_upanishad_json_1.default);
exports.Karika = UpanishadTextData(karika_upanishad_json_1.default);
exports.Katha = UpanishadTextData(katha_upanishad_json_1.default);
exports.Kena = UpanishadTextData(kena_upanishad_json_1.default);
exports.Mandukya = UpanishadTextData(mandukya_upanishad_json_1.default);
exports.Mundaka = UpanishadTextData(mundaka_upanishad_json_1.default);
exports.Prasna = UpanishadTextData(prasna_upanishad_json_1.default);
exports.Svetashvatra = UpanishadTextData(svetashvatra_upanishad_json_1.default);
exports.Taittiriya = UpanishadTextData(taittiriya_upanishad_json_1.default);
//# sourceMappingURL=index.js.map