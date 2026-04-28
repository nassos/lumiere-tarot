import { customAlphabet } from "nanoid";

// 0/O/1/l/I など視認しづらい文字を除外
const ALPHABET =
  "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz";

const SHORT_ID_LENGTH = 10;

export const generateShortId = customAlphabet(ALPHABET, SHORT_ID_LENGTH);

const SHORT_ID_PATTERN = new RegExp(`^[${ALPHABET}]{${SHORT_ID_LENGTH}}$`);

export function isValidShortId(id: string): boolean {
  return SHORT_ID_PATTERN.test(id);
}
