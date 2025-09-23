export * from './type.js';
export { default as BhagavadGita, all as getAllBhagavadGitaChapters, chapter as getBhagavadGitaChapter, verse as getBhagavadGitaVerse, search as searchBhagavadGitaVerses } from './gita/index.js';
export { default as Ramcharitmanas, all as getAllRamcharitmanasChapters, chapter as getRamcharitmanasChapter, verse as getRamcharitmanasVerse, search as searchRamcharitmanasVerses } from './ramcharitmanas/index.js';
// // Legacy exports for backward compatibility
// export { 
//   default as ramcharitmanas,
//   all as getAllChapters,
//   chapter as getChapter,
//   verse as getVerse,
//   search as searchVerses
// } from './gita/index.js';
// Default export (Bhagavad Gita for backward compatibility)
// export { default } from './gita/index.js';
//# sourceMappingURL=index.js.map