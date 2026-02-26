import { RawMeterReading, MeterReading } from '../types/meter.types';

export function normalizeData(rawReadings: RawMeterReading[]): MeterReading[] {
    return rawReadings
        .map((reading) => ({
            power: reading.dP1,
            timestamp: new Date(reading.timestampISO.$date),
        }))
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}