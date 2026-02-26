import { MeterReading, AggregatedPoint } from "../types/meter.types";
import { formatDateAsYYYYMMDD } from "./dateHelpers";
import { StatisticsSummary } from "../types/meter.types";

/**
 * Group readings by day and sum values
 */
export const aggregateByDay = (
  readings: MeterReading[]
): Map<string, number> => {
  const dailyMap = new Map<string, number>();

  readings.forEach((reading) => {
    const key = formatDateAsYYYYMMDD(reading.timestamp);

    const current = dailyMap.get(key) ?? 0;
    dailyMap.set(key, current + reading.value);
  });

  return dailyMap;
};

/**
 * Aggregate a single day's readings by hour
 */
export const aggregateByHour = (
  readings: MeterReading[],
  selectedDate: Date
): AggregatedPoint[] => {
  const result = new Map<number, number>();

  readings.forEach((reading) => {
    const sameDay =
      formatDateAsYYYYMMDD(reading.timestamp) === formatDateAsYYYYMMDD(selectedDate);

    if (!sameDay) return;

    const hour = reading.timestamp.getUTCHours();
    const current = result.get(hour) ?? 0;
    result.set(hour, current + reading.value);
  });

  return Array.from(result.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([hour, value]) => ({
      label: `${hour.toString().padStart(2, "0")}:00`,
      value,
    }));
};

export const calculateStats = (
  data: AggregatedPoint[]
): StatisticsSummary => {
  if (data.length === 0) {
    return { total: 0, average: 0, min: 0, max: 0 };
  }

  const values = data.map((d) => d.value);

  const total = values.reduce((sum, v) => sum + v, 0);
  const average = total / values.length;
  const min = Math.min(...values);
  const max = Math.max(...values);

  return { total, average, min, max };
};