
import { View, Text, StyleSheet } from "react-native";
import { Game } from "../types/Game";

type Props = {
    game: Game;
};

export function GameCard({game}: Props) {
    return (
        <View style={StyleSheet.card}>
            <Text style={styles.titulo}>{game.titulo}</Text>
            <Text style={styles.plataforma}>{game.plataforma}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1f2933",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  titulo: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  plataforma: {
    color: "#9ca3af",
    marginTop: 4,
  },
});