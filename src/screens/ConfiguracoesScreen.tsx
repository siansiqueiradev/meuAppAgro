import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Button, Image, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ConfiguracoesScreen({ navigation }: any) {
  const [usuario, setUsuario] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const storedUser = await AsyncStorage.getItem("currentUser");
      if (storedUser) setUsuario(JSON.parse(storedUser));
    })();
  }, []);

  async function handleLogout() {
    try {
      await AsyncStorage.removeItem("currentUser");
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível sair.");
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo.png")} style={styles.avatar} />
      <Text style={styles.title}>Olá, {usuario?.nome || "Usuário"} 👋</Text>
      <Text style={styles.subtitle}>{usuario?.email}</Text>

      <View style={styles.buttons}>
        <Button title="Editar Perfil" onPress={() => navigation.navigate("EditarPerfil")} />
        <View style={{ height: 15 }} />
        <Button title="Sair" color="red" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fff" },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20, resizeMode: "contain" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "gray", marginBottom: 20 },
  buttons: { width: "100%", marginTop: 20 },
});
