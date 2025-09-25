import { 
  RigVedaBook, RigVedaHymn, RigVedaVerse, RigVedaModule,
  AtharvavedaBook, AtharvavedaHymn, AtharvavedaVerse, AtharvavedaModule,
  SamavedaBook, SamavedaHymn, SamavedaVerse, SamavedaModule
} from '../type';

// RigVeda imports
import book1Data from './RigVeda/Data/RV_1.json';
import book2Data from './RigVeda/Data/RV_2.json';
import book3Data from './RigVeda/Data/RV_3.json';
import book4Data from './RigVeda/Data/RV_4.json';
import book5Data from './RigVeda/Data/RV_5.json';
import book6Data from './RigVeda/Data/RV_6.json';
import book7Data from './RigVeda/Data/RV_7.json';
import book8Data from './RigVeda/Data/RV_8.json';
import book9Data from './RigVeda/Data/RV_9.json';
import book10Data from './RigVeda/Data/RV_10.json';

// Atharvaveda imports
import av1Data from './Atharvaveda/Data/AV_1.json';
import av2Data from './Atharvaveda/Data/AV_2.json';
import av3Data from './Atharvaveda/Data/AV_3.json';
import av4Data from './Atharvaveda/Data/AV_4.json';
import av5Data from './Atharvaveda/Data/AV_5.json';
import av6Data from './Atharvaveda/Data/AV_6.json';
import av7Data from './Atharvaveda/Data/AV_7.json';
import av8Data from './Atharvaveda/Data/AV_8.json';
import av9Data from './Atharvaveda/Data/AV_9.json';
import av10Data from './Atharvaveda/Data/AV_10.json';
import av11Data from './Atharvaveda/Data/AV_11.json';
import av12Data from './Atharvaveda/Data/AV_12.json';
import av13Data from './Atharvaveda/Data/AV_13.json';
import av14Data from './Atharvaveda/Data/AV_14.json';
import av15Data from './Atharvaveda/Data/AV_15.json';
import av16Data from './Atharvaveda/Data/AV_16.json';
import av17Data from './Atharvaveda/Data/AV_17.json';
import av18Data from './Atharvaveda/Data/AV_18.json';
import av19Data from './Atharvaveda/Data/AV_19.json';
import av20Data from './Atharvaveda/Data/AV_20.json';

// Samaveda imports
import sv1Data from './Samaveda/Data/SV_1.json';

// RigVeda implementation
function RigVedaBookData(bookData: any): RigVedaBook {
  return {
    book_number: bookData.book_number,
    title: bookData.title,
    summary: bookData.summary,
    hymns: bookData.hymns
  };
}

const rigVedaBooks: RigVedaBook[] = [
  RigVedaBookData(book1Data),
  RigVedaBookData(book2Data),
  RigVedaBookData(book3Data),
  RigVedaBookData(book4Data),
  RigVedaBookData(book5Data),
  RigVedaBookData(book6Data),
  RigVedaBookData(book7Data),
  RigVedaBookData(book8Data),
  RigVedaBookData(book9Data),
  RigVedaBookData(book10Data)
].sort((a, b) => a.book_number - b.book_number);

function rigVedaAll(): RigVedaBook[] {
  return rigVedaBooks;
}

function rigVedaBook(num: number): RigVedaBook | undefined {
  return rigVedaBooks.find(book => book.book_number === num);
}

function rigVedaHymn(bookNum: number, hymnNum: number): RigVedaHymn | undefined {
  const bk = rigVedaBook(bookNum);
  if (!bk) return undefined;
  
  return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}

function rigVedaVerse(bookNum: number, hymnNum: number, verseNum: number): RigVedaVerse | undefined {
  const hy = rigVedaHymn(bookNum, hymnNum);
  if (!hy) return undefined;
  
  return hy.verses.find(verse => verse.verse_number === verseNum);
}

