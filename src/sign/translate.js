// Перетворення українського тексту на послідовність знаків дактильної абетки (без залежності від сторінки).

export const ALPHABET = 'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЮЯЬ';
/** Літери, які показують з рухом руки (на рисунку — стрілка). */
export const MOVING = new Set('ҐДЄЗЇЙКЦЩЬ');
const APOS = /['’ʼ`´‘]/g;

const ONES = ["нуль","один","два","три","чотири","п'ять","шість","сім","вісім","дев'ять","десять",
  "одинадцять","дванадцять","тринадцять","чотирнадцять","п'ятнадцять","шістнадцять","сімнадцять",
  "вісімнадцять","дев'ятнадцять"];
const TENS = ["","","двадцять","тридцять","сорок","п'ятдесят","шістдесят","сімдесят","вісімдесят","дев'яносто"];
const HUNDREDS = ["","сто","двісті","триста","чотириста","п'ятсот","шістсот","сімсот","вісімсот","дев'ятсот"];

function belowThousand(n) {
  const w = [];
  if (n >= 100) { w.push(HUNDREDS[Math.floor(n / 100)]); n %= 100; }
  if (n >= 20) { w.push(TENS[Math.floor(n / 10)]); n %= 10; }
  if (n) w.push(ONES[n]);
  return w;
}
function thousandForm(n) {
  if ([11, 12, 13, 14].includes(n % 100)) return "тисяч";
  if (n % 10 === 1) return "тисяча";
  if ([2, 3, 4].includes(n % 10)) return "тисячі";
  return "тисяч";
}
/** «2026» → ["дві","тисячі","двадцять","шість"]; номери з 0 і числа від мільйона – по цифрах. */
export function numberToWords(digits) {
  if ((digits.length > 1 && digits[0] === "0") || digits.length > 6)
    return [...digits].map(d => ONES[+d]);
  let n = +digits;
  if (n === 0) return [ONES[0]];
  const words = [], th = Math.floor(n / 1000);
  if (th) {
    const part = belowThousand(th);
    const last = part[part.length - 1];
    part[part.length - 1] = { "один": "одна", "два": "дві" }[last] || last;
    words.push(...part, thousandForm(th));
  }
  return words.concat(belowThousand(n % 1000));
}

const key = w => w.normalize("NFC").toUpperCase().replace(APOS, "");

function tokens(text) {
  text = text.normalize("NFC")
    .replace(/(?<=\p{L})['’ʼ`´‘](?=\p{L})/gu, "")
    .replace(/(?<!\d)\d{1,3}(?:[  ]\d{3})+(?!\d)/g, m => m.replace(/\D/g, ""));
  return text.match(/\d+|\p{L}[\p{L}\p{M}]*/gu) || [];
}

/**
 * Слова, які можна показати дактилем. Літери інших абеток і розділові знаки пропускаються,
 * числа перетворюються на слова.
 * @returns {{ letter: string, word: string, pos: number }[]} pos — місце літери у word
 */
export function toSigns(text) {
  const signs = [];
  for (const token of tokens(text)) {
    const spoken = /^\d+$/.test(token) ? numberToWords(token) : [token];
    for (const word of spoken.map(key)) {
      [...word].forEach((letter, pos) => {
        if (ALPHABET.includes(letter)) signs.push({ letter, word, pos });
      });
    }
  }
  return signs;
}

export const letterSrc = (letter) => `sign/${String(ALPHABET.indexOf(letter)).padStart(2, '0')}.png`;
