import { crc32 } from "node:zlib";

const base62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

/** A made-up GitHub token. The scanner ignores one whose checksum is wrong. */
export function fakeGitHubToken(letter: string): string {
  const body = letter.repeat(30);
  let checksum = "";
  for (let rest = crc32(body), i = 0; i < 6; i++) {
    checksum = base62[rest % 62]! + checksum;
    rest = Math.floor(rest / 62);
  }
  return `ghp_${body}${checksum}`;
}
