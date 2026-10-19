// scripts/test_seo_keywords.js
const fs = require('fs');

const layoutContent = fs.readFileSync('./app/layout.tsx', 'utf8');
const heroContent = fs.readFileSync('./components/AnimatedHero.tsx', 'utf8');
const pageContent = fs.readFileSync('./app/page.tsx', 'utf8');
const pollContent = fs.readFileSync('./components/PublicReactionSection.tsx', 'utf8');

const targetKeywords = [
  "খোলা আছে রাত",
  "বন্ধ হবে",
  "লাইভ",
  "জরুরি হাসপাতাল",
  "ভোট",
  "বিদ্যুৎ",
  "সঠিক সময়ে সঠিক ঠিকানায়",
  "শপিং মল"
];

console.log("=== SEO KEYWORD CONSISTENCY VERIFIER ===");
for (const kw of targetKeywords) {
  const inLayout = layoutContent.includes(kw);
  const inHero = heroContent.includes(kw);
  const inPage = pageContent.includes(kw);
  const inPoll = pollContent.includes(kw);
  console.log(`Keyword [${kw}]: Layout=${inLayout}, Hero=${inHero}, Page=${inPage}, Poll=${inPoll}`);
}
