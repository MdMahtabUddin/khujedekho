// scripts/verify_28_districts.js
import { db } from "../lib/db";

async function test() {
  const businesses = db.getBusinesses();
  console.log('Total businesses in DB:', businesses.length);

  const districts28 = [
    // Dhaka (13)
    "dist-dhaka", "dist-gazipur", "dist-narayanganj", "dist-manikganj", "dist-munshiganj",
    "dist-narsingdi", "dist-tangail", "dist-kishoreganj", "dist-faridpur", "dist-gopalganj",
    "dist-madaripur", "dist-rajbari", "dist-shariatpur",
    // Chattogram (11)
    "dist-chattogram", "dist-coxsbazar", "dist-cumilla", "dist-feni", "dist-brahmanbaria",
    "dist-noakhali", "dist-lakshmipur", "dist-chandpur", "dist-rangamati", "dist-khagrachhari",
    "dist-bandarban",
    // Sylhet (4)
    "dist-sylhet", "dist-moulvibazar", "dist-habiganj", "dist-sunamganj"
  ];

  const counts = {};
  for (const b of businesses) {
    counts[b.districtId] = (counts[b.districtId] || 0) + 1;
  }

  let allPass = true;
  console.log('--- 28 DISTRICTS VERIFICATION (Goal: >= 50 places each) ---');
  for (const dId of districts28) {
    const count = counts[dId] || 0;
    const ok = count >= 50;
    if (!ok) allPass = false;
    console.log(`${dId}: ${count} places ${ok ? '✅ PASS (>=50)' : '❌ FAIL (<50)'}`);
  }

  console.log('----------------------------------------------------');
  console.log('All 28 districts >= 50 places:', allPass);
  process.exit(allPass ? 0 : 1);
}

test().catch(err => {
  console.error(err);
  process.exit(1);
});
