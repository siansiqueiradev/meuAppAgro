import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Maquina {
  id: string;
  nome: string;
  fabricante: string;
  modelo: string;
  ano: string;
}

export default function MinhasMaquinasScreen({ navigation }: any) {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);

  // Carregar lista de máquinas
  async function carregarMaquinas() {
    try {
      const stored = await AsyncStorage.getItem("maquinas");
      if (stored) {
        setMaquinas(JSON.parse(stored));
      } else {
        setMaquinas([]);
      }
    } catch (e) {
      console.log("Erro ao carregar máquinas:", e);
    }
  }

  // Sempre recarregar quando a aba for aberta
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", carregarMaquinas);
    return unsubscribe;
  }, [navigation]);

  // Excluir máquina
  async function excluirMaquina(id: string) {
    Alert.alert("Confirmar", "Deseja realmente excluir esta máquina?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            const stored = await AsyncStorage.getItem("maquinas");
            if (stored) {
              const lista = JSON.parse(stored).filter((m: Maquina) => m.id !== id);
              await AsyncStorage.setItem("maquinas", JSON.stringify(lista));
              setMaquinas(lista);
            }
          } catch (e) {
            Alert.alert("Erro", "Não foi possível excluir a máquina.");
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Máquinas</Text>

      {maquinas.length === 0 ? (
        <Text>Nenhuma máquina cadastrada ainda.</Text>
      ) : (
        <FlatList
          data={maquinas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text>
                  {item.fabricante} - {item.modelo} ({item.ano})
                </Text>
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <Button
                  title="Editar"
                  onPress={() => navigation.navigate("EditarMaquina", { maquina: item })}
                />
                <Button
                  title="Excluir"
                  color="red"
                  onPress={() => excluirMaquina(item.id)}
                />
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  nome: { fontSize: 16, fontWeight: "bold" },
});
