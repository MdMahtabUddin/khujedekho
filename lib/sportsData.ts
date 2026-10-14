// lib/sportsData.ts - Live Sports Engine for Bangladesh (Cricket & Football)
// Covers:
// 1. Bangladesh National Cricket Team (ODI, T20, Test)
// 2. Bangladesh Premier League (BPL), ICC Events & IPL
// 3. Bangladesh National Football Team & BPL Football
// 4. English Premier League (EPL) & UEFA Champions League

export interface CricketMatch {
  id: string;
  tournamentBn: string;
  tournamentEn: string;
  matchType: "T20I" | "ODI" | "Test" | "BPL" | "IPL";
  status: "LIVE" | "UPCOMING" | "RECENT";
  statusNoteBn: string;
  statusNoteEn: string;
  venueBn: string;
  venueEn: string;
  startTime: string; // BST time
  date: string;
  team1: {
    nameBn: string;
    nameEn: string;
    shortName: string;
    flag: string;
    score?: string; // e.g. "178/4"
    overs?: string; // e.g. "18.3"
  };
  team2: {
    nameBn: string;
    nameEn: string;
    shortName: string;
    flag: string;
    score?: string;
    overs?: string;
  };
  currentInnings?: number;
  liveDetails?: {
    battingTeam: string;
    batter1?: { nameBn: string; runs: number; balls: number; fours: number; sixes: number; isStriker: boolean };
    batter2?: { nameBn: string; runs: number; balls: number; fours: number; sixes: number; isStriker: boolean };
    bowler?: { nameBn: string; overs: string; maidens: number; runs: number; wickets: number };
    currentRunRate: string;
    requiredRunRate?: string;
    recentBalls: string[]; // e.g. ["1", "4", "0", "W", "2", "6"]
    equationBn?: string; // e.g. "জয়ের জন্য দরকার ১২ বলে ১৪ রান"
  };
  resultBn?: string;
  playerOfTheMatchBn?: string;
}

export interface FootballMatch {
  id: string;
  tournamentBn: string;
  tournamentEn: string;
  status: "LIVE" | "UPCOMING" | "RECENT";
  statusNoteBn: string;
  statusNoteEn: string;
  minute?: string; // e.g. "74'" or "FT"
  venueBn: string;
  venueEn: string;
  startTime: string;
  date: string;
  team1: {
    nameBn: string;
    nameEn: string;
    shortName: string;
    flag: string;
    goals?: number;
  };
  team2: {
    nameBn: string;
    nameEn: string;
    shortName: string;
    flag: string;
    goals?: number;
  };
  scorersBn?: string[];
  possession?: { team1: number; team2: number };
}

export interface SportsDataPayload {
  lastUpdated: string;
  liveCricket: CricketMatch[];
  upcomingCricket: CricketMatch[];
  recentCricket: CricketMatch[];
  liveFootball: FootballMatch[];
  upcomingFootball: FootballMatch[];
  recentFootball: FootballMatch[];
  bplPointsTable: {
    teamBn: string;
    played: number;
    won: number;
    lost: number;
    nrr: string;
    points: number;
  }[];
}

