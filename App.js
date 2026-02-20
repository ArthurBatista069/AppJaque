import React, { useState, createContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import CustomBottomTab from "./navigator/CustomBottomTab";

export const GlobalContext = createContext({});

export default function App() {
  const [clientes, setClientes] = useState([]);

  const adicionarCliente = (nome, telefone) => {
    if (!nome) return;
    const novoCliente = {
      id: Date.now().toString(),
      nome,
      telefone,
      pedidos: [],
    };
    setClientes((prev) => [novoCliente, ...prev]);
  };

  const adicionarPedido = (clienteId, nomeComida, valor, data) => {
    setClientes((prevClientes) =>
      prevClientes.map((cliente) => {
        if (cliente.id === clienteId) {
          const novoPedido = {
            id: Date.now().toString(),
            nomeComida,
            valor,
            data: data || new Date().toLocaleString("pt-BR"),
          };

          return {
            ...cliente,
            pedidos: [novoPedido, ...cliente.pedidos],
          };
        }
        return cliente;
      })
    );
  };

  return (
    <GlobalContext.Provider
      value={{ clientes, adicionarCliente, adicionarPedido }}
    >
      <NavigationContainer>
        <CustomBottomTab />
        <StatusBar style="auto" />
      </NavigationContainer>
    </GlobalContext.Provider>
  );
}
