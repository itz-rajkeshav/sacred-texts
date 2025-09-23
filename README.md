# Divine Books

A comprehensive JavaScript/TypeScript library providing access to sacred texts including the Bhagavad Gita  with Sanskrit, Hindi, and English translations and Ramcharitmanas.

## Features

- 📖 Complete Bhagavad Gita with all 18 chapters and 700 verses
- 📜 Complete Ramcharitmanas with all 7 Kands (chapters)
- 🌐 Multi-language support (Sanskrit, Hindi, English, Transliteration)
- 🔍 Text search functionality across all verses
- 📝 Commentary and detailed explanations for Bhagavad Gita
- 💪 Full TypeScript support
- 🚀 Zero dependencies
- 📦 ES Module support

## Installation

```bash
npm install divine-books
```

## Usage

### Import the library

```javascript
// ES6 imports for specific texts
import { BhagavadGita, Ramcharitmanas } from 'divine-books';

// Or import specific functions
import { 
  getAllBhagavadGitaChapter, 
  getBhagavadGitaVerse,
  getRamcharitmanasChapter,
  getRamcharitmanasVerse 
} from 'divine-books';

```

### Bhagavad Gita Usage

```javascript
import { BhagavadGita, getAllBhagavadGitaChapters } from 'divine-books';

// Get all chapters
const chapters = getAllBhagavadGitaChapters();
console.log(chapters.length); // 18
console.log(chapters[0].title); // "Arjuna Vishada Yoga"

// Get a specific chapter
const chapter1 = BhagavadGita.chapter(1);
console.log(chapter1.title); // "Arjuna Vishada Yoga"

// Get a specific verse
const verse = BhagavadGita.verse(2, 47); // Chapter 2, Verse 47
console.log(verse.english); // English translation
console.log(verse.sanskrit); // Sanskrit text
console.log(verse.hindi); // Hindi translation

// Search verses
const results = BhagavadGita.search('dharma');
console.log(results.length);
```

### Ramcharitmanas Usage

```javascript
import { getAllRamcharitmanasChapters } from 'divine-books';

// Get all chapters (Kands)
const kands = getAllRamcharitmanasChapters();
console.log(kands.length); // 7
console.log(kands[0].title); // "Balkand"

// Get a specific chapter
const balkand = Ramcharitmanas.chapter(1);
console.log(balkand.title); // "Balkand"

// Get a specific verse
const verse = Ramcharitmanas.verse(1, 1.1); // First Kand, First verse
console.log(verse.content); // Hindi content

// Search verses
const results = Ramcharitmanas.search('राम');
console.log(results.length);
```

## TypeScript Support

The library includes full TypeScript definitions:

```typescript
import { 
  Chapter, 
  Verse, 
  ScriptureModule,
  RamcharitmanasChapter,
  RamcharitmanasVerse 
} from 'divine-books';

// Bhagavad Gita types
const chapter: Chapter = getBhagavadGitaChapter(1);
const verse: Verse = getBhagavadGitaVerse(1, 1);

// Ramcharitmanas types
const kand: RamcharitmanasChapter = getRamcharitmanasChapter(1);
const ramVerse: RamcharitmanasVerse = getRamcharitmanasVerse(1, 1.1);
```

## Data Structures

### Bhagavad Gita Verse

```typescript
interface Verse {
  verse_number: number;
  sanskrit?: string;
  hindi?: string;
  english: string;
  transliteration?: string;
  commentary?: string;
}
```

### Bhagavad Gita Chapter

```typescript
interface Chapter {
  chapter_number: number;
  title: string;
  summary?: string;
  verses: Verse[];
}
```

### Ramcharitmanas Verse

```typescript
interface RamcharitmanasVerse {
  verse_number: number;
  content: string;
}
```

### Ramcharitmanas Chapter

```typescript
interface RamcharitmanasChapter {
  chapter_number: number;
  title: string;
  verses: RamcharitmanasVerse[];
}
```

## Examples

### Random Bhagavad Gita verse

```javascript
import { BhagavadGita } from 'divine-books';

const chapters = BhagavadGita.all();
const randomChapter = chapters[Math.floor(Math.random() * chapters.length)];
const randomVerse = randomChapter.verses[Math.floor(Math.random() * randomChapter.verses.length)];

console.log(`Chapter ${randomChapter.chapter_number}, Verse ${randomVerse.verse_number}`);
console.log(randomVerse.english);
```

### Random Ramcharitmanas verse

```javascript
import { Ramcharitmanas } from 'divine-books';

const kands = Ramcharitmanas.all();
const randomKand = kands[Math.floor(Math.random() * kands.length)];
const randomVerse = randomKand.verses[Math.floor(Math.random() * randomKand.verses.length)];

console.log(`${randomKand.title}, Verse ${randomVerse.verse_number}`);
console.log(randomVerse.content);
```

### Search functionality

```javascript
import { BhagavadGita, Ramcharitmanas } from 'divine-books';

// Search Bhagavad Gita
const gitaResults = BhagavadGita.search('duty');
console.log(`Found ${gitaResults.length} verses about duty in Bhagavad Gita`);

// Search Ramcharitmanas
const ramResults = Ramcharitmanas.search('राम');
console.log(`Found ${ramResults.length} verses mentioning राम in Ramcharitmanas`);
```

## Note

Ramcharitmansa verses 
eg:1.1 , 3.20 , 6,18

BhagvadGita verses
eg: 1,34,46

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Roadmap

- [x] ~~Add Ramcharitmanas~~ ✅ Complete
- [ ] Add more sacred texts (Upanishads, Vedas, etc.)
- [ ] Add audio pronunciation support
- [ ] Add verse-by-verse analysis
- [ ] Add cross-references between verses
- [ ] Add multilingual search support
