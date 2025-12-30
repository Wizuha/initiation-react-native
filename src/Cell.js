import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native";

const Cell = ({ value, onPress }) => (
  <TouchableOpacity style={styles.container} onPress={() => onPress()}>
    <Text>{value === -1 ? "" : value === 0 ? "O" : "X"}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "black",
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Cell;