export const sampleCricketMatches: CricketMatch[] = [
  // 1. LIVE MATCH: Bangladesh vs Sri Lanka T20
  {
    id: "cric-live-1",
    tournamentBn: "দ্বিপাক্ষিক টি-টোয়েন্টি সিরিজ ২০২৬",
    tournamentEn: "Bilateral T20I Series 2026",
    matchType: "T20I",
    status: "LIVE",
    statusNoteBn: "বাংলাদেশ ফিল্ডিং করছে • শ্রীলঙ্কার দ্বিতীয় ইনিংস চলমান",
    statusNoteEn: "Sri Lanka batting in 2nd innings",
    venueBn: "শের-ই-বাংলা জাতীয় ক্রিকেট স্টেডিয়াম, মিরপুর, ঢাকা",
    venueEn: "Sher-e-Bangla National Cricket Stadium, Mirpur, Dhaka",
    startTime: "সন্ধ্যা ৬:৩০",
    date: "আজ",
    team1: {
      nameBn: "বাংলাদেশ",
      nameEn: "Bangladesh",
      shortName: "BAN",
      flag: "🇧🇩",
      score: "১৮২/৫",
      overs: "২০.০",
    },
    team2: {
      nameBn: "শ্রীলঙ্কা",
      nameEn: "Sri Lanka",
      shortName: "SL",
      flag: "🇱🇰",
      score: "১৫৪/৪",
      overs: "১৬.৪",
    },
    currentInnings: 2,
    liveDetails: {
      battingTeam: "শ্রীলঙ্কা",
      batter1: { nameBn: "কুশল মেন্ডিস", runs: 58, balls: 38, fours: 5, sixes: 2, isStriker: true },
      batter2: { nameBn: "দাসুন শানাকা", runs: 24, balls: 14, fours: 2, sixes: 1, isStriker: false },
      bowler: { nameBn: "মুস্তাফিজুর রহমান", overs: "৩.৪", maidens: 0, runs: 26, wickets: 2 },
      currentRunRate: "৯.২৪",
      requiredRunRate: "৮.৭০",
      recentBalls: ["1", "4", "0", "W", "2", "6"],
      equationBn: "শ্রীলঙ্কার জয়ের জন্য প্রয়োজন ২০ বলে ২৯ রান (টার্গেট ১৮৩)",
    },
  },
  // 2. LIVE BPL: Fortune Barishal vs Comilla Victorians
  {
    id: "cric-live-2",
    tournamentBn: "বাংলাদেশ প্রিমিয়ার লিগ (BPL)",
    tournamentEn: "Bangladesh Premier League (BPL)",
    matchType: "BPL",
    status: "LIVE",
    statusNoteBn: "ফরচুন বরিশাল ব্যাট করছে • ১ম ইনিংস",
    statusNoteEn: "Fortune Barishal batting 1st innings",
    venueBn: "জহুর আহমেদ চৌধুরী স্টেডিয়াম, চট্টগ্রাম",
    venueEn: "Zahur Ahmed Chowdhury Stadium, Chattogram",
    startTime: "দুপুর ১:৩০",
    date: "আজ",
    team1: {
      nameBn: "ফরচুন বরিশাল",
      nameEn: "Fortune Barishal",
      shortName: "FBA",
      flag: "🏏",
      score: "১১৯/৩",
      overs: "১৩.২",
    },
    team2: {
      nameBn: "কুমিল্লা ভিক্টোরিয়ান্স",
      nameEn: "Comilla Victorians",
      shortName: "COV",
      flag: "🏆",
    },
    currentInnings: 1,
    liveDetails: {
      battingTeam: "ফরচুন বরিশাল",
      batter1: { nameBn: "তামিম ইকবাল", runs: 46, balls: 34, fours: 4, sixes: 2, isStriker: true },
      batter2: { nameBn: "মুশফিকুর রহিম", runs: 18, balls: 12, fours: 1, sixes: 0, isStriker: false },
      bowler: { nameBn: "তানভীর ইসলাম", overs: "২.২", maidens: 0, runs: 15, wickets: 1 },
      currentRunRate: "৮.৯২",
      recentBalls: ["1", "1", "4", "0", "2", "1"],
      equationBn: "ফরচুন বরিশাল প্রথম ইনিংসে দ্রুত রান তুলছে",
    },
  },
  // 3. UPCOMING MATCH: Bangladesh vs India ODI
  {
    id: "cric-up-1",
    tournamentBn: "এশিয়া কাপ ওয়ানডে চ্যাম্পিয়নশিপ",
    tournamentEn: "Asia Cup ODI Championship",
    matchType: "ODI",
    status: "UPCOMING",
    statusNoteBn: "আগামীকাল দুপুর ২:০০ টায় শুরু",
    statusNoteEn: "Starts Tomorrow at 2:00 PM BST",
    venueBn: "সিলেট আন্তর্জাতিক ক্রিকেট স্টেডিয়াম, সিলেট",
    venueEn: "Sylhet International Cricket Stadium, Sylhet",
    startTime: "দুপুর ২:০০",
    date: "আগামীকাল",
    team1: {
      nameBn: "বাংলাদেশ",
      nameEn: "Bangladesh",
      shortName: "BAN",
      flag: "🇧🇩",
    },
    team2: {
      nameBn: "ভারত",
      nameEn: "India",
      shortName: "IND",
      flag: "🇮🇳",
    },
  },
  // 4. RECENT MATCH: Bangladesh vs New Zealand Test
  {
    id: "cric-rec-1",
    tournamentBn: "আইসিসি বিশ্ব টেস্ট চ্যাম্পিয়নশিপ",
    tournamentEn: "ICC World Test Championship",
    matchType: "Test",
    status: "RECENT",
    statusNoteBn: "বাংলাদেশ ১৫০ রানে জয়ী",
    statusNoteEn: "Bangladesh won by 150 runs",
    venueBn: "সিলেট আন্তর্জাতিক ক্রিকেট স্টেডিয়াম, সিলেট",
    venueEn: "Sylhet International Cricket Stadium, Sylhet",
    startTime: "সমাপ্ত",
    date: "গত রবিবার",
    team1: {
      nameBn: "বাংলাদেশ",
      nameEn: "Bangladesh",
      shortName: "BAN",
      flag: "🇧🇩",
      score: "৩১০ ও ৩৩৮",
    },
    team2: {
      nameBn: "নিউজিল্যান্ড",
      nameEn: "New Zealand",
      shortName: "NZ",
      flag: "🇳🇿",
      score: "৩১৭ ও ১৮১",
    },
    resultBn: "বাংলাদেশ ঐতিহাসিক টেস্ট ম্যাচে ১৫০ রানে বিজয়ী হয়েছে।",
    playerOfTheMatchBn: "তাইজুল ইসলাম (১০ উইকেট)",
  },
];

