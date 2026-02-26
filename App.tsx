import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useMeterData } from "./src/hooks/useMeterData";
import { ViewMode, InterpolationMode } from "./src/types/meter.types";
import { ChartView } from "./src/components/ChartView";
import styles from "./src/utils/styles";
import { ViewToggle } from "./src/components/ViewToggle";
import { InterpolationToggle } from "./src/components/InterpolationToggle";

// Main App
export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("hourly");
  const [interpolationMode, setInterpolationMode] = useState<InterpolationMode>("interpolated");
  const [selectedDate, setSelectedDate] = useState(new Date("2025-08-01"));


  const { aggregatedData, stats, isLoading } = useMeterData(viewMode, selectedDate, interpolationMode);

  if (isLoading) return <Text style={styles.loadingText}>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Smart Meter Dashboard</Text>

      {/* View Mode Toggle */}
      <View style={styles.toggleContainer}>
        <ViewToggle label="Hourly" active={viewMode === "hourly"} onPress={() => setViewMode("hourly")} />
        <ViewToggle label="Daily" active={viewMode === "daily"} onPress={() => setViewMode("daily")} />
      </View>

      {/* TODO FIX Interpolation Toggle to use Interpolation view */}
      <View style={styles.toggleContainer}>
        <ViewToggle label="Original" active={interpolationMode === "original"} onPress={() => setInterpolationMode("original")} />
        <ViewToggle label="Interpolated" active={interpolationMode === "interpolated"} onPress={() => setInterpolationMode("interpolated")} />
      </View>

      {/* Chart Card */}
      <View style={styles.card}>
        <ChartView data={aggregatedData} title={viewMode === "hourly" ? "Hourly Usage" : "Daily Usage"} />
      </View>

      {/* Stats Card */}
      <View style={styles.card}>
        <View style={styles.statsContainer}>
          <StatBox label="Total" value={stats.total} />
          <StatBox label="Avg" value={stats.average} />
          <StatBox label="Min" value={stats.min} />
          <StatBox label="Max" value={stats.max} />
        </View>
      </View>
    </ScrollView>
  );
}

interface StatProps {
  label: string;
  value: number;
}

const StatBox: React.FC<StatProps> = ({ label, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value.toFixed(2)}</Text>
  </View>
);
