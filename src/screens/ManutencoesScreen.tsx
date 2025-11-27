import React, { useCallback, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

export default function ManutencoesScreen({ navigation }: any) {
  const [manutencoes, setManutencoes] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const stored = await AsyncStorage.getItem("manutencoes");
        setManutencoes(stored ? JSON.parse(stored) : []);
      })();
    }, [])
  );

  async function excluir(id: string) {
    Alert.alert("Confirmar", "Excluir esta manutenção?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          const novas = manutencoes.filter((m) => m.id !== id);
          await AsyncStorage.setItem("manutencoes", JSON.stringify(novas));
          setManutencoes(novas);
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Button title="➕ Nova Manutenção" onPress={() => navigation.navigate("CadastroManutencao")} />

      <FlatList
        data={manutencoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.maquina || "Sem nome"}</Text>
            <Text>📝 {item.descricao || "Sem descrição"}</Text>
            <Text>💰 R$ {(item.custo || 0).toFixed(2)}</Text>

            <View style={styles.actions}>
              <Button title="Editar" onPress={() => navigation.navigate("EditarManutencao", { manutencao: item })} />
              <Button title="Excluir" color="red" onPress={() => excluir(item.id)} />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma manutenção cadastrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  card: { backgroundColor: "#f2f2f2", padding: 15, borderRadius: 8, marginVertical: 8 },
  nome: { fontSize: 18, fontWeight: "bold" },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: "gray" },
});