export const sampleFootballMatches: FootballMatch[] = [
  // 1. LIVE: Bangladesh vs Maldives Football
  {
    id: "fb-live-1",
    tournamentBn: "ফিফা আন্তর্জাতিক প্রীতি ম্যাচ",
    tournamentEn: "FIFA International Friendly",
    status: "LIVE",
    statusNoteBn: "দ্বিতীয় হাফ চলমান • জমে উঠেছে ম্যাচ",
    statusNoteEn: "2nd Half in progress",
    minute: "৬৮'",
    venueBn: "বসুন্ধরা কিংস এরিনা, ঢাকা",
    venueEn: "Bashundhara Kings Arena, Dhaka",
    startTime: "রাত ৮:০০",
    date: "আজ",
    team1: {
      nameBn: "বাংলাদেশ",
      nameEn: "Bangladesh",
      shortName: "BAN",
      flag: "🇧🇩",
      goals: 2,
    },
    team2: {
      nameBn: "মালদ্বীপ",
      nameEn: "Maldives",
      shortName: "MDV",
      flag: "🇲🇻",
      goals: 1,
    },
    scorersBn: ["রাকিব হোসেন (২৩')", "শেখ মোরসালিন (৫৪')", "আলি ফাসির (৬১')"],
    possession: { team1: 58, team2: 42 },
  },
  // 2. LIVE EPL: Arsenal vs Manchester City
  {
    id: "fb-live-2",
    tournamentBn: "ইংলিশ প্রিমিয়ার লিগ (EPL)",
    tournamentEn: "English Premier League (EPL)",
    status: "LIVE",
    statusNoteBn: "১ম হাফ চলছে",
    statusNoteEn: "1st Half underway",
    minute: "৩৭'",
    venueBn: "এমিরেটস স্টেডিয়াম, লন্ডন",
    venueEn: "Emirates Stadium, London",
    startTime: "রাত ৯:৩০",
    date: "আজ",
    team1: {
      nameBn: "আর্সেনাল",
      nameEn: "Arsenal",
      shortName: "ARS",
      flag: "🔴",
      goals: 1,
    },
    team2: {
      nameBn: "ম্যানচেস্টার সিটি",
      nameEn: "Man City",
      shortName: "MCI",
      flag: "🔵",
      goals: 1,
    },
    scorersBn: ["বুকায়ো সাকা (১২')", "আর্লিং হালান্ড (২৯')"],
    possession: { team1: 49, team2: 51 },
  },
  // 3. UPCOMING: Real Madrid vs Bayern Munich (UCL)
  {
    id: "fb-up-1",
    tournamentBn: "উয়েফা চ্যাম্পিয়ন্স লিগ (UCL)",
    tournamentEn: "UEFA Champions League (UCL)",
    status: "UPCOMING",
    statusNoteBn: "আজ রাত ১:০০ টায় শুরু",
    statusNoteEn: "Starts tonight at 1:00 AM BST",
    venueBn: "সান্তিয়াগো বার্নাব্যু, মাদ্রিদ",
    venueEn: "Santiago Bernabeu, Madrid",
    startTime: "রাত ১:০০",
    date: "আজ রাত",
    team1: {
      nameBn: "রিয়াল মাদ্রিদ",
      nameEn: "Real Madrid",
      shortName: "RMA",
      flag: "⚪",
    },
    team2: {
      nameBn: "বায়ার্ন মিউনিখ",
      nameEn: "Bayern Munich",
      shortName: "BAY",
      flag: "🔴",
    },
  },
  // 4. RECENT: Bangladesh Kings vs Mohun Bagan AFC
  {
    id: "fb-rec-1",
    tournamentBn: "এএফসি চ্যালেঞ্জ লিগ (AFC)",
    tournamentEn: "AFC Challenge League",
    status: "RECENT",
    statusNoteBn: "বসুন্ধরা কিংস জয়ী",
    statusNoteEn: "Bashundhara Kings won",
    minute: "FT",
    venueBn: "বসুন্ধরা কিংস এরিনা, ঢাকা",
    venueEn: "Bashundhara Kings Arena, Dhaka",
    startTime: "সমাপ্ত",
    date: "গতকাল",
    team1: {
      nameBn: "বসুন্ধরা কিংস",
      nameEn: "Bashundhara Kings",
      shortName: "KINGS",
      flag: "👑",
      goals: 2,
    },
    team2: {
      nameBn: "মোহনবাগান",
      nameEn: "Mohun Bagan",
      shortName: "MB",
      flag: "🟢",
      goals: 1,
    },
    scorersBn: ["রবিনহো (৩৪')", "ডরিয়েলটন (৭৯')", "লিস্টন কোলাসো (৮৮')"],
  },
];

