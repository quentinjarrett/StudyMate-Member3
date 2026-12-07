import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function SignUpScreen() {
  const { signUp, loading } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignUp() {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Weak Password",
        "Your password must contain at least 6 characters.",
      );
      return;
    }

    try {
      setSubmitting(true);

      const result = await signUp(email.trim(), password, fullName.trim());

      if (result.error) {
        Alert.alert("Sign Up Failed", result.error);
        return;
      }

      if (result.needsEmailConfirmation) {
        Alert.alert(
          "Check Your Email",
          "Please confirm your email address, then sign in.",
          [
            {
              text: "OK",
              onPress: () => router.replace("/sign-in"),
            },
          ],
        );
      } else {
        Alert.alert("Success", "Your account has been created!");
        router.replace("/(tabs)");
      }
    } catch (error) {
      Alert.alert(
        "Sign Up Failed",
        error instanceof Error ? error.message : "Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Your Account</Text>
      <Text style={styles.subtitle}>
        Join StudyMate and organize your studies.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        autoCapitalize="words"
        value={fullName}
        onChangeText={setFullName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password (at least 6 characters)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title={submitting ? "Creating Account..." : "Sign Up"}
        onPress={handleSignUp}
        disabled={submitting || loading}
      />

      <Text style={styles.footer}>
        Already have an account?{" "}
        <Link href="/sign-in" style={styles.link}>
          Sign In
        </Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    color: "#243B53",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 28,
    color: "#627D98",
  },
  input: {
    borderWidth: 1,
    borderColor: "#BCCCDC",
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
    fontSize: 16,
  },
  footer: {
    textAlign: "center",
    marginTop: 24,
    fontSize: 15,
  },
  link: {
    color: "#2563EB",
    fontWeight: "bold",
  },
});
