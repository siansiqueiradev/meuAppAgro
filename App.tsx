import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./src/navigation/TabNavigator";

// Telas de auth
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

// Telas extras fora das abas
import EditarPerfilScreen from "./src/screens/EditarPerfilScreen";
import CadastroManutencaoScreen from "./src/screens/CadastroManutencaoScreen";
import EditarManutencaoScreen from "./src/screens/EditarManutencaoScreen"; // se não tiver, crie depois ou remova esta linha
import EditarMaquinaScreen from "./src/screens/EditarMaquinaScreen";       // se não tiver, crie depois ou remova esta linha

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        {/* Auth */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* Abas */}
        <Stack.Screen name="Main" component={TabNavigator} />

        {/* Extras */}
        <Stack.Screen
          name="EditarPerfil"
          component={EditarPerfilScreen}
          options={{ headerShown: true, title: "Editar Perfil" }}
        />
        <Stack.Screen
          name="CadastroManutencao"
          component={CadastroManutencaoScreen}
          options={{ headerShown: true, title: "Nova Manutenção" }}
        />
        <Stack.Screen
          name="EditarManutencao"
          component={EditarManutencaoScreen}
          options={{ headerShown: true, title: "Editar Manutenção" }}
        />
        <Stack.Screen
          name="EditarMaquina"
          component={EditarMaquinaScreen}
          options={{ headerShown: true, title: "Editar Máquina" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
