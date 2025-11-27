import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Image, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    try {
      const storedUsers = await AsyncStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];

      const emailNorm = email.trim().toLowerCase();
      const user = users.find((u: any) => u.email === emailNorm && u.senha === senha);

      if (user) {
        await AsyncStorage.setItem("currentUser", JSON.stringify(user));
        navigation.reset({ index: 0, routes: [{ name: "Main" }] });
      } else {
        Alert.alert("Erro", "E-mail ou senha incorretos.");
      }
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Falha ao tentar login.");
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.logo} />
      <Text style={styles.title}>🚜 MeuAppAgro</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <View style={styles.buttons}>
        <Button title="Entrar" onPress={handleLogin} />
        <View style={{ height: 10 }} />
        <Button title="Criar Conta" onPress={() => navigation.navigate("Register")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff" },
  logo: { width: 150, height: 150, marginBottom: 20, resizeMode: "contain" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 30, color: "#2e7d32" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 15, width: "100%" },
  buttons: { width: "100%", marginTop: 10 },
});
