import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditarMaquinaScreen({ route, navigation }: any) {
  const { maquina } = route.params; // máquina passada da lista
  const [nome, setNome] = useState(maquina.nome);
  const [fabricante, setFabricante] = useState(maquina.fabricante);
  const [modelo, setModelo] = useState(maquina.modelo);
  const [ano, setAno] = useState(maquina.ano);

  async function salvarEdicao() {
    try {
      const stored = await AsyncStorage.getItem("maquinas");
      if (stored) {
        const lista = JSON.parse(stored);
        const atualizada = lista.map((m: any) =>
          m.id === maquina.id ? { ...m, nome, fabricante, modelo, ano } : m
        );
        await AsyncStorage.setItem("maquinas", JSON.stringify(atualizada));
        Alert.alert("Sucesso", "Máquina atualizada!");
        navigation.goBack(); // volta para lista de máquinas
      }
    } catch (e) {
      Alert.alert("Erro", "Não foi possível atualizar a máquina.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Máquina</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Fabricante"
        value={fabricante}
        onChangeText={setFabricante}
      />
      <TextInput
        style={styles.input}
        placeholder="Modelo"
        value={modelo}
        onChangeText={setModelo}
      />
      <TextInput
        style={styles.input}
        placeholder="Ano"
        value={ano}
        onChangeText={setAno}
        keyboardType="numeric"
      />
      <Button title="Salvar Alterações" onPress={salvarEdicao} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
});
