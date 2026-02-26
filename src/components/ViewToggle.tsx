import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { ViewMode } from "../types/meter.types";
import styles from "../utils/styles";


interface ToggleProps {
  label: string;
  active: boolean;

  onPress: () => void;
}


 export const ViewToggle: React.FC<ToggleProps> = ({ label, active, onPress }) => {
  return (
   <TouchableOpacity
    onPress={onPress}
    style={[styles.toggleButton, { backgroundColor: active ? "#BFFFE0" : "#E5F8EF" }]}
  >
    <Text style={{ color: active ? "#006A4E" : "#555", fontWeight: "bold" }}>{label}</Text>
  </TouchableOpacity>
  );
};

