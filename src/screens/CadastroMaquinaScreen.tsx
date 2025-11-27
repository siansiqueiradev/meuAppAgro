import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CadastroMaquinaScreen({ navigation }: any) {
  const [nome, setNome] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");

  async function salvarMaquina() {
    if (!nome || !fabricante || !modelo || !ano) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    // gera um id simples
    const nova = { id: Date.now().toString(), nome, fabricante, modelo, ano };

    try {
      const stored = await AsyncStorage.getItem("maquinas");
      const maquinas = stored ? JSON.parse(stored) : [];
      maquinas.push(nova);
      await AsyncStorage.setItem("maquinas", JSON.stringify(maquinas));

      Alert.alert("Sucesso", "Máquina cadastrada!");
      // limpa os campos
      setNome("");
      setFabricante("");
      setModelo("");
      setAno("");
      // volta para a aba "Máquinas"
      navigation.navigate("Máquinas");
    } catch (e) {
      Alert.alert("Erro", "Falha ao salvar a máquina.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Máquina</Text>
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
      <Button title="Salvar" onPress={salvarMaquina} />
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
