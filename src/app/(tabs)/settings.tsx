import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function SettingsScreen() {
  const { signOut, session } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  function confirmSignOut() {
    Alert.alert("Sign Out", "Are you sure you want to sign out of StudyMate?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: handleSignOut,
      },
    ]);
  }

  const handleSignOut = async () => {
    const confirmed = window.confirm("Are you sure you want to sign out?");

    if (!confirmed) return;

    try {
      await signOut();

      // Explicitly navigate to the Sign In screen.
      router.replace("/sign-in");
    } catch (error) {
      window.alert(
        error instanceof Error
          ? error.message
          : "Sign out failed. Please try again.",
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.subtitle}>Your StudyMate account</Text>

      <Text style={styles.label}>Signed in as:</Text>

      <Text style={styles.email}>
        {session?.user.email ?? "No account signed in"}
      </Text>

      <View style={styles.buttonContainer}>
        <Button
          title={submitting ? "Signing Out..." : "Sign Out"}
          onPress={confirmSignOut}
          disabled={submitting}
          color="#DC2626"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#F7F8FC",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#243B53",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#627D98",
    marginBottom: 32,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#627D98",
    marginBottom: 8,
  },
  email: {
    fontSize: 17,
    color: "#243B53",
    marginBottom: 32,
  },
  buttonContainer: {
    marginTop: 12,
  },
});
