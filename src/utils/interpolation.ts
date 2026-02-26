import { formatDateAsYYYYMMDD} from "./dateHelpers";

/**
 * Interpolate missing daily values
 * @param dailyMap Map<string, number> - existing daily totals
 * @returns Map<string, number> - new map including interpolated days
 */
export const interpolateMissingDays = (
  dailyMap: Map<string, number>
): Map<string, number> => {
  const keys = Array.from(dailyMap.keys()).sort();
  const allDates: string[] = [];
  const start = new Date(keys[0]);
  const end = new Date(keys[keys.length - 1]);

  // Generate full date range
  let current = new Date(start);
  while (current <= end) {
    allDates.push(formatDateAsYYYYMMDD(current));
    current.setDate(current.getDate() + 1);
  }

  const interpolatedMap = new Map(dailyMap);

  allDates.forEach((date, idx) => {
    if (!interpolatedMap.has(date)) {
      // Find previous known value
      let prevIdx = idx - 1;
      while (prevIdx >= 0 && !interpolatedMap.has(allDates[prevIdx])) prevIdx--;
      let nextIdx = idx + 1;
      while (nextIdx < allDates.length && !interpolatedMap.has(allDates[nextIdx])) nextIdx++;

      const prevValue =
        prevIdx >= 0 ? interpolatedMap.get(allDates[prevIdx])! : 0;
      const nextValue =
        nextIdx < allDates.length ? interpolatedMap.get(allDates[nextIdx])! : prevValue;

      // Simple linear interpolation (average)
      interpolatedMap.set(date, (prevValue + nextValue) / 2);
    }
  });

  return interpolatedMap;
};