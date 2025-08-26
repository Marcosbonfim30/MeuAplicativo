import React, { useState, useEffect } from "react";
import { SafeAreaView, Text, Button, StyleSheet, ActivityIndicator } from "react-native";

export default function App() {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.chucknorris.io/jokes/random");
      const data = await response.json();
      setJoke(data.value);
    } catch (error) {
      setJoke("Erro ao carregar a piada 😢");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🤠 Chuck Norris Jokes</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#ff6600" />
      ) : (
        <Text style={styles.joke}>{joke}</Text>
      )}

      <Button title="Nova Piada" onPress={fetchJoke} color="#ff6600" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  joke: {
    fontSize: 18,
    color: "#eee",
    marginBottom: 30,
    textAlign: "center",
  },
});
