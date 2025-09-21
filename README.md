# Sacred Texts

A comprehensive JavaScript/TypeScript library providing access to sacred texts including the Bhagavad Gita with Sanskrit, Hindi, and English translations.

## Features

- 📖 Complete Bhagavad Gita with all 18 chapters and 700 verses
- 🌐 Multi-language support (Sanskrit, Hindi, English, Transliteration)
- 🔍 Text search functionality across all verses
- 📝 Commentary and detailed explanations
- 💪 Full TypeScript support
- 🚀 Zero dependencies
- 📦 ES Module support

## Installation

```bash
npm install sacred-texts
```

## Usage

### Import the library

```javascript
// ES6 imports
import { BhagavadGita, getChapter, getVerse, searchVerses } from 'sacred-texts';

// Or default import
import BhagavadGita from 'sacred-texts';
```

### Get all chapters

```javascript
import { getAllChapters } from 'sacred-texts';

const chapters = getAllChapters();
console.log(chapters.length); // 18
console.log(chapters[0].title); // "Arjuna Vishada Yoga"
```

### Get a specific chapter

```javascript
import { getChapter } from 'sacred-texts';

const chapter1 = getChapter(1);
console.log(chapter1.title); // "Arjuna Vishada Yoga"
console.log(chapter1.verses.length); // Number of verses in chapter 1
```

### Get a specific verse

```javascript
import { getVerse } from 'sacred-texts';

const verse = getVerse(2, 47); // Chapter 2, Verse 47
console.log(verse.english); // English translation
console.log(verse.sanskrit); // Sanskrit text
console.log(verse.hindi); // Hindi translation
```

### Search verses

```javascript
import { searchVerses } from 'sacred-texts';

const results = searchVerses('dharma');
console.log(results.length);
```

### Using the main module

```javascript
import { BhagavadGita } from 'sacred-texts';

const allChapters = BhagavadGita.all();

const chapter = BhagavadGita.chapter(1);

const verse = BhagavadGita.verse(2, 47);

const searchResults = BhagavadGita.search('Krishna');
```

## TypeScript Support

The library includes full TypeScript definitions:

```typescript
import { Chapter, Verse, ScriptureModule } from 'sacred-texts';

const chapter: Chapter = getChapter(1);
const verse: Verse = getVerse(1, 1);
```

## Data Structure

### Verse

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

### Chapter

```typescript
interface Chapter {
  chapter_number: number;
  title: string;
  summary?: string;
  verses: Verse[];
}
```

## Examples

### Display a random verse

```javascript
import { getAllChapters } from 'sacred-texts';

const chapters = getAllChapters();
const randomChapter = chapters[Math.floor(Math.random() * chapters.length)];
const randomVerse = randomChapter.verses[Math.floor(Math.random() * randomChapter.verses.length)];

console.log(`Chapter ${randomChapter.chapter_number}, Verse ${randomVerse.verse_number}`);
console.log(randomVerse.english);
```

### Search and display results

```javascript
import { searchVerses } from 'sacred-texts';

const results = searchVerses('duty');
results.forEach(verse => {
  console.log(`Verse ${verse.verse_number}: ${verse.english}`);
});
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Roadmap

- [ ] Add more sacred texts (Upanishads, Ramayana, etc.)
- [ ] Add audio pronunciation support
- [ ] Add verse-by-verse analysis
- [ ] Add cross-references between verses
