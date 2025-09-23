"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.search = exports.sectionByName = exports.section = exports.parvaByName = exports.parva = exports.all = void 0;
const adi_parva_json_1 = __importDefault(require("./Data/adi-parva.json"));
const sabha_parva_json_1 = __importDefault(require("./Data/sabha-parva.json"));
const vana_parva_json_1 = __importDefault(require("./Data/vana-parva.json"));
const virata_parva_json_1 = __importDefault(require("./Data/virata-parva.json"));
const udyoga_parva_json_1 = __importDefault(require("./Data/udyoga-parva.json"));
const bhishma_parva_json_1 = __importDefault(require("./Data/bhishma-parva.json"));
const drona_parva_json_1 = __importDefault(require("./Data/drona-parva.json"));
const karna_parva_json_1 = __importDefault(require("./Data/karna-parva.json"));
const shalya_parva_json_1 = __importDefault(require("./Data/shalya-parva.json"));
const sauptika_parva_json_1 = __importDefault(require("./Data/sauptika-parva.json"));
const stri_parva_json_1 = __importDefault(require("./Data/stri-parva.json"));
const shanti_parva_json_1 = __importDefault(require("./Data/shanti-parva.json"));
const anusasana_parva_json_1 = __importDefault(require("./Data/anusasana-parva.json"));
const aswamedha_parva_json_1 = __importDefault(require("./Data/aswamedha-parva.json"));
const asramavasika_parva_json_1 = __importDefault(require("./Data/asramavasika-parva.json"));
const mausala_parva_json_1 = __importDefault(require("./Data/mausala-parva.json"));
const Mahaprasthanika_parva_json_1 = __importDefault(require("./Data/Mahaprasthanika-parva.json"));
const Svargarohanika_parva_json_1 = __importDefault(require("./Data/Svargarohanika-parva.json"));
const parvaDataArray = [
    adi_parva_json_1.default,
    sabha_parva_json_1.default,
    vana_parva_json_1.default,
    virata_parva_json_1.default,
    udyoga_parva_json_1.default,
    bhishma_parva_json_1.default,
    drona_parva_json_1.default,
    karna_parva_json_1.default,
    shalya_parva_json_1.default,
    sauptika_parva_json_1.default,
    stri_parva_json_1.default,
    shanti_parva_json_1.default,
    anusasana_parva_json_1.default,
    aswamedha_parva_json_1.default,
    asramavasika_parva_json_1.default,
    mausala_parva_json_1.default,
    Mahaprasthanika_parva_json_1.default,
    Svargarohanika_parva_json_1.default
];
const mahabharata = {
    all() {
        return parvaDataArray;
    },
    parva(num) {
        if (num < 1 || num > parvaDataArray.length) {
            return undefined;
        }
        return parvaDataArray[num - 1];
    },
    parvaByName(name) {
        const normalizedName = name.toLowerCase().trim();
        return parvaDataArray.find(parva => parva && parva.parva_name &&
            parva.parva_name.toLowerCase().includes(normalizedName));
    },
    section(parvaNum, sectionNum) {
        const parva = this.parva(parvaNum);
        if (!parva || !parva.sections || !Array.isArray(parva.sections)) {
            return undefined;
        }
        const section = parva.sections.find(s => s.section_number === sectionNum);
        return section;
    },
    sectionByName(parvaName, sectionNum) {
        const parva = this.parvaByName(parvaName);
        if (!parva || !parva.sections || !Array.isArray(parva.sections)) {
            return undefined;
        }
        const section = parva.sections.find(s => s.section_number === sectionNum);
        return section;
    },
    search(query) {
        const results = [];
        const lowerQuery = query.toLowerCase();
        for (const parva of parvaDataArray) {
            if (parva && parva.sections && Array.isArray(parva.sections)) {
                for (const section of parva.sections) {
                    if (section &&
                        section.title &&
                        section.content &&
                        (section.title.toLowerCase().includes(lowerQuery) ||
                            section.content.toLowerCase().includes(lowerQuery))) {
                        results.push(section);
                    }
                }
            }
        }
        return results;
    }
};
exports.default = mahabharata;
// Export individual functions for named imports
const all = () => mahabharata.all();
exports.all = all;
const parva = (num) => mahabharata.parva(num);
exports.parva = parva;
const parvaByName = (name) => mahabharata.parvaByName(name);
exports.parvaByName = parvaByName;
const section = (parvaNum, sectionNum) => mahabharata.section(parvaNum, sectionNum);
exports.section = section;
const sectionByName = (parvaName, sectionNum) => mahabharata.sectionByName(parvaName, sectionNum);
exports.sectionByName = sectionByName;
const search = (query) => mahabharata.search(query);
exports.search = search;
//# sourceMappingURL=index.js.map