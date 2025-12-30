import React from "react";
import { useContext } from "react";
import { Text } from "react-native";
import { MyContext } from "./MyContextWrapper";

const Toto = () => {
  const { title } = useContext(MyContext);
  return <Text>{title}</Text>;
};
export default Toto;
