import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditarManutencaoScreen({ route, navigation }: any) {
  const { manutencao } = route.params;
  const [tipo, setTipo] = useState(manutencao.tipo);
  const [data, setData] = useState(manutencao.data);
  const [descricao, setDescricao] = useState(manutencao.descricao);
  const [custo, setCusto] = useState(manutencao.custo.toString());

  async function salvarEdicao() {
    try {
      const stored = await AsyncStorage.getItem("manutencoes");
      if (stored) {
        const lista = JSON.parse(stored);
        const atualizada = lista.map((m: any) =>
          m.id === manutencao.id ? { ...m, tipo, data, descricao, custo: parseFloat(custo) } : m
        );
        await AsyncStorage.setItem("manutencoes", JSON.stringify(atualizada));
        Alert.alert("Sucesso", "Manutenção atualizada!");
        navigation.goBack();
      }
    } catch (e) {
      Alert.alert("Erro", "Não foi possível atualizar a manutenção.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Manutenção</Text>
      <TextInput
        style={styles.input}
        placeholder="Tipo"
        value={tipo}
        onChangeText={setTipo}
      />
      <TextInput
        style={styles.input}
        placeholder="Data"
        value={data}
        onChangeText={setData}
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />
      <TextInput
        style={styles.input}
        placeholder="Custo"
        value={custo}
        onChangeText={setCusto}
        keyboardType="numeric"
      />
      <Button title="Salvar Alterações" onPress={salvarEdicao} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
});
