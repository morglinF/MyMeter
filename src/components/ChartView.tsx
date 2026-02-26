import React from "react";
import { Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { AggregatedPoint } from "../types/meter.types";

interface ChartViewProps {
  data: AggregatedPoint[];
  title: string;
}

export const ChartView: React.FC<ChartViewProps> = ({ data, title }) => {
  const labels = data.map(d => d.label);
  const values = data.map(d => d.value);

  const maxLabels = 8;
  const interval = Math.ceil(labels.length / maxLabels);

  const scaledLabels = labels.map((label, index) => (index % interval === 0 ? label : ""));

  return (
    <LineChart
      data={{
        labels: scaledLabels,
        datasets: [{ data: values }],
      }}
      width={Dimensions.get("window").width - 40}
      height={220}
      yAxisSuffix="kWh"
      yAxisInterval={1}
      fromZero
      chartConfig={{
        backgroundColor: "#fff",
        backgroundGradientFrom: "#fff",
        backgroundGradientTo: "#fff",
        decimalPlaces: 2,
        color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        style: { borderRadius: 16 },
        propsForDots: { r: "3", strokeWidth: "1", stroke: "#007AFF" },
      }}
      bezier
      style={{ marginVertical: 8, borderRadius: 16 }}
    />
  );
};