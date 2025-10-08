import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CategoryCard({ category, onPress }: any) {
  const Icon = category.icon;
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress?.(category)}>
      <Icon width={32} height={32} color={category.color} />
      <Text style={styles.title}>{category.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    margin: 4,
    elevation: 2,
  },
  title: {
    marginTop: 8,
    fontWeight: "600",
    color: "#111",
    textAlign: "center",
  },
});
