import { StyleSheet } from "react-native";

export function customStyles() {
  const body = {
    text: { fontSize: 20, fontWeight: "bold", color: "gray" }
  };
  return StyleSheet.create({ body });
}
