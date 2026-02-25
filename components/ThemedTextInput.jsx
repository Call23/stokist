import { View, Text, TextInput, StyleSheet } from "react-native";

import { Colors } from "../constants/Colors";

export default function ThemedInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  style,
  inputStyle,
}) {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[styles.input, inputStyle]}
        placeholder={placeholder}
        placeholderTextColor={Colors.primary}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    marginBottom: 15,
  },

  label: {
    color: "#524b4b",
    marginBottom: 6,
    fontSize: 18,
    fontWeight: "500",
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    fontSize: 16,
  },
});
