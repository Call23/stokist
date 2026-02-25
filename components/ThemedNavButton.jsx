import { Pressable, Text, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";

import { Colors } from "../constants/Colors";

export default function ThemedNavButton({ title, route, style }) {
  const router = useRouter();

  const handlePress = () => {
    router.push(route);
  };

  return (
    <Pressable style={[styles.button, style]} onPress={handlePress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "80%",
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    marginVertical: 10,

    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
