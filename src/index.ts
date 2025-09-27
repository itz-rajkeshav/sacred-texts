export * from './type';

export { 
  default as BhagavadGita,
  all as getAllBhagavadGitaChapters,
  chapter as getBhagavadGitaChapter,
  verse as getBhagavadGitaVerse,
  search as searchBhagavadGitaVerses
} from './gita/index';

export { 
  default as Ramcharitmanas,
  all as getAllRamcharitmanasChapters,
  chapter as getRamcharitmanasChapter,
  verse as getRamcharitmanasVerse,
  search as searchRamcharitmanasVerses
} from './ramcharitmanas/index';

export {
  default as Mahabharata,
  all as getAllMahabharataParvas,
  parva as getMahabharataParva,
  parvaByName as getMahabharataParvaByName,
  section as getMahabharataSection,
  sectionByName as getMahabharataSectionByName,
  search as searchMahabharataSections
} from './mahabharata/index';

export {
  default as Ved,
  RigVeda,
  Atharvaveda,
  Samaveda,
  all as getAllRigVedaBooks,
  book as getRigVedaBook,
  hymn as getRigVedaHymn,
  verse as getRigVedaVerse,
  search as searchRigVedaVerses
} from './ved/index';

export {
  default as Upanishads,
  all as getAllUpanishads,
  upanishad as getUpanishad,
  mantra as getUpanishadMantra,
  search as searchUpanishadMantras,
  Aitareya,
  Brihadaranyaka,
  Isavasya,
  Karika,
  Katha,
  Kena,
  Mandukya,
  Mundaka,
  Prasna,
  Svetashvatra,
  Taittiriya
} from './upanishad/index';