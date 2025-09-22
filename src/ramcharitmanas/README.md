# Ramcharitmanas Complete Structure

## Overview
This module provides the complete Ramcharitmanas in the same JSON structure as the Bhagavad Gita module.

## Structure
The Ramcharitmanas consists of 7 Kands (Books) with a total of 1,074 Dohas:

### 1. Balkand (बालकाण्ड) - 361 Dohas
- **Theme**: Childhood Episode
- **Content**: Birth and childhood of Rama, education, marriage to Sita
- **File**: `chapter-1.json`

### 2. Ayodhyakand (अयोध्याकाण्ड) - 326 Dohas  
- **Theme**: Ayodhya Episode
- **Content**: Rama's exile, departure from Ayodhya, Bharata's devotion
- **File**: `chapter-2.json`

### 3. Aranyakand (अरण्यकाण्ड) - 46 Dohas
- **Theme**: Forest Episode  
- **Content**: Forest life, Sita's abduction by Ravana
- **File**: `chapter-3.json`

### 4. Kishkindhakand (किष्किन्धाकाण्ड) - 30 Dohas
- **Theme**: Kishkindha Episode
- **Content**: Friendship with Sugriva, search for Sita
- **File**: `chapter-4.json`

### 5. Sundarkand (सुन्दरकाण्ड) - 60 Dohas
- **Theme**: Beautiful Episode
- **Content**: Hanuman's journey to Lanka, meeting Sita
- **File**: `chapter-5.json`

### 6. Lankakand (लङ्काकाण्ड) - 121 Dohas
- **Theme**: Lanka Episode
- **Content**: War with Ravana, rescue of Sita
- **File**: `chapter-6.json`

### 7. Uttarkand (उत्तरकाण्ड) - 130 Dohas
- **Theme**: Final Episode
- **Content**: Return to Ayodhya, Rama's coronation, Ram Rajya
- **File**: `chapter-7.json`

## Data Sources

### Public Domain Source
- **Repository**: [WirelessAlien/Ramcharitmanas](https://github.com/WirelessAlien/Ramcharitmanas)
- **License**: Public Domain (Original text by Tulsidas, 16th century)
- **Content**: Complete Sanskrit/Hindi text in JSON format

### Additional Sources for Translations
For English translations and transliterations, you can use:
1. **Gita Press Gorakhpur** editions (public domain)
2. **Archive.org** Sanskrit/Hindi texts
3. **Digital Corpus of Sanskrit** (University resources)

## Implementation Steps

### Step 1: Download Source Data
```bash
git clone https://github.com/WirelessAlien/Ramcharitmanas.git
```

### Step 2: Convert to Our Structure
Each Kand should be converted to match our JSON structure:
```json
{
  "chapter_number": 1,
  "title": "Balkand (बालकाण्ड)",
  "summary": "Description...",
  "verses": [
    {
      "verse_number": 1,
      "sanskrit": "Sanskrit text...",
      "transliteration": "IAST transliteration...",
      "english": "English translation...",
      "hindi": "Hindi translation..."
    }
  ]
}
```

### Step 3: Add Translations
- Sanskrit text is available from the source
- Hindi translations can be added from public domain sources
- English translations need to be sourced from public domain editions
- Transliterations can be generated using IAST standards

## API Usage
Once complete, the API will work exactly like the Gita module:

```typescript
import { ramcharitmanas } from 'sacred-texts';

// Get all chapters
const allChapters = ramcharitmanas.all();

// Get specific chapter
const balkand = ramcharitmanas.chapter(1);

// Get specific verse
const verse = ramcharitmanas.verse(1, 1);

// Search verses
const results = ramcharitmanas.search("राम");
```

## Copyright Notice
- Original Ramcharitmanas by Tulsidas (16th century) is in public domain
- Modern translations may be under copyright
- Always verify licensing before using specific translations
- This implementation uses only public domain sources

## Contributing
To complete all 7 Kands:
1. Process the source JSON data
2. Structure into our format
3. Add public domain translations
4. Verify accuracy
5. Add comprehensive tests
