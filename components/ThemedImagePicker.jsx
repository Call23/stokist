import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Colors } from "../constants/Colors";

export default function ThemedImagePicker({
  label = "Tap to select image",
  onChange,
}) {
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);

      if (onChange) {
        onChange(uri);
      }
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={pickImage}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "60%",
    height: 140,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 20,
  },
  placeholder: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Colors.secondary,
    borderStyle: "dashed",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  label: {
    color: Colors.secondary,
    fontSize: 14,
    fontWeight: "600",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
