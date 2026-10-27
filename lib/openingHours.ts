// lib/openingHours.ts - Bangladesh Asia/Dhaka Opening Hours Engine
import { Business, OpeningHourSlot, SpecialHour, BusinessStatusResult, OpenStatus } from "./types";

/**
 * Convert 24-hr time string "HH:mm" into minutes since midnight (0..1439)
 */
export function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + (m || 0);
}

/**
 * Convert minutes since midnight (0..1439) to 12-hour AM/PM string
 */
export function minutesTo12Hr(minutes: number, bangla = false): string {
  let m = minutes % (24 * 60);
  if (m < 0) m += 24 * 60;
  const h = Math.floor(m / 60);
  const min = m % 60;
  const ampm = h >= 12 ? (bangla ? "PM" : "PM") : (bangla ? "AM" : "AM");
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const minStr = min < 10 ? `0${min}` : `${min}`;

  if (bangla) {
    let period = "সকাল";
    if (h >= 12 && h < 16) period = "দুপুর";
    else if (h >= 16 && h < 18) period = "বিকাল";
    else if (h >= 18 && h < 20) period = "সন্ধ্যা";
    else if (h >= 20 || h < 5) period = "রাত";
    else period = "সকাল";

    const banglaDigits = (num: number | string) =>
      String(num).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

    return `${period} ${banglaDigits(displayH)}:${banglaDigits(minStr)}`;
  }

  return `${displayH}:${minStr} ${ampm}`;
}

export function toBanglaDigits(str: string | number): string {
  return String(str).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
}

/**
 * Get current time in Asia/Dhaka (UTC+6)
 */
export function getDhakaNow(customDate?: Date): {
  dateObj: Date;
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  dayOfWeek: number; // 0=Sun..6=Sat
  hours: number; // 0-23
  minutes: number; // 0-59
  currentMinutes: number; // 0-1439
  dateString: string; // YYYY-MM-DD
} {
  const now = customDate || new Date();
  // Format into Asia/Dhaka time
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const map: Record<string, string> = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }

  const year = parseInt(map.year, 10);
  const month = parseInt(map.month, 10);
  const day = parseInt(map.day, 10);
  const hours = parseInt(map.hour === "24" ? "0" : map.hour, 10);
  const minutes = parseInt(map.minute, 10);

  const dhakaDate = new Date(Date.UTC(year, month - 1, day, hours, minutes));
  const dayOfWeek = dhakaDate.getUTCDay(); // 0=Sun..6=Sat

  const dateString = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const currentMinutes = hours * 60 + minutes;

  return {
    dateObj: dhakaDate,
    year,
    month,
    day,
    dayOfWeek,
    hours,
    minutes,
    currentMinutes,
    dateString,
  };
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAY_NAMES_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];

/**
 * Calculates real-time open/closed status for a business
 */