function rigVedaSearch(query: string): RigVedaVerse[] {
  const searchTerm = query.toLowerCase();
  const results: RigVedaVerse[] = [];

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
function AtharvavedaBookData(bookData: any): AtharvavedaBook {
  return {
    book_number: bookData.book_number,
    title: bookData.title,
    summary: bookData.summary,
    hymns: bookData.hymns
  };
}

const atharvavedaBooks: AtharvavedaBook[] = [
  AtharvavedaBookData(av1Data),
  AtharvavedaBookData(av2Data),
  AtharvavedaBookData(av3Data),
  AtharvavedaBookData(av4Data),
  AtharvavedaBookData(av5Data),
  AtharvavedaBookData(av6Data),
  AtharvavedaBookData(av7Data),
  AtharvavedaBookData(av8Data),
  AtharvavedaBookData(av9Data),
  AtharvavedaBookData(av10Data),
  AtharvavedaBookData(av11Data),
  AtharvavedaBookData(av12Data),
  AtharvavedaBookData(av13Data),
  AtharvavedaBookData(av14Data),
  AtharvavedaBookData(av15Data),
  AtharvavedaBookData(av16Data),
  AtharvavedaBookData(av17Data),
  AtharvavedaBookData(av18Data),
  AtharvavedaBookData(av19Data),
  AtharvavedaBookData(av20Data)
].sort((a, b) => a.book_number - b.book_number);

function atharvavedaAll(): AtharvavedaBook[] {
  return atharvavedaBooks;
}

function atharvavedaBook(num: number): AtharvavedaBook | undefined {
  return atharvavedaBooks.find(book => book.book_number === num);
}

function atharvavedaHymn(bookNum: number, hymnNum: number): AtharvavedaHymn | undefined {
  const bk = atharvavedaBook(bookNum);
  if (!bk) return undefined;
  
  return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}

function atharvavedaVerse(bookNum: number, hymnNum: number, verseNum: number): AtharvavedaVerse | undefined {
  const hy = atharvavedaHymn(bookNum, hymnNum);
  if (!hy) return undefined;
  
  return hy.verses.find(verse => verse.verse_number === verseNum);
}

function atharvavedaSearch(query: string): AtharvavedaVerse[] {
  const searchTerm = query.toLowerCase();
  const results: AtharvavedaVerse[] = [];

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
function SamavedaBookData(bookData: any): SamavedaBook {
  return {
    book_number: bookData.book_number,
    title: bookData.title,
    summary: bookData.summary,
    hymns: bookData.hymns
  };
}

const samavedaBooks: SamavedaBook[] = [
  SamavedaBookData(sv1Data)
].sort((a, b) => a.book_number - b.book_number);

function samavedaAll(): SamavedaBook[] {
  return samavedaBooks;
}

function samavedaBook(num: number): SamavedaBook | undefined {
  return samavedaBooks.find(book => book.book_number === num);
}

function samavedaHymn(bookNum: number, hymnNum: number): SamavedaHymn | undefined {
  const bk = samavedaBook(bookNum);
  if (!bk) return undefined;
  
  return bk.hymns.find(hymn => hymn.hymn_number === hymnNum);
}

function samavedaVerse(bookNum: number, hymnNum: number, verseNum: number): SamavedaVerse | undefined {
  const hy = samavedaHymn(bookNum, hymnNum);
  if (!hy) return undefined;
  
  return hy.verses.find(verse => verse.verse_number === verseNum);
}

function samavedaSearch(query: string): SamavedaVerse[] {
  const searchTerm = query.toLowerCase();
  const results: SamavedaVerse[] = [];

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
const RigVeda: RigVedaModule = {
  all: rigVedaAll,
  book: rigVedaBook,
  hymn: rigVedaHymn,
  verse: rigVedaVerse,
  search: rigVedaSearch
};

const Atharvaveda: AtharvavedaModule = {
  all: atharvavedaAll,
  book: atharvavedaBook,
  hymn: atharvavedaHymn,
  verse: atharvavedaVerse,
  search: atharvavedaSearch
};

const Samaveda: SamavedaModule = {
  all: samavedaAll,
  book: samavedaBook,
  hymn: samavedaHymn,
  verse: samavedaVerse,
  search: samavedaSearch
};

export default {RigVeda, Atharvaveda, Samaveda};
export { 
  RigVeda,
  Atharvaveda,
  Samaveda,
  rigVedaAll as all, 
  rigVedaBook as book, 
  rigVedaHymn as hymn, 
  rigVedaVerse as verse, 
  rigVedaSearch as search 
};
