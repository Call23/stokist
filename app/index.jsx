import { View, StyleSheet } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedNavButton from "../components/ThemedNavButton";

export default function Index() {
  return (
    <ThemedView>
      <View style={styles.container}>
        <ThemedNavButton title="Admin" route="/Login" />
        <ThemedNavButton title="Retailer" route="/Login" />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
