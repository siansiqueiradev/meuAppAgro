import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import MinhasMaquinasScreen from "../screens/MinhasMaquinasScreen";
import CadastroMaquinaScreen from "../screens/CadastroMaquinaScreen";
import ManutencoesScreen from "../screens/ManutencoesScreen";
import RelatoriosScreen from "../screens/RelatoriosScreen";
import ConfiguracoesScreen from "../screens/ConfiguracoesScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "apps";
          if (route.name === "Máquinas") iconName = "construct";
          else if (route.name === "Cadastrar") iconName = "add-circle";
          else if (route.name === "Manutenções") iconName = "build";
          else if (route.name === "Relatórios") iconName = "bar-chart";
          else if (route.name === "Configurações") iconName = "settings";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Máquinas" component={MinhasMaquinasScreen} />
      <Tab.Screen name="Cadastrar" component={CadastroMaquinaScreen} />
      <Tab.Screen name="Manutenções" component={ManutencoesScreen} />
      <Tab.Screen name="Relatórios" component={RelatoriosScreen} />
      <Tab.Screen name="Configurações" component={ConfiguracoesScreen} />
    </Tab.Navigator>
  );
}
