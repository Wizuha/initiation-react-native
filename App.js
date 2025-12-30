import React, { useContext } from "react";
import { Button, StyleSheet, View } from "react-native";
import Board from "./src/Board";
import ThemeContextWrapper, { ThemeContext } from "./src/ThemeContextWrapper";

export default function App() {
  return (
    <ThemeContextWrapper>
      <MyApp />
    </ThemeContextWrapper>
  );
}

const MyApp = () => {
  const themeContextValue = useContext(ThemeContext);
  const { theme } = themeContextValue;
  const toggleTheme = themeContextValue.toggleTheme || (() => {});
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.backgroundColor,
      alignItems: "center",
      justifyContent: "center",
    },
  });
  return (
    <View style={styles.container}>
      <Board size={3} />
      <Button title="Change de thème" onPress={() => toggleTheme()} />
    </View>
  );
};
