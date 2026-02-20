import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Boulevard from "../screens/Boulevard";
import Catuai from "../screens/Catuai";
import Aurora from "../screens/Aurora";
import Menu from "../screens/Menu";

const Tab = createBottomTabNavigator();

export default function CustomBottomTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,

        tabBarStyle: {
          position: "absolute",
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 5,
          backgroundColor: "#ffffff",
          borderRadius: 15,
          height: 70,
          ...styles.shadow,
        },

        tabBarIcon: ({ focused }) => {
          let letter;

          if (route.name === "Menu") letter = "M";
          if (route.name === "Catuai") letter = "C";
          if (route.name === "Aurora") letter = "A";
          if (route.name === "Boulevard") letter = "B";

          return (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: focused ? "#e32f45" : "transparent",
                width: 50,
                height: 50,
                borderRadius: 25,
              }}
            >
              <Text
                style={{
                  color: focused ? "#ffffff" : "#748c94",
                  fontSize: 22,
                  fontWeight: "bold",
                }}
              >
                {letter}
              </Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Menu" component={Menu} />
      <Tab.Screen name="Catuai" component={Catuai} />
      <Tab.Screen name="Aurora" component={Aurora} />
      <Tab.Screen name="Boulevard" component={Boulevard} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: "#7F5DF0",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
});
