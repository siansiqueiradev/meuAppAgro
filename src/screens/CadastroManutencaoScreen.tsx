import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CadastroManutencaoScreen({ navigation }: any) {
  const [maquina, setMaquina] = useState("");
  const [descricao, setDescricao] = useState("");
  const [custo, setCusto] = useState("");

  async function salvarManutencao() {
    if (!descricao || !custo) {
      Alert.alert("Erro", "Preencha a descrição e o custo!");
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("manutencoes");
      let manutencoes = stored ? JSON.parse(stored) : [];

      const novaManutencao = {
        id: Date.now().toString(),
        maquina: maquina || "Máquina sem nome", // evita undefined
        descricao,
        custo: parseFloat(custo) || 0,
      };

      manutencoes.push(novaManutencao);
      await AsyncStorage.setItem("manutencoes", JSON.stringify(manutencoes));

      Alert.alert("Sucesso", "Manutenção cadastrada!");
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível salvar a manutenção.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar Manutenção</Text>

      <Text style={styles.label}>Máquina</Text>
      <TextInput
        style={styles.input}
        value={maquina}
        onChangeText={setMaquina}
        placeholder="Ex: Trator, Colheitadeira..."
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Ex: Troca de óleo"
      />

      <Text style={styles.label}>Custo (R$)</Text>
      <TextInput
        style={styles.input}
        value={custo}
        onChangeText={setCusto}
        keyboardType="numeric"
        placeholder="Ex: 500"
      />

      <Button title="Salvar" onPress={salvarManutencao} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  label: { fontSize: 16, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    marginBottom: 15,
  },
});
