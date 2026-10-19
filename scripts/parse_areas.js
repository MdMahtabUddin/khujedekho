const fs = require('fs');

const raw = fs.readFileSync('./scripts/area_dump.txt', 'utf8');
const lines = raw.split('\n');
const areasByDistrict = {};

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('{')) continue;
  // match id, districtId, name, banglaName, slug
  const idMatch = trimmed.match(/id:\s*"([^"]+)"/);
  const distMatch = trimmed.match(/districtId:\s*"([^"]+)"/);
  const nameMatch = trimmed.match(/name:\s*"([^"]+)"/);
  const bnMatch = trimmed.match(/banglaName:\s*"([^"]+)"/);

  if (idMatch && distMatch && nameMatch && bnMatch) {
    const dId = distMatch[1];
    if (!areasByDistrict[dId]) areasByDistrict[dId] = [];
    areasByDistrict[dId].push({
      id: idMatch[1],
      name: nameMatch[1],
      banglaName: bnMatch[1]
    });
  }
}

fs.writeFileSync('./scripts/areas_parsed.json', JSON.stringify(areasByDistrict, null, 2));
console.log('Districts found:', Object.keys(areasByDistrict).length);
for (const [k, v] of Object.entries(areasByDistrict)) {
  console.log(`${k}: ${v.length} areas -> ${v.map(a => a.name).join(', ')}`);
}
