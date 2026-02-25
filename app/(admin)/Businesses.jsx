import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

import { Colors } from "../../constants/Colors";

import ThemedNavButton from "../../components/ThemedNavButton";
import ThemedView from "../../components/ThemedView";

export default function SelectBusiness() {
  const router = useRouter();

  // temporary data
  const businesses = [
    { id: "1", name: "Mugendi Electronics", location: "Nairobi" },
    { id: "2", name: "Stockist Supermarket", location: "Westlands" },
    { id: "3", name: "QuickMart Supplies", location: "Kilimani" },
  ];

  const selectBusiness = (item) => {
    // Save selected business globally later (context/asyncstorage)
    router.replace("/(admin)/(drawer)/Dashboard");
  };

  return (
    <ThemedView>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Select Business</Text>
        </View>

        <FlatList
          data={businesses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            alignItems: "center",
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => selectBusiness(item)}
              style={styles.card}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.location}>{item.location}</Text>
            </TouchableOpacity>
          )}
        />
        <ThemedNavButton title="Add New Business" route="(admin)/addBusiness" />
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
  card: {
    width: 320,
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginVertical: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  location: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 6,
  },
});
