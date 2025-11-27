import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

export default function EditarPerfilScreen({ navigation }: any) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [foto, setFoto] = useState<string | null>(null);

  useEffect(() => {
    async function carregarUsuario() {
      const storedUser = await AsyncStorage.getItem("currentUser");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setNome(user.nome || "");
        setEmail(user.email || "");
        setSenha(user.senha || "");
        setFoto(user.foto || null);
      }
    }
    carregarUsuario();
  }, []);

  async function escolherImagem() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  }

  async function salvarAlteracoes() {
    try {
      const storedUsers = await AsyncStorage.getItem("users");
      let users = storedUsers ? JSON.parse(storedUsers) : [];

      const currentUser = await AsyncStorage.getItem("currentUser");
      if (!currentUser) return;

      const parsedUser = JSON.parse(currentUser);

      // Atualiza os dados no array de usuários
      users = users.map((u: any) =>
        u.email === parsedUser.email ? { ...u, nome, senha, foto } : u
      );

      await AsyncStorage.setItem("users", JSON.stringify(users));

      const atualizado = { ...parsedUser, nome, senha, foto };
      await AsyncStorage.setItem("currentUser", JSON.stringify(atualizado));

      Alert.alert("Sucesso", "Perfil atualizado com sucesso!");
      navigation.goBack();
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível atualizar o perfil.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Perfil</Text>

      {foto && <Image source={{ uri: foto }} style={styles.foto} />}

      <Button title="Escolher Imagem" onPress={escolherImagem} />

      <Text style={styles.label}>Nome</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} />

      <Text style={styles.label}>E-mail (não editável)</Text>
      <TextInput
        style={[styles.input, { backgroundColor: "#eee" }]}
        value={email}
        editable={false}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Button title="Salvar Alterações" onPress={salvarAlteracoes} />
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
  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    alignSelf: "center",
  },
});
