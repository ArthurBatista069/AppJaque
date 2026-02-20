import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

export default function Menu() {
  const [item, setItem] = useState("");
  const [valor, setValor] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [lista, setLista] = useState([]);

  function adicionarItem() {
    if (item === "" || valor === "" || quantidade === "") return;

    setLista([
      ...lista,
      {
        id: Date.now().toString(),
        nome: item,
        preco: valor,
        quantidade: quantidade,
      },
    ]);

    setItem("");
    setValor("");
    setQuantidade("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Adicionar item</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do item"
        value={item}
        onChangeText={setItem}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor unitário"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarItem}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <View>
              <Text style={styles.textoItem}>{item.nome}</Text>
              <Text style={styles.textoQuantidade}>Qtd: {item.quantidade}</Text>
            </View>
            <Text style={styles.textoItem}>R$ {item.preco}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: "#e32f45",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  itemLista: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  textoItem: {
    fontSize: 16,
  },
  textoQuantidade: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
});
