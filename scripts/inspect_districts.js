// scripts/inspect_districts.js
import { BANGLADESH_DISTRICTS } from "../lib/busLiveScheduleData";

console.log('Total districts in BANGLADESH_DISTRICTS:', BANGLADESH_DISTRICTS.length);
const summary = BANGLADESH_DISTRICTS.map(d => ({
  id: d.id,
  nameBn: d.nameBn,
  nameEn: d.nameEn,
  divisionBn: d.divisionBn,
  terminalsBn: d.terminalsBn
}));

console.log(JSON.stringify(summary, null, 2));
