import balkandData from './Data/balkand.json' with { type: 'json' };
import ayodhyakandaData from './Data/ayodhyakanda.json' with { type: 'json' };
import aranyakandaData from './Data/aranyakanda.json' with { type: 'json' };
import kishkindhakandaData from './Data/kishkindhakanda.json' with { type: 'json' };
import sundarkandaData from './Data/sundarkanda.json' with { type: 'json' };
import lankakandaData from './Data/lankakanda.json' with { type: 'json' };
import uttarakandaData from './Data/uttarakanda.json' with { type: 'json' };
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
    createChapter(1, balkandData, chapterTitles[1]),
    createChapter(2, ayodhyakandaData, chapterTitles[2]),
    createChapter(3, aranyakandaData, chapterTitles[3]),
    createChapter(4, kishkindhakandaData, chapterTitles[4]),
    createChapter(5, sundarkandaData, chapterTitles[5]),
    createChapter(6, lankakandaData, chapterTitles[6]),
    createChapter(7, uttarakandaData, chapterTitles[7])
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
export default ramcharitmanas;
export { all, chapter, verse, search };
//# sourceMappingURL=index.js.map