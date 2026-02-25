import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useState } from "react";

import { Colors } from "../../../constants/Colors";

import ThemedInput from "../../../components/ThemedTextInput";
import ThemedButton from "../../../components/ThemedSubmitButton";
import ThemedView from "../../../components/ThemedView";

const addSupplier = () => {
  const handleSubmit = () => {
    return null;
  };
  return (
    <ThemedView>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Add Supplier</Text>
      </View>
      <ScrollView>
        <View style={styles.container}>
          <ThemedInput label="Supplier Name" placeholder="Name" />

          <ThemedInput label="Email" placeholder="Email" />
          <ThemedInput label="Location" placeholder="Location" />
          <ThemedInput label=" Product" placeholder=" Product" />
          <ThemedInput label=" Contact" placeholder=" Contact" />

          <ThemedButton title="Add" onPress={handleSubmit} />
        </View>
      </ScrollView>
    </ThemedView>
  );
};

export default addSupplier;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginBottom: 10,
    paddingHorizontal: 90,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: Colors.secondary,
    letterSpacing: 0.5,
  },
});
