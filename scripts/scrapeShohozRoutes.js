const fs = require('fs');

const base = "https://webapi.shohoz.com/v1.0/web";

const majorCityPairs = [
  // Dhaka to major destinations
  { from: "Dhaka", to: "Chittagong", fromBn: "ঢাকা", toBn: "চট্টগ্রাম" },
  { from: "Dhaka", to: "Cox's Bazar", fromBn: "ঢাকা", toBn: "কক্সবাজার" },
  { from: "Dhaka", to: "Sylhet", fromBn: "ঢাকা", toBn: "সিলেট" },
  { from: "Dhaka", to: "Rajshahi", fromBn: "ঢাকা", toBn: "রাজশাহী" },
  { from: "Dhaka", to: "Khulna", fromBn: "ঢাকা", toBn: "খুলনা" },
  { from: "Dhaka", to: "Barisal", fromBn: "ঢাকা", toBn: "বরিশাল" },
  { from: "Dhaka", to: "Rangpur", fromBn: "ঢাকা", toBn: "রংপুর" },
  { from: "Dhaka", to: "Bogura", fromBn: "ঢাকা", toBn: "বগুড়া" },
  { from: "Dhaka", to: "Jessore", fromBn: "ঢাকা", toBn: "যশোর" },
  { from: "Dhaka", to: "Kushtia", fromBn: "ঢাকা", toBn: "কুষ্টিয়া" },
  { from: "Dhaka", to: "Dinajpur", fromBn: "ঢাকা", toBn: "দিনাজপুর" },
  { from: "Dhaka", to: "Benapole", fromBn: "ঢাকা", toBn: "বেনাপোল" },
  { from: "Dhaka", to: "Feni", fromBn: "ঢাকা", toBn: "ফেনী" },
  { from: "Dhaka", to: "Cumilla", fromBn: "ঢাকা", toBn: "কুমিল্লা" },
  { from: "Dhaka", to: "Mymensingh", fromBn: "ঢাকা", toBn: "ময়মনসিংহ" },
  { from: "Dhaka", to: "Panchagarh", fromBn: "ঢাকা", toBn: "পঞ্চগড়" },
  { from: "Dhaka", to: "Sreemangal", fromBn: "ঢাকা", toBn: "শ্রীমঙ্গল" },
  { from: "Dhaka", to: "Kuakata", fromBn: "ঢাকা", toBn: "কুয়াকাটা" },
  { from: "Dhaka", to: "Bandarban", fromBn: "ঢাকা", toBn: "বান্দরবান" },
  { from: "Dhaka", to: "Satkhira", fromBn: "ঢাকা", toBn: "সাতক্ষীরা" },
  { from: "Dhaka", to: "Pabna", fromBn: "ঢাকা", toBn: "পাবনা" },
  { from: "Dhaka", to: "Tangail", fromBn: "ঢাকা", toBn: "টাঙ্গাইল" },
  { from: "Dhaka", to: "Natore", fromBn: "ঢাকা", toBn: "নাটোর" },
  { from: "Dhaka", to: "Sirajganj", fromBn: "ঢাকা", toBn: "সিরাজগঞ্জ" },
  { from: "Dhaka", to: "Barguna", fromBn: "ঢাকা", toBn: "বরগুনা" },
  { from: "Dhaka", to: "Patuakhali", fromBn: "ঢাকা", toBn: "পটুয়াখালী" },
  { from: "Dhaka", to: "Faridpur", fromBn: "ঢাকা", toBn: "ফরিদপুর" },
  { from: "Dhaka", to: "Gopalganj", fromBn: "ঢাকা", toBn: "গোপালগঞ্জ" },
  { from: "Dhaka", to: "Meherpur", fromBn: "ঢাকা", toBn: "মেহেরপুর" },
  { from: "Dhaka", to: "Chuadanga", fromBn: "ঢাকা", toBn: "চুয়াডাঙ্গা" },
  { from: "Dhaka", to: "Gaibandha", fromBn: "ঢাকা", toBn: "গাইবান্ধা" },
  { from: "Dhaka", to: "Kurigram", fromBn: "ঢাকা", toBn: "কুড়িগ্রাম" },
  { from: "Dhaka", to: "Nilphamari", fromBn: "ঢাকা", toBn: "নীলফামারী" },
  { from: "Dhaka", to: "Thakurgaon", fromBn: "ঢাকা", toBn: "ঠাকুরগাঁও" },
  { from: "Dhaka", to: "Chapainawabganj", fromBn: "ঢাকা", toBn: "চাঁপাইনবাবগঞ্জ" },
  { from: "Dhaka", to: "Teknaf", fromBn: "ঢাকা", toBn: "টেকনাফ" },

  // Major Return Routes
  { from: "Chittagong", to: "Dhaka", fromBn: "চট্টগ্রাম", toBn: "ঢাকা" },
  { from: "Cox's Bazar", to: "Dhaka", fromBn: "কক্সবাজার", toBn: "ঢাকা" },
  { from: "Sylhet", to: "Dhaka", fromBn: "সিলেট", toBn: "ঢাকা" },
  { from: "Rajshahi", to: "Dhaka", fromBn: "রাজশাহী", toBn: "ঢাকা" },
  { from: "Khulna", to: "Dhaka", fromBn: "খুলনা", toBn: "ঢাকা" },
  { from: "Barisal", to: "Dhaka", fromBn: "বরিশাল", toBn: "ঢাকা" },
  { from: "Rangpur", to: "Dhaka", fromBn: "রংপুর", toBn: "ঢাকা" },
  { from: "Bogura", to: "Dhaka", fromBn: "বগুড়া", toBn: "ঢাকা" },
  { from: "Benapole", to: "Dhaka", fromBn: "বেনাপোল", toBn: "ঢাকা" },
  { from: "Jessore", to: "Dhaka", fromBn: "যশোর", toBn: "ঢাকা" },

  // Cross Country & Inter-Divisional Routes
  { from: "Chittagong", to: "Cox's Bazar", fromBn: "চট্টগ্রাম", toBn: "কক্সবাজার" },
  { from: "Chittagong", to: "Sylhet", fromBn: "চট্টগ্রাম", toBn: "সিলেট" },
  { from: "Chittagong", to: "Rajshahi", fromBn: "চট্টগ্রাম", toBn: "রাজশাহী" },
  { from: "Sylhet", to: "Chittagong", fromBn: "সিলেট", toBn: "চট্টগ্রাম" },
  { from: "Cox's Bazar", to: "Chittagong", fromBn: "কক্সবাজার", toBn: "চট্টগ্রাম" }
];

