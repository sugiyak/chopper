import * as tokenizer from 'sbd';

type TranslationObject = {
    original: string;
    translation: string;
    tags: string[];
  };

export default function detectSentences(text: string) {
  return text.trim().split(/\n\s*\n/).flatMap((paragraph, p) =>
    tokenizer.sentences(paragraph, {}).map((sentence: string, i: number) => ({
      original: sentence,
      translation: "",
      tags: [] as string[],
      newParagraph: p > 0 && i === 0,
    }))
  );
}
