import React from "react";
import { View, Button } from "react-native";
import { InterpolationMode } from "../types/meter.types";

interface InterpolationToggleProps {
  mode: InterpolationMode;
  setMode: (mode: InterpolationMode) => void;
}

export const InterpolationToggle: React.FC<InterpolationToggleProps> = ({ mode, setMode }) => {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 10 }}>
      <Button
        title="Original"
        onPress={() => setMode("original")}
        color={mode === "original" ? "#007AFF" : "#aaa"}
      />
      <Button
        title="Interpolated"
        onPress={() => setMode("interpolated")}
        color={mode === "interpolated" ? "#007AFF" : "#aaa"}
      />
    </View>
  );
};