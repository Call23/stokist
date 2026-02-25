import { Pressable, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";

export default function ThemedButton({
  title,
  onPress,
  width = "60%",
  style,
  textStyle,
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { width },
        pressed && styles.pressed,
        style,
      ]}
      onPress={onPress}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },

  pressed: {
    opacity: 0.7,
  },

  text: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
