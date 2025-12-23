import AsyncStorage from "@react-native-async-storage/async-storage";
import { Game } from "../types/Game";

const STORAGE_KEY = "@games";

export async function salvarJogos(jogos: Game[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(jogos));
  } catch (e) {
    console.error("Erro ao salvar jogos", e);
  }
}

export async function carregarJogos(): Promise<Game[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erro ao carregar jogos", e);
    return [];
  }
}
