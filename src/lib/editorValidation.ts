export const MIN_WORDS = 80;
export const MAX_CHARACTERS = 5000;

export function countWords(text: string) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function minimumWordsError(words: number, submitAttempted: boolean) {
  if (!submitAttempted || words >= MIN_WORDS) return null;
  return `Escreva pelo menos ${MIN_WORDS} palavras antes de enviar.`;
}

export function canSubmitEssay({
  words,
  characters,
  hasIllegibleText,
}: {
  words: number;
  characters: number;
  hasIllegibleText: boolean;
}) {
  return (
    words >= MIN_WORDS && characters <= MAX_CHARACTERS && !hasIllegibleText
  );
}