export const sampleBplPointsTable = [
  { teamBn: "ফরচুন বরিশাল", played: 10, won: 8, lost: 2, nrr: "+0.842", points: 16 },
  { teamBn: "কুমিল্লা ভিক্টোরিয়ান্স", played: 10, won: 7, lost: 3, nrr: "+0.612", points: 14 },
  { teamBn: "রংপুর রাইডার্স", played: 10, won: 6, lost: 4, nrr: "+0.315", points: 12 },
  { teamBn: "সিলেট স্ট্রাইকার্স", played: 10, won: 5, lost: 5, nrr: "-0.110", points: 10 },
  { teamBn: "খুলনা টাইগার্স", played: 10, won: 4, lost: 6, nrr: "-0.245", points: 8 },
  { teamBn: "ঢাকা ডমিনেটর্স", played: 10, won: 3, lost: 7, nrr: "-0.540", points: 6 },
  { teamBn: "চট্টগ্রাম চ্যালেঞ্জার্স", played: 10, won: 2, lost: 8, nrr: "-0.880", points: 4 },
];

export function getSportsData(): SportsDataPayload {
  return {
    lastUpdated: new Date().toISOString(),
    liveCricket: sampleCricketMatches.filter((m) => m.status === "LIVE"),
    upcomingCricket: sampleCricketMatches.filter((m) => m.status === "UPCOMING"),
    recentCricket: sampleCricketMatches.filter((m) => m.status === "RECENT"),
    liveFootball: sampleFootballMatches.filter((m) => m.status === "LIVE"),
    upcomingFootball: sampleFootballMatches.filter((m) => m.status === "UPCOMING"),
    recentFootball: sampleFootballMatches.filter((m) => m.status === "RECENT"),
    bplPointsTable: sampleBplPointsTable,
  };
}
