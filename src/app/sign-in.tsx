import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function SignInScreen() {
  const { signIn, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSignIn() {
    if (!email.trim() || !password) {
      Alert.alert("Missing Information", "Enter your email and password.");
      return;
    }

    try {
      setSubmitting(true);

      const result = await signIn(email.trim(), password);

      if (result.error) {
        Alert.alert("Sign In Failed", result.error);
        return;
      }

      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert(
        "Sign In Failed",
        error instanceof Error ? error.message : "Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to StudyMate</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>

      <TextInput
        style={styles.input}
        placeholder="Email address"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title={submitting ? "Signing In..." : "Sign In"}
        onPress={handleSignIn}
        disabled={submitting || loading}
      />

      <Text style={styles.footer}>
        Don't have an account?{" "}
        <Link href="/sign-up" style={styles.link}>
          Sign Up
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
