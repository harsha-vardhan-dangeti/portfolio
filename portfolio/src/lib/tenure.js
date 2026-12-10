// Time at one company, counted from the start of its earliest role. Worked out
// from the experience dates at build and render time, so it never goes stale.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The "Mon YYYY" a dates string starts with, as { label, index } (months since year 0). */
function startOf(dates) {
  const m = String(dates).match(/\b([A-Z][a-z]{2})\w*\s+(\d{4})/);
  if (!m || !MONTHS.includes(m[1])) return null;
  return { label: `${m[1]} ${m[2]}`, index: Number(m[2]) * 12 + MONTHS.indexOf(m[1]) };
}

/** { since: 'Jul 2022', years: 4.5 } to the nearest half year, or null. */
export function companyTenure(experience, company, now = new Date()) {
  const starts = experience
    .filter(j => j.company === company)
    .map(j => startOf(j.dates))
    .filter(Boolean)
    .sort((a, b) => a.index - b.index);
  if (!starts.length) return null;
  const months = now.getFullYear() * 12 + now.getMonth() - starts[0].index;
  return { since: starts[0].label, years: Math.round((months / 12) * 2) / 2 };
}
