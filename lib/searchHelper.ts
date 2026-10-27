// lib/searchHelper.ts - Multi-Script Fuzzy Search (Bangla + English + Banglish)
export interface SearchIntent {
  cleanQuery: string;
  wantsOpen?: boolean;
  wantsClosed?: boolean;
  expandedTokens: string[];
}

// Common bilingual & Banglish entity synonyms
const COMMON_SYNONYMS: Record<string, string[]> = {
  basundhara: ["bashundhara", "বসুন্ধরা", "সিটি", "city", "mall"],
  bashundhara: ["basundhara", "বসুন্ধরা", "সিটি", "city", "mall"],
  bosundhara: ["bashundhara", "বসুন্ধরা", "সিটি"],
  newmarket: ["new market", "নিউ মার্কেট", "নিউমার্কেট"],
  "new market": ["newmarket", "নিউ মার্কেট", "নিউমার্কেট"],
  jamuna: ["jamuna", "যমুনা", "future", "park", "ফিউচার"],
  mouchak: ["mouchak", "মৌচাক"],
  anarkali: ["anarkali", "আনারকলি"],
  farmgate: ["farmgate", "ফার্মগেট"],
  dhanmondi: ["dhanmondi", "danmondi", "ধানমন্ডি"],
  danmondi: ["dhanmondi", "ধানমন্ডি"],
  uttara: ["uttara", "উত্তরা"],
  mirpur: ["mirpur", "মিরপুর"],
  gulshan: ["gulshan", "gulsan", "গুলশান"],
  gulsan: ["gulshan", "গুলশান"],
  banani: ["banani", "বনানী"],
  motijheel: ["motijheel", "motijhil", "মতিঝিল"],
  chawkbazar: ["chawkbazar", "চকবাজার"],
  sadarghat: ["sadarghat", "সদরঘাট"],
  islampur: ["islampur", "ইসলামপুর"],
  hospital: ["haspatal", "হাসপাতাল", "hospital", "clinic", "মেডিকেল", "medical"],
  haspatal: ["hospital", "হাসপাতাল", "মেডিকেল"],
  pharmacy: ["pharmacy", "ফার্মেসি", "ঔষধ", "medicine", "med", "drug"],
  farmacy: ["pharmacy", "ফার্মেসি", "ঔষধ"],
  dmch: ["dhaka medical", "ঢাকা মেডিকেল", "dmch"],
  evercare: ["evercare", "এভারকেয়ার", "apollo"],
  square: ["square", "স্কয়ার", "হাসপাতাল"],
  labaid: ["labaid", "ল্যাবএইড"],
  birdem: ["birdem", "বারডেম"],
  police: ["police", "থানা", "পুলিশ", "thana", "phari"],
  thana: ["police", "থানা", "পুলিশ"],
  fire: ["fire", "ফায়ার", "দমকল", "service"],
  ambulance: ["ambulance", "অ্যাম্বুলেন্স"],
  blood: ["blood", "রক্ত", "রক্তদাতা"],
  market: ["market", "মার্কেট", "বাজার", "bazaar", "bazar", "মল", "mall"],
  bazar: ["market", "মার্কেট", "বাজার", "bazaar"],
  mall: ["mall", "মল", "মার্কেট", "market"],
  chattogram: ["chattogram", "chittagong", "ctg", "চট্টগ্রাম"],
  chittagong: ["chattogram", "চট্টগ্রাম", "ctg"],
  ctg: ["chattogram", "চট্টগ্রাম"],
  sylhet: ["sylhet", "সিলেট"],
  rajshahi: ["rajshahi", "রাজশাহী"],
  khulna: ["khulna", "খুলনা"],
  barishal: ["barishal", "barisal", "বরিশাল"],
  barisal: ["barishal", "বরিশাল"],
  rangpur: ["rangpur", "রংপুর"],
  mymensingh: ["mymensingh", "ময়মনসিংহ"],
  cumilla: ["cumilla", "comilla", "কুমিল্লা"],
  comilla: ["cumilla", "কুমিল্লা"],
  cox: ["cox", "cox's", "bazar", "কক্সবাজার"],
  coxsbazar: ["cox's bazar", "কক্সবাজার"],
  metro: ["metro", "metrorail", "মেট্রোরেল", "mrt"],
  bus: ["bus", "বাস", "counter", "কাউন্টার"],
  train: ["train", "ট্রেন", "রেল", "রেলওয়ে", "railway"],
  launch: ["launch", "লঞ্চ", "স্টিমার"],
  "japan garden": ["জাপান গার্ডেন", "মোহাম্মদপুর", "japan garden", "tokyo square"],
  "japangarden": ["জাপান গার্ডেন", "মোহাম্মদপুর", "japan garden"],
  mohammadpur: ["mohammadpur", "মোহাম্মদপুর", "mohammodpur", "tajmahal"],
  mohammodpur: ["mohammadpur", "মোহাম্মদপুর"],
  badda: ["badda", "বাড্ডা", "merul", "middle badda"],
  rampura: ["rampura", "রামপুরা", "banasree", "বনশ্রী"],
  banasree: ["banasree", "বনশ্রী", "rampura"],
  khilgaon: ["khilgaon", "খিলগাঁও", "taltola"],
  malibagh: ["malibagh", "মালিবাগ", "mouchak", "choudhurypara"],
  shantinagar: ["shantinagar", "শান্তিনগর"],
  paltan: ["paltan", "পল্টন", "purana paltan", "bijoynagar"],
  jigatola: ["jigatola", "জিগাতলা"],
  lalbagh: ["lalbagh", "লালবাগ", "fort"],
  olddhaka: ["old dhaka", "পুরান ঢাকা", "puran dhaka"],
  "puran dhaka": ["old dhaka", "পুরান ঢাকা"],
  wari: ["wari", "ওয়ারী"],
  jatrabari: ["jatrabari", "যাত্রাবাড়ী", "sayedabad", "সায়েদাবাদ"],
  sayedabad: ["sayedabad", "সায়েদাবাদ", "jatrabari"],
  savar: ["savar", "সাভার", "epz", "dhaka epz"],
  gazipur: ["gazipur", "গাজীপুর", "chourasta", "chou rasta"],
  narayanganj: ["narayanganj", "নারায়ণগঞ্জ", "chashara"],
  icu: ["icu", "আইসিইউ", "ccu", "nicu", "জরুরি", "hospital"],
  nicu: ["nicu", "এনআইসিইউ", "শিশু", "hospital"],
  oxygen: ["oxygen", "অক্সিজেন", "cylinder", "সিলিন্ডার"],
  doctor: ["doctor", "ডাক্তার", "চিকিৎসক", "mbbs", "specialist"],
};

