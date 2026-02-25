import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useState } from "react";

import { Colors } from "../../../constants/Colors";

import ThemedInput from "../../../components/ThemedTextInput";
import ThemedButton from "../../../components/ThemedSubmitButton";
import ThemedView from "../../../components/ThemedView";
import ThemedImagePicker from "../../../components/ThemedImagePicker";

const addStaff = () => {
  const [imageUri, setImageUri] = useState(null);
  const handleSubmit = () => {
    return null;
  };
  return (
    <ThemedView>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Add Staff</Text>
      </View>
      <ScrollView>
        <View style={styles.container}>
          <ThemedInput label="Full Name" placeholder="Name" />
          <ThemedImagePicker
            label="Select Image"
            onChange={(uri) => setImageUri(uri)}
          />
          <ThemedInput label="Email" placeholder="Email" />
          <ThemedInput label="Phone Number" placeholder="Phone Number" />
          <ThemedInput label="Role" placeholder="Role" />
          <ThemedInput label="Department" placeholder="Department" />
          <ThemedInput label="Date Employed" placeholder="Date Employed" />
          <ThemedInput label="Employment Type" placeholder="Employment Type" />
          <ThemedInput label="Salary" placeholder="Salary" />
          <ThemedInput label="Emergency Name" placeholder="Emergency name" />
          <ThemedInput
            label="Emergency Contact"
            placeholder="Emergency Contact"
          />

          <ThemedButton title="Add" onPress={handleSubmit} />
        </View>
      </ScrollView>
    </ThemedView>
  );
};

export default addStaff;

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
