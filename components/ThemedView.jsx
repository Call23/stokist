import { StyleSheet } from "react-native";
import React, { Children } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "../constants/Colors";

const ThemedView = ({ children }) => {
  return <SafeAreaView style={styles.container}>{children}</SafeAreaView>;
};

export default ThemedView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
});
