// Parses common OpenStreetMap opening_hours syntax (e.g. "Mo 10:00-17:00;
// Tu 10:00-16:00; Th-Fr 10:00-16:00; Sa-Su 10:00-17:00") into a per-day
// table, and groups consecutive days that share identical hours, same
// style as a typical "opening hours" card: full day name when alone,
// abbreviated "Do – Vr" when grouped.

// This intentionally only supports the common day-list / day-range +
// time-range patterns. Anything it can't confidently parse (comments,
// "PH", month ranges, etc.) returns null so the caller can fall back to
// showing the raw string instead of a wrong table.

const DAY_CODES = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

const DAY_TOKEN = `(?:${DAY_CODES.join("|")})`;
const DAY_GROUP = `${DAY_TOKEN}(?:-${DAY_TOKEN})?(?:,${DAY_TOKEN}(?:-${DAY_TOKEN})?)*`;
const RULE_REGEX = new RegExp(`^(${DAY_GROUP})\\s+(.+)$`);

export interface OpeningHoursRow {
  label: string;
  hours: string;
}

function dayIndex(code: string): number {
  return DAY_CODES.indexOf(code as (typeof DAY_CODES)[number]);
}

function expandDayGroup(dayGroup: string): number[] {
  const days: number[] = [];
  for (const token of dayGroup.split(",")) {
    if (token.includes("-")) {
      const [start, end] = token.split("-");
      const startIdx = dayIndex(start);
      const endIdx = dayIndex(end);
      if (startIdx === -1 || endIdx === -1 || startIdx > endIdx) return [];
      for (let i = startIdx; i <= endIdx; i++) days.push(i);
    } else {
      const idx = dayIndex(token);
      if (idx === -1) return [];
      days.push(idx);
    }
  }
  return days;
}

function formatTimePart(raw: string): string {
  return raw
    .split(",")
    .map((slot) => slot.trim().replace("-", " – "))
    .join(", ");
}

/** Parses raw OpenStreetMap opening_hours into a Mo..Su array of time strings
 *  (or null for a day with no hours = closed). Returns null if the
 *  string doesn't match the supported patterns. */
function parseToWeekMap(raw: string): (string | null)[] | null {
  const weekMap: (string | null)[] = [null, null, null, null, null, null, null];
  const rules = raw
    .split(";")
    .map((r) => r.trim())
    .filter(Boolean);

  if (rules.length === 0) return null;

  for (const rule of rules) {
    const match = rule.match(RULE_REGEX);
    if (!match) return null;

    const [, dayGroup, timePart] = match;
    const days = expandDayGroup(dayGroup);
    if (days.length === 0) return null;

    const isClosed = /^(off|closed)$/i.test(timePart.trim());
    for (const day of days) {
      weekMap[day] = isClosed ? null : formatTimePart(timePart.trim());
    }
  }

  return weekMap;
}

interface DayNames {
  full: readonly string[]; // Mo..Su, length 7
  abbr: readonly string[]; // Mo..Su, length 7
  closedLabel: string;
}

/** Groups consecutive days with identical hours into display rows,
 *  matching the "single day = full name, grouped days = abbreviated
 *  range" style. Returns null if the raw string couldn't be parsed at
 *  all, callers should fall back to showing the raw text in that case. */
export function formatOpeningHoursRows(
  raw: string,
  dayNames: DayNames,
): OpeningHoursRow[] | null {
  const weekMap = parseToWeekMap(raw);
  if (!weekMap) return null;

  const rows: OpeningHoursRow[] = [];
  let i = 0;
  while (i < 7) {
    let j = i;
    while (j + 1 < 7 && weekMap[j + 1] === weekMap[i]) j++;

    const hours = weekMap[i] ?? dayNames.closedLabel;
    const label =
      i === j ? dayNames.full[i] : `${dayNames.abbr[i]} – ${dayNames.abbr[j]}`;
    rows.push({ label, hours });

    i = j + 1;
  }

  return rows;
}
