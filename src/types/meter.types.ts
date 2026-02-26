// Types for smart meter electricity data visualization

export interface RawMeterReading {
    dP1: number;
    timestampISO: {
        $date: string;
    };
}

export interface MeterReading {
    power: number;
    timestamp: Date;
}

export interface AggregatedPoint {
    label: string;
  value: number;
}

export interface StatisticsSummary {
  total: number;
  average: number;
  min: number;
  max: number;
}

export type ViewMode = 'hourly' | 'daily';
export type InterpolationMode = 'original' | 'interpolated';