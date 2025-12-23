import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { Game } from "../types/Game";

type Props = {
  onSave: (game: Game) => void;
  onCancel: () => void;
};

export function AddGameScreen({ onSave, onCancel }: Props) {
  const [titulo, setTitulo] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [status, setStatus] = useState<Game["status"]>("JOGANDO");

  const handleSalvar = () => {
    if (!titulo.trim()) return;

    const novoJogo: Game = {
      id: Date.now().toString(),
      titulo,
      plataforma,
      status,
    };

    onSave(novoJogo);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Adicionar jogo</Text>

      <TextInput
        placeholder="Título do jogo"
        placeholderTextColor="#9ca3af"
        value={titulo}
        onChangeText={setTitulo}
        style={styles.input}
      />

      <TextInput
        placeholder="Plataforma (PC, PS5...)"
        placeholderTextColor="#9ca3af"
        value={plataforma}
        onChangeText={setPlataforma}
        style={styles.input}
      />

      <View style={styles.statusContainer}>
        {["JOGANDO", "VOU_JOGAR", "ZERADO"].map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.statusBotao,
              status === s && styles.statusSelecionado,
            ]}
            onPress={() => setStatus(s as Game["status"])}
          >
            <Text style={styles.statusTexto}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.botaoSalvar} onPress={handleSalvar}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onCancel}>
        <Text style={styles.cancelar}>Cancelar</Text>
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
  titulo: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#1f2933",
    color: "#fff",
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  statusBotao: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: "#374151",
  },
  statusSelecionado: {
    backgroundColor: "#22c55e",
  },
  statusTexto: {
    color: "#fff",
    fontSize: 12,
  },
  botaoSalvar: {
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  botaoTexto: {
    color: "#000",
    fontWeight: "bold",
  },
  cancelar: {
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 16,
  },
});