// Normalize Banglish phonetic variations (e.g. 'sh' -> 's', 'ee' -> 'i', etc.)
export function normalizeBanglish(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/sh/g, "s")
    .replace(/kh/g, "k")
    .replace(/ch/g, "c")
    .replace(/th/g, "t")
    .replace(/ph/g, "f")
    .replace(/bh/g, "b")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/aa/g, "a")
    .replace(/z/g, "j")
    .replace(/y/g, "i")
    .replace(/[^a-z0-9\u0980-\u09FF\s]/g, ""); // Keep alphanumeric and Bengali chars
}

// Levenshtein distance for fuzzy character matching
export function levenshteinDistance(a: string, b: string): number {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

// Fuzzy similarity score (0.0 to 1.0)
export function fuzzySimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();
  if (s1 === s2) return 1.0;
  if (s1.includes(s2) || s2.includes(s1)) return 0.9;

  const maxLen = Math.max(s1.length, s2.length);
  if (maxLen === 0) return 1.0;

  const dist = levenshteinDistance(s1, s2);
  return 1 - dist / maxLen;
}

// Analyze query to extract intent, expanded search synonyms, and clean words
export function parseMultiScriptQuery(rawQuery: string): SearchIntent {
  const trimmed = (rawQuery || "").trim().toLowerCase();
  if (!trimmed) {
    return { cleanQuery: "", expandedTokens: [] };
  }

  const rawWords = trimmed.split(/\s+/);
  const cleanWords: string[] = [];
  let wantsOpen: boolean | undefined = undefined;
  let wantsClosed: boolean | undefined = undefined;

  // Intent words in Banglish / Bangla
  const openKeywords = new Set(["khola", "open", "kholache", "খোলা", "sokol", "chalu"]);
  const closeKeywords = new Set(["bondho", "closed", "bondh", "বন্ধ", "chuti"]);
  const stopWords = new Set([
    "er",
    "theke",
    "kobe",
    "ki",
    "ajke",
    "aj",
    "today",
    "now",
    "ekhon",
    "somoy",
    "time",
    "schedule",
    "shedule",
    "address",
    "thikana",
    "details",
    "koitay",
    "kothay",
  ]);

  for (const w of rawWords) {
    if (openKeywords.has(w)) {
      wantsOpen = true;
    } else if (closeKeywords.has(w)) {
      wantsClosed = true;
    } else if (!stopWords.has(w)) {
      cleanWords.push(w);
    }
  }

  const cleanQuery = cleanWords.join(" ") || trimmed;
  const tokenSet = new Set<string>();

  // Add original query and words
  tokenSet.add(cleanQuery);
  cleanWords.forEach((w) => tokenSet.add(w));

  // Add synonym expansions
  cleanWords.forEach((word) => {
    if (COMMON_SYNONYMS[word]) {
      COMMON_SYNONYMS[word].forEach((syn) => tokenSet.add(syn));
    }
    // Also check normalized Banglish key
    const norm = normalizeBanglish(word);
    if (norm !== word && COMMON_SYNONYMS[norm]) {
      COMMON_SYNONYMS[norm].forEach((syn) => tokenSet.add(syn));
    }
  });

  return {
    cleanQuery,
    wantsOpen,
    wantsClosed,
    expandedTokens: Array.from(tokenSet),
  };
}

// Check if a business matches the multi-script query
export function matchesMultiScript(
  textToSearch: string,
  intent: SearchIntent
): boolean {
  if (!intent.cleanQuery) return true;

  const targetLower = textToSearch.toLowerCase();
  const targetNorm = normalizeBanglish(targetLower);

  // 1. Direct substring match with any expanded token
  for (const token of intent.expandedTokens) {
    if (token.length >= 2 && targetLower.includes(token.toLowerCase())) {
      return true;
    }
    const tokenNorm = normalizeBanglish(token);
    if (tokenNorm.length >= 2 && targetNorm.includes(tokenNorm)) {
      return true;
    }
  }

  // 2. Word-by-word fuzzy match (for misspellings like 'bashundara' or 'bosundhora')
  const targetTokens = targetNorm.split(/\s+/);
  for (const token of intent.expandedTokens) {
    const normToken = normalizeBanglish(token);
    if (normToken.length < 3) continue;

    for (const tToken of targetTokens) {
      if (tToken.length < 3) continue;
      if (fuzzySimilarity(normToken, tToken) >= 0.78) {
        return true;
      }
    }
  }

  return false;
}
