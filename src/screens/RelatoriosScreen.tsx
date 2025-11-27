import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

export default function RelatoriosScreen() {
  const [manutencoes, setManutencoes] = useState<any[]>([]);
  const [totalGeral, setTotalGeral] = useState(0);

  async function carregarDados() {
    const stored = await AsyncStorage.getItem("manutencoes");
    const lista = stored ? JSON.parse(stored) : [];
    setManutencoes(lista);
    setTotalGeral(lista.reduce((acc: number, m: any) => acc + m.custo, 0));
  }

  // 🔄 Atualiza sempre que a tela for exibida
  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relatório Financeiro</Text>

      <FlatList
        data={manutencoes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.maquina || "Sem nome"}</Text>
            <Text style={styles.descricao}>
              📝 {item.descricao || "Sem descrição"}
            </Text>
            <Text style={styles.total}>
              💰 Gasto: R$ {(item.custo || 0).toFixed(2)}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma manutenção cadastrada.</Text>
        }
        ListFooterComponent={
          manutencoes.length > 0 ? (
            <View style={styles.geralBox}>
              <Text style={styles.geralText}>
                📊 Total geral: R$ {(totalGeral || 0).toFixed(2)}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  nome: { fontSize: 18, fontWeight: "bold" },
  descricao: { fontSize: 16, fontStyle: "italic", marginTop: 5, color: "#555" },
  total: { fontSize: 16, color: "#333", marginTop: 5 },
  empty: { textAlign: "center", marginTop: 20, fontSize: 16, color: "gray" },
  geralBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e6ffe6",
    borderRadius: 8,
  },
  geralText: { fontSize: 18, fontWeight: "bold", color: "#2e7d32" },
});
