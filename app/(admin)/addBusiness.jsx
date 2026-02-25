import { StyleSheet, Text, View } from "react-native";
import React from "react";

import { Colors } from "../../constants/Colors";

import ThemedInput from "../../components/ThemedTextInput";
import ThemedButton from "../../components/ThemedSubmitButton";
import ThemedView from "../../components/ThemedView";

const addBusiness = () => {
  const handleSubmit = () => {
    return null;
  };
  return (
    <ThemedView>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Add Business</Text>
        </View>

        <ThemedInput label="Business name" placeholder="Business name" />
        <ThemedInput
          label="Business location"
          placeholder="Business location"
        />
        <ThemedInput label="Email" placeholder="Email" />
        <ThemedInput label="Phone Number" placeholder="Phone No." />

        <ThemedButton title="Submit" onPress={handleSubmit} />
      </View>
    </ThemedView>
  );
};

export default addBusiness;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginTop: 20,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: Colors.secondary,
    letterSpacing: 0.5,
  },
});
