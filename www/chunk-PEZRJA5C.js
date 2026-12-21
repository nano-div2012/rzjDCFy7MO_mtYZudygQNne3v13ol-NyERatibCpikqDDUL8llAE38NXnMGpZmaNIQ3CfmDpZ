// larpblox_v8/chat-filter.js
var blockedChatTerms = /* @__PURE__ */ new Set([
  "nigger",
  "niggers",
  "nigga",
  "niggas",
  "chink",
  "chinks",
  "gook",
  "gooks",
  "spic",
  "spics",
  "coon",
  "coons",
  "kike",
  "kikes",
  "wetback",
  "wetbacks",
  "beaner",
  "beaners",
  "raghead",
  "ragheads",
  "towelhead",
  "towelheads",
  "paki",
  "pakis",
  "wop",
  "dago",
  "dagos",
  "bitch",
  "bitches",
  "bitchs",
  "cunt",
  "cunts",
  "slut",
  "sluts",
  "whore",
  "whores",
  "faggot",
  "faggots",
  "dyke",
  "dykes",
  "tranny",
  "trannies",
  "fuck",
  "fucks",
  "fucked",
  "fucking",
  "shit",
  "shits",
  "shitty",
  "bullshit",
  "dictatorism",
  "dictator",
  "dictators",
  "dictatorial",
  "dictatorship",
  "dictatorships",
  "fascism",
  "fascist",
  "fascists",
  "nazism",
  "nazi",
  "nazis",
  "heilhitler",
  "adolfhitler",
  "hitler",
  "josephstalin",
  "stalinism",
  "stalinist",
  "stalin",
  "benitomussolini",
  "mussolini",
  "maozedong",
  "polpot",
  "saddamhussein",
  "kimjongun",
  "muammargaddafi",
  "gaddafi",
  "qaddafi",
  "idiamin",
  "augustopinochet",
  "pinochet",
  "franciscofranco",
  "franco",
  "fidelcastro",
  "castro",
  "lenin",
  "womenbelonginthekitchen",
  "womenareinferior",
  "womenarenotpeople",
  "womenareproperty",
  "suicide",
  "suicides",
  "suicidal",
  "suicidality",
  "selfharm",
  "selfharming",
  "selfinjury",
  "selfinjuries",
  "selfinjurious",
  "selfmutilation",
  "killyourself",
  "killmyself",
  "sewerslide",
  "sewersliding",
  "unalive",
  "unaliving",
  "selfdelete",
  "selfdeletion",
  "kys",
  "kms"
]);
var confusables = Object.freeze({
  \u0430: "a",
  \u0435: "e",
  \u043E: "o",
  \u0440: "p",
  \u0441: "c",
  \u0445: "x",
  \u0443: "y",
  \u0456: "i",
  \u0458: "j",
  \u043A: "k",
  \u043C: "m",
  \u0442: "t",
  \u0432: "b",
  \u043D: "h",
  \u0433: "g",
  "\u0501": "d",
  \u0499: "z",
  \u0566: "q",
  \u0585: "o",
  "\u04CF": "l",
  \u0131: "i",
  \u0257: "d",
  \u04BB: "h",
  \u029D: "j",
  \u0578: "n",
  \u01A1: "o",
  \u057D: "u",
  \u0475: "v",
  \u04B3: "x",
  \u0290: "z",
  \u0282: "s",
  \u0188: "c",
  \u0491: "g",
  \u0434: "d",
  \u0437: "z",
  \u0455: "s",
  \u043F: "n",
  \u043B: "l",
  \u0457: "i",
  \u0451: "e",
  \u049B: "k",
  \u0431: "b",
  \u0436: "zh",
  \u0438: "i",
  \u0439: "i",
  \u0446: "ts",
  \u0447: "ch",
  \u0448: "sh",
  \u0449: "shch",
  \u044A: "h",
  \u044B: "y",
  \u044C: "h",
  \u044D: "e",
  \u044E: "yu",
  \u044F: "ya",
  \u0444: "f",
  \u03B1: "a",
  \u03B5: "e",
  \u03B9: "i",
  \u03BF: "o",
  \u03C1: "p",
  \u03C4: "t",
  \u03BD: "v",
  \u03BA: "k",
  \u03C5: "u",
  "0": "o",
  "1": "i",
  "3": "e",
  "4": "a",
  "5": "s",
  "7": "t",
  "@": "a",
  "$": "s",
  "!": "i"
});
var extraLookalikeGroups = {
  a: "\u0251\u03B1\u13AA",
  b: "\u03B2\u042C",
  c: "\u03F2\u217D",
  d: "\u0501\u217E",
  e: "\u0454\u03B5\u03F5",
  f: "\u03DD\u0493",
  g: "\u0261\u0262",
  h: "\u0570\u0266",
  i: "\u0269\u026A\u0131",
  j: "\u03F3",
  k: "\u03F0\u1D0B",
  l: "\u217C\u026B",
  m: "\u1E43\u043C",
  n: "\u0274\u043F",
  o: "\xF8\u0275\u04E9",
  p: "\u03F1\u1D18",
  q: "\u04A9",
  r: "\u0433\u1D26",
  s: "\u03C3\u03C2\u03F2",
  t: "\u03C4\u1D1B",
  u: "\u028B",
  v: "\u0475",
  w: "\u03C9\u051D",
  x: "\u03C7\u04B3",
  y: "\u03B3\u04AF",
  z: "\u03B6"
};
var expandedConfusables = { ...confusables };
for (const [letter, glyphs] of Object.entries(extraLookalikeGroups)) {
  for (const glyph of glyphs) expandedConfusables[glyph] ||= letter;
}
function maskChatTerms(value) {
  const source = String(value);
  let compact = "";
  const sourceRanges = [];
  for (let offset = 0; offset < source.length; ) {
    const start = offset;
    const character = String.fromCodePoint(source.codePointAt(offset));
    offset += character.length;
    const normalized = character.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "");
    for (const unit of normalized) {
      const mapped = expandedConfusables[unit] || unit;
      for (const letter of mapped) if (/[a-z0-9]/.test(letter)) {
        compact += letter;
        sourceRanges.push([start, offset]);
      }
    }
  }
  const maskedOffsets = /* @__PURE__ */ new Set();
  for (const term of blockedChatTerms) {
    const pattern = new RegExp(term.split("").map((letter) => `${letter}+`).join(""), "g");
    for (const match of compact.matchAll(pattern)) {
      const from = match.index;
      const first = sourceRanges[from][0];
      const last = sourceRanges[from + match[0].length - 1][1];
      const before = first ? String.fromCodePoint(source.codePointAt(first - 1)) : "";
      const after = last < source.length ? String.fromCodePoint(source.codePointAt(last)) : "";
      if (!/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after)) {
        for (let index = from; index < from + match[0].length; index++) maskedOffsets.add(sourceRanges[index][0]);
      }
    }
  }
  let result = "";
  for (let offset = 0; offset < source.length; ) {
    const character = String.fromCodePoint(source.codePointAt(offset));
    result += maskedOffsets.has(offset) ? "#" : character;
    offset += character.length;
  }
  return result;
}

export {
  maskChatTerms
};
