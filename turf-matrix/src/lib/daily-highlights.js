import { rankPublicRoleHorses } from './public-role-ranking.js';

export function selectDailyHighlights(races, limit = 5) {
  const byRace = new Map();
  for (const race of races ?? []) {
    if (race.displayTarget === false) continue;
    const horse = rankPublicRoleHorses(race)[0]?.horse;
    const key = race.bundleId ?? race.id;
    if (!horse || !key || byRace.has(key)) continue;
    byRace.set(key, { race, horse });
  }
  return [...byRace.values()]
    .sort((a, b) => (b.horse.aiScore ?? b.horse.tmIndex) - (a.horse.aiScore ?? a.horse.tmIndex)
      || (a.race.time ?? '99:99').localeCompare(b.race.time ?? '99:99')
      || String(a.race.track ?? '').localeCompare(String(b.race.track ?? ''), 'ja')
      || (a.race.number ?? 999) - (b.race.number ?? 999)
      || String(a.race.id ?? '').localeCompare(String(b.race.id ?? '')))
    .slice(0, Math.max(0, Math.floor(limit)));
}
