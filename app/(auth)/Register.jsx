import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import { useRouter } from "expo-router";

import ThemedInput from "../../components/ThemedTextInput";
import ThemedView from "../../components/ThemedView";
import { Colors } from "../../constants/Colors";
import ThemedButton from "../../components/ThemedSubmitButton";

export default function Register() {
  const router = useRouter();
  const handleRegister = () => {
    router.replace("/(admin)/Businesses");
  };
  return (
    <ThemedView>
      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>

        <ThemedInput label="Full name" placeholder="Full name" />
        <ThemedInput label="Email" placeholder="Enter email" />
        <ThemedInput label="Phone No." placeholder="Phone number" />
        <ThemedInput
          label="Password"
          placeholder="Enter password"
          secureTextEntry
        />
        <ThemedInput
          label="Confirm Password"
          placeholder="Enter confirm password"
          secureTextEntry
        />

        <ThemedButton title="Register" onPress={handleRegister} />
        <View style={styles.row}>
          <Text style={styles.normalText}>Don’t have an account? </Text>

          <Link href="Login" asChild>
            <Text style={styles.registerText}>Login</Text>
          </Link>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 30,
  },

  input: {
    width: "90%",
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },

  row: {
    flexDirection: "row",
    marginTop: 20,
  },

  normalText: {
    color: "#6b5b5b",
    fontSize: 14,
  },

  registerText: {
    color: Colors.secondary,
    fontSize: 14,
    textDecorationLine: "underline",
    fontWeight: "900",
  },
});
