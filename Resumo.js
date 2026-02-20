import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
} from "react-native";

export default function Resumo({
  visivel,
  cliente,
  aoFechar,
  aoAdicionarPedido,
  menuItems,
}) {
  if (!cliente) return null;

  const total = cliente.pedidos.reduce(
    (acc, curr) => acc + Number(curr.valor),
    0
  );

  const adicionarDoMenu = (item) => {
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();
    const hora = String(agora.getHours()).padStart(2, "0");
    const min = String(agora.getMinutes()).padStart(2, "0");

    const dataFormatada = `${dia}/${mes}/${ano} às ${hora}:${min}`;

    aoAdicionarPedido(cliente.id, item.nome, item.preco, dataFormatada);
  };

  return (
    <Modal visible={visivel} animationType="slide" onRequestClose={aoFechar}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{cliente.name}</Text>
          <Text style={styles.subtitle}>{cliente.telefone}</Text>
          <TouchableOpacity onPress={aoFechar} style={styles.closeButton}>
            <Text style={styles.closeText}>Fechar X</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.totalLabel}>Total a Pagar</Text>
          <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
        </View>

        <Text style={styles.sectionTitle}>Adicionar do Menu</Text>

        <FlatList
          data={menuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => adicionarDoMenu(item)}
            >
              <Text style={styles.menuName}>{item.nome}</Text>
              <Text style={styles.menuPrice}>
                R$ {Number(item.preco).toFixed(2)}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum item cadastrado no Menu.</Text>
          }
        />

        <Text style={styles.sectionTitle}>Histórico</Text>

        <FlatList
          data={cliente.pedidos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <View>
                <Text style={styles.itemName}>• {item.nomeComida}</Text>
                <Text style={styles.itemDate}>{item.data}</Text>
              </View>
              <Text style={styles.itemValue}>
                R$ {Number(item.valor).toFixed(2)}
              </Text>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum consumo ainda.</Text>
          }
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },

  header: { marginBottom: 20, marginTop: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#333" },
  subtitle: { fontSize: 16, color: "#666" },
  closeButton: { position: "absolute", top: 5, right: 0 },
  closeText: { color: "red", fontWeight: "bold", fontSize: 16 },

  summaryCard: {
    backgroundColor: "#333",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  totalLabel: { color: "#ccc", fontSize: 16 },
  totalValue: { color: "#4cd137", fontSize: 32, fontWeight: "bold" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
    color: "#444",
  },

  menuItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#eee",
  },
  menuName: { fontSize: 16, fontWeight: "500" },
  menuPrice: { fontSize: 16, fontWeight: "bold", color: "#2ecc71" },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  itemName: { fontSize: 16, color: "#333" },
  itemDate: { fontSize: 12, color: "#888" },
  itemValue: { fontSize: 16, fontWeight: "bold", color: "#333" },

  empty: { textAlign: "center", color: "#999", marginVertical: 20 },
});
