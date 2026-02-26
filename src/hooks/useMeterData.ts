import { useState, useEffect } from "react";
import demoData from "../data/demo_data.json";
import { RawMeterReading, MeterReading, AggregatedPoint, StatisticsSummary, ViewMode, InterpolationMode } from "../types/meter.types";
import { normalizeData } from "../utils/normalize";
import { aggregateByDay, aggregateByHour, calculateStats } from "../utils/aggregation";
import { interpolateMissingDays } from "../utils/interpolation";

interface UseMeterDataResult {
  aggregatedData: AggregatedPoint[];
  stats: StatisticsSummary;
  isLoading: boolean;
}

export const useMeterData = (
  viewMode: ViewMode,
  selectedDate: Date,
  interpolationMode: InterpolationMode
): UseMeterDataResult => {
  const [aggregatedData, setAggregatedData] = useState<AggregatedPoint[]>([]);
  const [stats, setStats] = useState<StatisticsSummary>({ total: 0, average: 0, min: 0, max: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    const normalized: MeterReading[] = normalizeData(demoData as RawMeterReading[]);

    let dailyMap = aggregateByDay(normalized);

    if (interpolationMode === "interpolated") {
      dailyMap = interpolateMissingDays(dailyMap);
    }

    let data: AggregatedPoint[] = [];

    if (viewMode === "hourly") {
    
      data = Array.from(dailyMap.entries()).map(([label, value]) => ({ label, value }));
      data.sort((a, b) => new Date(a.label).getTime() - new Date(b.label).getTime());
    } else if (viewMode === "daily") {
      data = aggregateByHour(normalized, selectedDate);
    }

    const computedStats = calculateStats(data);

    setAggregatedData(data);
    setStats(computedStats);
    setIsLoading(false);

  }, [viewMode, selectedDate, interpolationMode]);

  return { aggregatedData, stats, isLoading };
};