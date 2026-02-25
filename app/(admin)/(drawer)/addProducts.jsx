import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useState } from "react";

import { Colors } from "../../../constants/Colors";

import ThemedInput from "../../../components/ThemedTextInput";
import ThemedButton from "../../../components/ThemedSubmitButton";
import ThemedView from "../../../components/ThemedView";
import ThemedImagePicker from "../../../components/ThemedImagePicker";

const addProduct = () => {
  const [imageUri, setImageUri] = useState(null);
  const handleSubmit = () => {
    return null;
  };
  return (
    <ThemedView>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Add Products</Text>
      </View>
      <ScrollView>
        <View style={styles.container}>
          <ThemedInput label="Product Name" placeholder="Product Name" />
          <ThemedImagePicker
            label="Select Product Image"
            onChange={(uri) => setImageUri(uri)}
          />
          <ThemedInput label="Product BP" placeholder="Product buying price" />
          <ThemedInput label="Product SP" placeholder="Product selling price" />
          <ThemedInput label="Unit" placeholder="Unit" />
          <ThemedInput label="Quantity" placeholder="Quantity" />
          <ThemedInput label="Brand Name" placeholder="Brand Name" />
          <ThemedInput label="Supplier" placeholder="Supplier" />
          <ThemedInput label="Description" placeholder="Description" />
          <ThemedInput
            label="Manufacturing Date"
            placeholder="Manufacturing Date"
          />
          <ThemedInput label="Expiring date" placeholder="Expiring date" />

          <ThemedButton title="Add" onPress={handleSubmit} />
        </View>
      </ScrollView>
    </ThemedView>
  );
};

export default addProduct;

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