export function getBusinessStatus(
  business: Business,
  openingHours: OpeningHourSlot[],
  specialHours: SpecialHour[] = [],
  currentTimeOverride?: Date
): BusinessStatusResult {
  const dhaka = getDhakaNow(currentTimeOverride);
  const currentMins = dhaka.currentMinutes;
  const currentDay = dhaka.dayOfWeek;
  const todayStr = dhaka.dateString;

  // 1. Check if business itself is SUSPENDED or PENDING
  if (business.status === "SUSPENDED") {
    return {
      status: "TEMPORARILY_CLOSED",
      isOpen: false,
      opensAt: null,
      closesAt: null,
      nextChange: "Temporarily suspended",
      banglaReason: "সাময়িকভাবে স্থগিত রয়েছে",
      reason: "suspended",
      todayHoursDisplay: "Suspended",
      banglaTodayHoursDisplay: "স্থগিত",
      isSpecialToday: false,
      currentDayOfWeek: currentDay,
      currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
    };
  }

  // 2. Check Special Hours active today (startDate <= today <= endDate)
  const activeSpecial = specialHours.find(
    (s) => s.startDate <= todayStr && s.endDate >= todayStr
  );

  if (activeSpecial) {
    if (activeSpecial.isClosed) {
      const isHoliday = ["EID", "HOLIDAY", "FRIDAY"].includes(activeSpecial.reasonType);
      return {
        status: isHoliday ? "HOLIDAY_CLOSED" : "TEMPORARILY_CLOSED",
        isOpen: false,
        opensAt: null,
        closesAt: null,
        nextChange: activeSpecial.title,
        banglaReason: activeSpecial.banglaTitle || activeSpecial.title,
        reason: "special_closure",
        todayHoursDisplay: `Closed (${activeSpecial.title})`,
        banglaTodayHoursDisplay: `বন্ধ (${activeSpecial.banglaTitle || activeSpecial.title})`,
        isSpecialToday: true,
        currentDayOfWeek: currentDay,
        currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
      };
    } else if (activeSpecial.openTime && activeSpecial.closeTime) {
      // Special hours with specific open/close times today
      const openMins = timeToMinutes(activeSpecial.openTime);
      const closeMins = timeToMinutes(activeSpecial.closeTime);

      const hoursDisplay = `${minutesTo12Hr(openMins)} – ${minutesTo12Hr(closeMins)}`;
      const bnHoursDisplay = `${minutesTo12Hr(openMins, true)} – ${minutesTo12Hr(closeMins, true)}`;

      if (currentMins >= openMins && currentMins < closeMins) {
        const remaining = closeMins - currentMins;
        const status: OpenStatus = remaining <= 45 ? "CLOSING_SOON" : "OPEN";
        return {
          status,
          isOpen: true,
          opensAt: activeSpecial.openTime,
          closesAt: activeSpecial.closeTime,
          nextChange: remaining <= 45 ? `Closes in ${remaining} mins` : `Closes at ${minutesTo12Hr(closeMins)}`,
          banglaReason: remaining <= 45 ? `আর ${toBanglaDigits(remaining)} মিনিটে বন্ধ হবে` : `${minutesTo12Hr(closeMins, true)} বন্ধ হবে`,
          reason: "special_hours_open",
          todayHoursDisplay: hoursDisplay,
          banglaTodayHoursDisplay: bnHoursDisplay,
          isSpecialToday: true,
          currentDayOfWeek: currentDay,
          currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
        };
      } else if (currentMins < openMins) {
        const remaining = openMins - currentMins;
        const status: OpenStatus = remaining <= 45 ? "OPENING_SOON" : "CLOSED";
        return {
          status,
          isOpen: false,
          opensAt: activeSpecial.openTime,
          closesAt: activeSpecial.closeTime,
          nextChange: remaining <= 45 ? `Opens in ${remaining} mins` : `Opens at ${minutesTo12Hr(openMins)}`,
          banglaReason: remaining <= 45 ? `আর ${toBanglaDigits(remaining)} মিনিটে খুলবে` : `${minutesTo12Hr(openMins, true)} খুলবে`,
          reason: "special_hours_closed",
          todayHoursDisplay: hoursDisplay,
          banglaTodayHoursDisplay: bnHoursDisplay,
          isSpecialToday: true,
          currentDayOfWeek: currentDay,
          currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
        };
      } else {
        return {
          status: "CLOSED",
          isOpen: false,
          opensAt: null,
          closesAt: null,
          nextChange: "Closed for today",
          banglaReason: "আজকের জন্য বন্ধ",
          reason: "special_hours_ended",
          todayHoursDisplay: hoursDisplay,
          banglaTodayHoursDisplay: bnHoursDisplay,
          isSpecialToday: true,
          currentDayOfWeek: currentDay,
          currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
        };
      }
    }
  }

  // 3. Check regular weekly hours
  if (!openingHours || openingHours.length === 0) {
    return {
      status: "UNKNOWN",
      isOpen: false,
      opensAt: null,
      closesAt: null,
      nextChange: "Hours not verified",
      banglaReason: "অজানা / যাচাই করা হয়নি",
      reason: "hours_not_recorded",
      todayHoursDisplay: "Not Available",
      banglaTodayHoursDisplay: "সময়সূচী জানা নেই",
      isSpecialToday: false,
      currentDayOfWeek: currentDay,
      currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
    };
  }

  const anyWeeklySlots = openingHours.filter((h) => !h.isClosed && h.openTime && h.closeTime);
  const allExplicitlyClosed = openingHours.length > 0 && openingHours.every((h) => h.isClosed);

  if (anyWeeklySlots.length === 0 && !allExplicitlyClosed) {
    return {
      status: "UNKNOWN",
      isOpen: false,
      opensAt: null,
      closesAt: null,
      nextChange: "Hours not verified",
      banglaReason: "অজানা / যাচাই করা হয়নি",
      reason: "no_valid_slots",
      todayHoursDisplay: "Not Available",
      banglaTodayHoursDisplay: "সময়সূচী জানা নেই",
      isSpecialToday: false,
      currentDayOfWeek: currentDay,
      currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
    };
  }

  // Slots for today
  const todaySlots = openingHours
    .filter((h) => h.dayOfWeek === currentDay && !h.isClosed && h.openTime && h.closeTime)
    .sort((a, b) => timeToMinutes(a.openTime!) - timeToMinutes(b.openTime!));

  // Slots for yesterday (to check overnight carryover e.g. opened Sun 22:00, closes Mon 03:00)
  const prevDay = (currentDay + 6) % 7;
  const yesterdayOvernight = openingHours.filter(
    (h) => h.dayOfWeek === prevDay && !h.isClosed && h.openTime && h.closeTime
  ).find((h) => {
    const oM = timeToMinutes(h.openTime!);
    const cM = timeToMinutes(h.closeTime!);
    return cM < oM; // overnight
  });

  if (yesterdayOvernight) {
    const closeMins = timeToMinutes(yesterdayOvernight.closeTime!);
    if (currentMins < closeMins) {
      // Currently open from yesterday's overnight shift!
      const remaining = closeMins - currentMins;
      const status: OpenStatus = remaining <= 45 ? "CLOSING_SOON" : "OPEN";
      return {
        status,
        isOpen: true,
        opensAt: yesterdayOvernight.openTime!,
        closesAt: yesterdayOvernight.closeTime!,
        nextChange: remaining <= 45 ? `Closes in ${remaining} mins` : `Closes at ${minutesTo12Hr(closeMins)}`,
        banglaReason: remaining <= 45 ? `আর ${toBanglaDigits(remaining)} মিনিটে বন্ধ হবে` : `${minutesTo12Hr(closeMins, true)} বন্ধ হবে`,
        reason: "overnight_shift",
        todayHoursDisplay: `Overnight until ${minutesTo12Hr(closeMins)}`,
        banglaTodayHoursDisplay: `রাতভর চলছে (${minutesTo12Hr(closeMins, true)} পর্যন্ত)`,
        isSpecialToday: false,
        currentDayOfWeek: currentDay,
        currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
      };
    }
  }

  // If today has no open slots
  if (todaySlots.length === 0) {
    // Find next opening day
    let nextOpenDayStr = "tomorrow";
    let nextOpenBn = "আগামীকাল";
    let nextOpenTime = "";
    for (let offset = 1; offset <= 7; offset++) {
      const checkDay = (currentDay + offset) % 7;
      const nextSlots = openingHours.filter(
        (h) => h.dayOfWeek === checkDay && !h.isClosed && h.openTime && h.closeTime
      );
      if (nextSlots.length > 0) {
        const first = nextSlots[0];
        const openM = timeToMinutes(first.openTime!);
        if (offset === 1) {
          nextOpenDayStr = `tomorrow at ${minutesTo12Hr(openM)}`;
          nextOpenBn = `আগামীকাল ${minutesTo12Hr(openM, true)}`;
        } else {
          nextOpenDayStr = `${DAY_NAMES[checkDay]} at ${minutesTo12Hr(openM)}`;
          nextOpenBn = `${DAY_NAMES_BN[checkDay]} ${minutesTo12Hr(openM, true)}`;
        }
        nextOpenTime = first.openTime!;
        break;
      }
    }

    return {
      status: "CLOSED",
      isOpen: false,
      opensAt: nextOpenTime || null,
      closesAt: null,
      nextChange: `Closed · Opens ${nextOpenDayStr}`,
      banglaReason: `আজ বন্ধ · খুলবে ${nextOpenBn}`,
      reason: "regular_closed_day",
      todayHoursDisplay: "Closed Today",
      banglaTodayHoursDisplay: "আজ বন্ধ",
      isSpecialToday: false,
      currentDayOfWeek: currentDay,
      currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
    };
  }

  // Build today's hours display string (handles multiple slots)
  const todayHoursDisplay = todaySlots
    .map((s) => `${minutesTo12Hr(timeToMinutes(s.openTime!))} – ${minutesTo12Hr(timeToMinutes(s.closeTime!))}`)
    .join(", ");
  const banglaTodayHoursDisplay = todaySlots
    .map((s) => `${minutesTo12Hr(timeToMinutes(s.openTime!), true)} – ${minutesTo12Hr(timeToMinutes(s.closeTime!), true)}`)
    .join(", ");

  // Check if currently inside any slot
  for (const slot of todaySlots) {
    const oM = timeToMinutes(slot.openTime!);
    const cM = timeToMinutes(slot.closeTime!);

    if (cM < oM) {
      // Overnight slot starting today (e.g., 20:00 to 02:00)
      if (currentMins >= oM) {
        // Open right now, closes early morning next day
        const remainingToMidnight = 1440 - currentMins;
        const totalRemaining = remainingToMidnight + cM;
        const status: OpenStatus = totalRemaining <= 45 ? "CLOSING_SOON" : "OPEN";
        return {
          status,
          isOpen: true,
          opensAt: slot.openTime!,
          closesAt: slot.closeTime!,
          nextChange: totalRemaining <= 45 ? `Closes in ${totalRemaining} mins` : `Closes tomorrow at ${minutesTo12Hr(cM)}`,
          banglaReason: totalRemaining <= 45 ? `আর ${toBanglaDigits(totalRemaining)} মিনিটে বন্ধ হবে` : `কাল ${minutesTo12Hr(cM, true)} বন্ধ হবে`,
          reason: "open_overnight",
          todayHoursDisplay,
          banglaTodayHoursDisplay,
          isSpecialToday: false,
          currentDayOfWeek: currentDay,
          currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
        };
      }
    } else {
      // Normal single-day interval
      if (currentMins >= oM && currentMins < cM) {
        // Currently OPEN!
        const remaining = cM - currentMins;
        const status: OpenStatus = remaining <= 45 ? "CLOSING_SOON" : "OPEN";
        return {
          status,
          isOpen: true,
          opensAt: slot.openTime!,
          closesAt: slot.closeTime!,
          nextChange: remaining <= 45 ? `Closes in ${remaining} mins` : `Closes at ${minutesTo12Hr(cM)}`,
          banglaReason: remaining <= 45 ? `আর ${toBanglaDigits(remaining)} মিনিটে বন্ধ হবে` : `${minutesTo12Hr(cM, true)} বন্ধ হবে`,
          reason: "regular_hours",
          todayHoursDisplay,
          banglaTodayHoursDisplay,
          isSpecialToday: false,
          currentDayOfWeek: currentDay,
          currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
        };
      }
    }
  }

  // Not currently in any slot. Check if it will open later today:
  const upcomingToday = todaySlots.find((s) => timeToMinutes(s.openTime!) > currentMins);
  if (upcomingToday) {
    const oM = timeToMinutes(upcomingToday.openTime!);
    const remaining = oM - currentMins;
    const status: OpenStatus = remaining <= 45 ? "OPENING_SOON" : "CLOSED";
    return {
      status,
      isOpen: false,
      opensAt: upcomingToday.openTime!,
      closesAt: upcomingToday.closeTime!,
      nextChange: remaining <= 45 ? `Opens in ${remaining} mins` : `Opens today at ${minutesTo12Hr(oM)}`,
      banglaReason: remaining <= 45 ? `আর ${toBanglaDigits(remaining)} মিনিটে খুলবে` : `আজ ${minutesTo12Hr(oM, true)} খুলবে`,
      reason: "opens_later_today",
      todayHoursDisplay,
      banglaTodayHoursDisplay,
      isSpecialToday: false,
      currentDayOfWeek: currentDay,
      currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
    };
  }

  // Closed for the rest of today. Find next opening time:
  let nextOpenText = "tomorrow";
  let nextOpenBn = "আগামীকাল";
  let nextOpenTime = "";
  for (let offset = 1; offset <= 7; offset++) {
    const checkDay = (currentDay + offset) % 7;
    const nextSlots = openingHours.filter(
      (h) => h.dayOfWeek === checkDay && !h.isClosed && h.openTime && h.closeTime
    );
    if (nextSlots.length > 0) {
      const first = nextSlots[0];
      const oM = timeToMinutes(first.openTime!);
      if (offset === 1) {
        nextOpenText = `tomorrow at ${minutesTo12Hr(oM)}`;
        nextOpenBn = `আগামীকাল ${minutesTo12Hr(oM, true)}`;
      } else {
        nextOpenText = `${DAY_NAMES[checkDay]} at ${minutesTo12Hr(oM)}`;
        nextOpenBn = `${DAY_NAMES_BN[checkDay]} ${minutesTo12Hr(oM, true)}`;
      }
      nextOpenTime = first.openTime!;
      break;
    }
  }

  return {
    status: "CLOSED",
    isOpen: false,
    opensAt: nextOpenTime || null,
    closesAt: null,
    nextChange: `Closed · Opens ${nextOpenText}`,
    banglaReason: `বন্ধ · খুলবে ${nextOpenBn}`,
    reason: "closed_for_day",
    todayHoursDisplay,
    banglaTodayHoursDisplay,
    isSpecialToday: false,
    currentDayOfWeek: currentDay,
    currentDhakaTime: `${String(dhaka.hours).padStart(2, "0")}:${String(dhaka.minutes).padStart(2, "0")}`,
  };
}
