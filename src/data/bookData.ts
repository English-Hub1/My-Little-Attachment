import ep01 from '../content/chapters/01.md?raw';
import ep02 from '../content/chapters/02.md?raw';
import ep03 from '../content/chapters/03.md?raw';
import ep04 from '../content/chapters/04.md?raw';
import ep05 from '../content/chapters/05.md?raw';
import ep06 from '../content/chapters/06.md?raw';
import ep07 from '../content/chapters/07.md?raw';
import ep08 from '../content/chapters/08.md?raw';
import ep09 from '../content/chapters/09.md?raw';
import ep10 from '../content/chapters/10.md?raw';
import ep11 from '../content/chapters/11.md?raw';
import ep12 from '../content/chapters/12.md?raw';
import ep13 from '../content/chapters/13.md?raw';

export interface ChapterItem {
  number: number;
  partNumber: number;
  title: string;
  fullHeading: string;
  content: string;
  body: string;
  wordCount: number;
  readingMinutes: number;
}

export interface BookPart {
  number: number;
  roman: string;
  title: string;
  epigraph: string;
  chapters: ChapterItem[];
  totalWords: number;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function parseChapter(number: number, partNumber: number, raw: string): ChapterItem {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n');
  const firstHeadingLine = lines[0]?.replace(/^###\s+/, '').trim() || `Episode ${number}`;
  const colonIdx = firstHeadingLine.indexOf(':');
  const title = colonIdx >= 0 ? firstHeadingLine.slice(colonIdx + 1).trim() : firstHeadingLine;

  let bodyStartIdx = 1;
  while (bodyStartIdx < lines.length && (lines[bodyStartIdx].trim() === '' || lines[bodyStartIdx].trim() === '---')) {
    bodyStartIdx++;
  }
  const body = lines.slice(bodyStartIdx).join('\n').trim();
  const wordCount = countWords(body);

  return {
    number,
    partNumber,
    title,
    fullHeading: firstHeadingLine,
    content: normalized,
    body,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / 235)),
  };
}

export const CHAPTERS: ChapterItem[] = [
  parseChapter(1, 1, ep01),
  parseChapter(2, 1, ep02),
  parseChapter(3, 1, ep03),
  parseChapter(4, 1, ep04),
  parseChapter(5, 2, ep05),
  parseChapter(6, 2, ep06),
  parseChapter(7, 2, ep07),
  parseChapter(8, 3, ep08),
  parseChapter(9, 3, ep09),
  parseChapter(10, 3, ep10),
  parseChapter(11, 4, ep11),
  parseChapter(12, 4, ep12),
  parseChapter(13, 4, ep13),
];

const PART_DEFINITIONS = [
  {
    number: 1,
    roman: 'I',
    title: 'Across the Walls',
    epigraph: 'A bicycle on the ramparts, a courtyard window in Lyon, and the first messages sent into the dark.',
  },
  {
    number: 2,
    roman: 'II',
    title: 'Empty Drawers and Towers',
    epigraph: 'What stays behind in a closed drawer, and what waits at the top of a hundred steps.',
  },
  {
    number: 3,
    roman: 'III',
    title: 'The Sea in November',
    epigraph: 'Gray water, a chess move sent across the border, and the courage to say what was never said aloud.',
  },
  {
    number: 4,
    roman: 'IV',
    title: 'Fourteen Steps to Real Size',
    epigraph: 'A key that waited fifty years, a winter train from France, and two voices meeting in the cold.',
  },
];

export const PARTS: BookPart[] = PART_DEFINITIONS.map((def) => {
  const partChapters = CHAPTERS.filter((c) => c.partNumber === def.number);
  return {
    ...def,
    chapters: partChapters,
    totalWords: partChapters.reduce((acc, c) => acc + c.wordCount, 0),
  };
});

export const AUTHORS_NOTE = `And so Season 1 of My Little Attachment comes to its close—between Lucca and Lyon, with a small brass key in the cold winter light and two cities linked by quiet honesty.

Thank you for reading My Little Attachment by Walusimbi Leon.`;

export const TOTAL_WORDS =
  CHAPTERS.reduce((acc, c) => acc + c.wordCount, 0) + countWords(AUTHORS_NOTE);
