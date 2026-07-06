import { Link } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function GameScreen() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState("");

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startGame = () => {
    setResult("");
    setCount(0);
    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setCount((prev) => (prev >= 999 ? 0 : prev + 1));
    }, 5);
  };

  const stopGame = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setIsRunning(false);

    if (count >= 994 && count <= 998) {
      setResult("🎉 Gagné ! Timing parfait !");
    } else if (count >= 985 && count <= 993) {
      setResult("😬 Presque !");
    } else {
      setResult("💥 Perdu ! Réessaie.");
    }
  };

  const handlePress = () => {
    isRunning ? stopGame() : startGame();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>STOP 999</Text>

      <View style={styles.counterBox}>
        <Text style={styles.counter}>{String(count).padStart(3, "0")}</Text>
      </View>

      <Text style={styles.goal}>Zone gagnante : 994 à 998</Text>

      <TouchableOpacity
        style={[styles.button, isRunning && styles.stopButton]}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>{isRunning ? "STOP" : "START"}</Text>
      </TouchableOpacity>

      {result !== "" && <Text style={styles.result}>{result}</Text>}

      <Link href="/" asChild>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backText}>Retour accueil</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#100018",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  brand: {
    color: "#b46cff",
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 40,
  },
  counterBox: {
    width: "100%",
    paddingVertical: 38,
    borderRadius: 28,
    backgroundColor: "#21002f",
    borderWidth: 2,
    borderColor: "#7c3aed",
    alignItems: "center",
    marginBottom: 24,
  },
  counter: {
    color: "#ffffff",
    fontSize: 82,
    fontWeight: "900",
    letterSpacing: 8,
  },
  goal: {
    color: "#dddddd",
    fontSize: 16,
    marginBottom: 34,
  },
  button: {
    backgroundColor: "#7c3aed",
    paddingVertical: 20,
    paddingHorizontal: 72,
    borderRadius: 999,
  },
  stopButton: {
    backgroundColor: "#dc2626",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "900",
  },
  result: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 34,
    textAlign: "center",
  },
  backButton: {
    marginTop: 34,
  },
  backText: {
    color: "#c084fc",
    fontSize: 16,
    fontWeight: "700",
  },
});