async function runScrape() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dateStr = `${d.getDate()}-${months[d.getMonth()]}-${d.getFullYear()}`;
  console.log("Starting Shohoz scraping for date:", dateStr);

  const scrapedRoutes = [];
  const operatorsMap = new Map();

  for (const pair of majorCityPairs) {
    try {
      const url = `${base}/booking/bus/search-trips?from_city=${encodeURIComponent(pair.from)}&to_city=${encodeURIComponent(pair.to)}&date_of_journey=${dateStr}`;
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "application/json"
        }
      });
      if (!res.ok) {
        console.log(`Failed for ${pair.from} -> ${pair.to}: ${res.status}`);
        continue;
      }
      const json = await res.json();
      const tripsList = json.data?.trips?.list || [];
      const total = json.data?.trips?.total || tripsList.length;

      console.log(`Scraped ${pair.from} -> ${pair.to}: ${total} trips`);

      if (tripsList.length > 0) {
        // Collect operators
        const routeOperators = new Set();
        let minFare = Infinity;
        let maxFare = 0;
        const schedules = [];

        for (const t of tripsList) {
          const opName = (t.company_name || "").trim();
          if (opName) {
            routeOperators.add(opName);
            if (!operatorsMap.has(opName)) {
              operatorsMap.set(opName, {
                id: t.company_id,
                name: opName,
                logoUrl: t.company_logo_url || null,
                routesCount: 0,
                tripTypes: new Set(),
                routes: []
              });
            }
            const opEntry = operatorsMap.get(opName);
            opEntry.tripTypes.add(t.bus_desc || (t.bus_type === '1' ? 'AC' : 'Non AC'));
            if (!opEntry.routes.includes(`${pair.fromBn} - ${pair.toBn}`)) {
              opEntry.routes.push(`${pair.fromBn} - ${pair.toBn}`);
              opEntry.routesCount++;
            }
          }

          const fare = parseFloat(t.economy_class_fare || t.business_class_fare || t.special_class_fare || 0);
          if (fare > 0) {
            if (fare < minFare) minFare = fare;
            if (fare > maxFare) maxFare = fare;
          }

          schedules.push({
            tripId: t.trip_id,
            operator: opName,
            busDesc: t.bus_desc || (t.bus_type === '1' ? 'AC Luxury' : 'Non AC Chair Coach'),
            busType: t.bus_type === '1' ? 'AC' : 'Non AC',
            departureTime: t.departure_time,
            arrivalTime: t.arrival_time,
            fare: fare || 700,
            seatsAvailable: t.noOfSeatsAvailable || 30,
            boardingPoints: (t.boarding_points || []).map(p => p.location_name || p).slice(0, 5),
            droppingPoints: (t.dropping_points || []).map(p => p.location_name || p).slice(0, 3)
          });
        }

        scrapedRoutes.push({
          id: `shohoz-${pair.from.toLowerCase()}-${pair.to.toLowerCase()}`,
          fromEn: pair.from,
          fromBn: pair.fromBn,
          toEn: pair.to,
          toBn: pair.toBn,
          routeTitle: `${pair.fromBn} – ${pair.toBn}`,
          totalTrips: total,
          minFare: minFare === Infinity ? 680 : minFare,
          maxFare: maxFare || 1800,
          operators: [...routeOperators],
          schedules: schedules.slice(0, 25), // keep up to 25 detailed schedules per route
        });
      }

      // Small delay to be polite
      await new Promise(r => setTimeout(r, 200));
    } catch (e) {
      console.error(`Error on ${pair.from} -> ${pair.to}:`, e.message);
    }
  }

  // Convert operatorsMap to array
  const operatorsList = Array.from(operatorsMap.values()).map(o => ({
    id: o.id,
    name: o.name,
    logoUrl: o.logoUrl,
    routesCount: o.routesCount,
    busTypes: Array.from(o.tripTypes).slice(0, 5),
    popularRoutes: o.routes.slice(0, 6)
  }));

  console.log(`\nDONE! Scraped ${scrapedRoutes.length} routes and ${operatorsList.length} distinct operators from Shohoz!`);

  fs.writeFileSync("lib/shohozScrapedData.json", JSON.stringify({
    timestamp: new Date().toISOString(),
    routesCount: scrapedRoutes.length,
    operatorsCount: operatorsList.length,
    operators: operatorsList,
    routes: scrapedRoutes
  }, null, 2));
}

runScrape();
