import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Cell from "./Cell";

const Board = ({ size }) => {
  const [cellStatus, setCellStatus] = useState(Array(size * size).fill(-1));
  const [isRoundPlayerTurn, setIsRoundPlayerTurn] = useState(true);

  const onCellPress = (cellIndex) => {
    if (cellStatus[cellIndex] !== -1) return;
    if (isRoundPlayerTurn) {
      cellStatus[cellIndex] = 0;
    } else {
      cellStatus[cellIndex] = 1;
    }
    setCellStatus([...cellStatus]);
    setIsRoundPlayerTurn(!isRoundPlayerTurn);
  };
  const renderRow = (index) => {
    let row = [];
    for (let i = 0; i < size; i++) {
      row.push(
        <Cell
          value={cellStatus[index * size + i]}
          onPress={() => onCellPress(index * size + i)}
        />
      );
    }
    return row;
  };
  return (
    <View style={styles.container}>
      {[...Array(size).keys()].map((rowIndex) => {
        return <View style={styles.rowContainer}>{renderRow(rowIndex)}</View>;
      })}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
  },
  rowContainer: {
    display: "flex",
    flexDirection: "row",
  },
});
export default Board;
