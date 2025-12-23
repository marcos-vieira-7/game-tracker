import { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { GameCard } from "./src/components/GameCard";
import { AddGameScreen } from "./src/screens/AddGameScreen";
import { Game } from "./src/types/Game";
import { carregarJogos, salvarJogos } from "./src/storage/gameStorage";


export default function App() {
  const [jogos, setJogos] = useState<Game[]>([]);
  const [adicionando, setAdicionando] = useState(false);

  const jogosJogando = jogos.filter(j => j.status === "JOGANDO");

  useEffect(() => {
    async function init() {
      const jogosSalvos = await carregarJogos();
      setJogos(jogosSalvos);
    }
    init();
  }, []);

  useEffect(() => {
    salvarJogos(jogos);
  }, [jogos]);

  if (adicionando) {
    return (
      <AddGameScreen
        onSave={(novoJogo) => {
          setJogos(prev => [...prev, novoJogo]);
          setAdicionando(false);
        }}
        onCancel={() => setAdicionando(false)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloTela}>🎮 Jogando</Text>

      <FlatList
        data={jogosJogando}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <GameCard game={item} />}
      />

      <TouchableOpacity style={styles.botao} onPress={() => setAdicionando(true)}>
        <Text style={styles.botaoTexto}>+ Adicionar jogo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    padding: 20,
  },
  tituloTela: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  botao: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 60
  },
  botaoTexto: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
});

