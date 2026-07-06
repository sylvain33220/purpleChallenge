import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Studio Purple</Text>

      <Text style={styles.title}>STOP 999</Text>

      <Text style={styles.subtitle}>
        Arrête le compteur entre{"\n"}
        <Text style={styles.highlight}>994 et 998</Text>
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Objectif</Text>
        <Text style={styles.cardText}>
          Le compteur défile très vite. Appuie au bon moment pour gagner.
        </Text>
      </View>

      <Link href="/game" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>JOUER</Text>
        </TouchableOpacity>
      </Link>

      <Text style={styles.footer}>Mini-jeu mobile React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#100018",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    color: "#b46cff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  title: {
    color: "#ffffff",
    fontSize: 56,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 20,
  },
  subtitle: {
    color: "#dddddd",
    fontSize: 22,
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 32,
  },
  highlight: {
    color: "#c084fc",
    fontWeight: "900",
  },
  card: {
    width: "100%",
    backgroundColor: "#21002f",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#7c3aed",
    marginBottom: 34,
  },
  cardTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  cardText: {
    color: "#dddddd",
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    backgroundColor: "#7c3aed",
    paddingVertical: 18,
    paddingHorizontal: 70,
    borderRadius: 999,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "900",
  },
  footer: {
    marginTop: 28,
    color: "#8b8b8b",
    fontSize: 13,
  },
});