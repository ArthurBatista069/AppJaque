import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
  Alert,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Resumo from "./Resumo";

export default function BoulevardScreen() {
  const [folders, setFolders] = useState([]);
  const [newFolder, setNewFolder] = useState("");
  const [expandedFolderIndex, setExpandedFolderIndex] = useState(null);

  const [newPerson, setNewPerson] = useState("");
  const [newPersonPhone, setNewPersonPhone] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [selectedFolderIndex, setSelectedFolderIndex] = useState(null);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editType, setEditType] = useState(null);
  const [editIndexes, setEditIndexes] = useState({
    folder: null,
    person: null,
  });
  const [tempName, setTempName] = useState("");
  const [tempPhone, setTempPhone] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
  }, [folders]);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem("@boulevard_data_v2");
      if (jsonValue != null) {
        setFolders(JSON.parse(jsonValue));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveData = async () => {
    try {
      const jsonValue = JSON.stringify(folders);
      await AsyncStorage.setItem("@boulevard_data_v2", jsonValue);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddFolder = () => {
    if (newFolder.trim() === "") return;
    const folderObj = {
      id: Date.now().toString(),
      name: newFolder,
      people: [],
    };
    setFolders([...folders, folderObj]);
    setNewFolder("");
    Keyboard.dismiss();
  };

  const handleAddPerson = (folderIndex) => {
    if (newPerson.trim() === "") return;
    const updatedFolders = [...folders];
    updatedFolders[folderIndex].people.push({
      id: Date.now().toString(),
      name: newPerson,
      telefone: newPersonPhone,
      pedidos: [],
    });
    setFolders(updatedFolders);
    setNewPerson("");
    setNewPersonPhone("");
  };

  const handleOpenFicha = (person, folderIndex) => {
    setSelectedPerson(person);
    setSelectedFolderIndex(folderIndex);
    setModalVisible(true);
  };

  const handleAddOrderToPerson = (personId, item, valor, data) => {
    const updatedFolders = [...folders];
    const folder = updatedFolders[selectedFolderIndex];
    const personIndex = folder.people.findIndex((p) => p.id === personId);

    if (personIndex > -1) {
      folder.people[personIndex].pedidos.push({
        id: Date.now().toString(),
        nomeComida: item,
        valor: valor.replace(",", "."),
        data: data,
      });
      setFolders(updatedFolders);
      setSelectedPerson({ ...folder.people[personIndex] });
    }
  };

  const toggleFolder = (index) => {
    setExpandedFolderIndex(expandedFolderIndex === index ? null : index);
    setNewPerson("");
    setNewPersonPhone("");
  };

  const confirmDeleteFolder = (index) => {
    Alert.alert(
      "Excluir Loja",
      "Tem certeza? Isso apagará todas as pessoas e pedidos desta loja.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            const updated = [...folders];
            updated.splice(index, 1);
            setFolders(updated);
          },
        },
      ]
    );
  };

  const confirmDeletePerson = (folderIndex, personIndex) => {
    Alert.alert(
      "Excluir Pessoa",
      "Tem certeza que deseja remover esta pessoa?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            const updated = [...folders];
            updated[folderIndex].people.splice(personIndex, 1);
            setFolders(updated);
          },
        },
      ]
    );
  };

  const startEditFolder = (index) => {
    setEditType("folder");
    setEditIndexes({ folder: index, person: null });
    setTempName(folders[index].name);
    setEditModalVisible(true);
  };

  const startEditPerson = (folderIndex, personIndex) => {
    const p = folders[folderIndex].people[personIndex];
    setEditType("person");
    setEditIndexes({ folder: folderIndex, person: personIndex });
    setTempName(p.name);
    setTempPhone(p.telefone || "");
    setEditModalVisible(true);
  };

  const saveEdit = () => {
    const updated = [...folders];
    if (editType === "folder") {
      updated[editIndexes.folder].name = tempName;
    } else if (editType === "person") {
      const p = updated[editIndexes.folder].people[editIndexes.person];
      p.name = tempName;
      p.telefone = tempPhone;
    }
    setFolders(updated);
    setEditModalVisible(false);
  };

  const handleLongPressFolder = (index) => {
    Alert.alert("Opções da Loja", "O que deseja fazer?", [
      { text: "Editar Nome", onPress: () => startEditFolder(index) },
      {
        text: "Excluir",
        onPress: () => confirmDeleteFolder(index),
        style: "destructive",
      },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  const handleLongPressPerson = (folderIndex, personIndex) => {
    Alert.alert("Opções da Pessoa", "O que deseja fazer?", [
      {
        text: "Editar Dados",
        onPress: () => startEditPerson(folderIndex, personIndex),
      },
      {
        text: "Excluir",
        onPress: () => confirmDeletePerson(folderIndex, personIndex),
        style: "destructive",
      },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Boulevard</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nova Loja"
          value={newFolder}
          onChangeText={setNewFolder}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddFolder}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={folders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item, index }) => (
          <View style={styles.folderCard}>
            <TouchableOpacity
              style={styles.folderHeader}
              onPress={() => toggleFolder(index)}
              onLongPress={() => handleLongPressFolder(index)}
            >
              <Text style={styles.folderTitle}>📁 {item.name}</Text>
              <Text style={styles.arrow}>
                {expandedFolderIndex === index ? "▼" : "▶"}
              </Text>
            </TouchableOpacity>

            {expandedFolderIndex === index && (
              <View style={styles.folderContent}>
                {item.people.map((person, pIndex) => {
                  const totalDevido = person.pedidos.reduce(
                    (acc, cur) => acc + Number(cur.valor),
                    0
                  );

                  return (
                    <TouchableOpacity
                      key={person.id}
                      style={styles.personRow}
                      onPress={() => handleOpenFicha(person, index)}
                      onLongPress={() => handleLongPressPerson(index, pIndex)}
                    >
                      <View>
                        <Text style={styles.personName}>👤 {person.name}</Text>
                        {person.telefone ? (
                          <Text style={styles.personPhone}>
                            {person.telefone}
                          </Text>
                        ) : null}
                      </View>
                      <Text
                        style={
                          totalDevido > 0 ? styles.debtRed : styles.debtGreen
                        }
                      >
                        R$ {totalDevido.toFixed(2)}
                      </Text>
                    </TouchableOpacity>
                  );
                })}

                <View style={styles.addPersonContainer}>
                  <TextInput
                    style={styles.personInputName}
                    placeholder="Nome..."
                    value={newPerson}
                    onChangeText={setNewPerson}
                  />
                  <TextInput
                    style={styles.personInputPhone}
                    placeholder="Tel..."
                    value={newPersonPhone}
                    onChangeText={setNewPersonPhone}
                    keyboardType="phone-pad"
                  />
                  <TouchableOpacity
                    style={styles.addPersonButton}
                    onPress={() => handleAddPerson(index)}
                  >
                    <Text style={styles.addPersonText}>Add</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}
      />

      <Resumo
        visivel={modalVisible}
        cliente={selectedPerson}
        aoFechar={() => setModalVisible(false)}
        aoAdicionarPedido={handleAddOrderToPerson}
      />

      <Modal
        visible={editModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Editar {editType === "folder" ? "Loja" : "Pessoa"}
            </Text>

            <TextInput
              style={styles.modalInput}
              value={tempName}
              onChangeText={setTempName}
              placeholder="Nome"
            />

            {editType === "person" && (
              <TextInput
                style={styles.modalInput}
                value={tempPhone}
                onChangeText={setTempPhone}
                placeholder="Telefone"
                keyboardType="phone-pad"
              />
            )}

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalBtnCancel}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.modalBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnSave} onPress={saveEdit}>
                <Text style={styles.modalBtnText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#333" },
  inputContainer: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addButton: {
    backgroundColor: "#e32f45",
    width: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginLeft: 10,
  },
  addButtonText: { color: "#fff", fontSize: 24, fontWeight: "bold" },
  folderCard: {
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  folderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  folderTitle: { fontSize: 18, fontWeight: "600" },
  arrow: { fontSize: 18, color: "#999" },
  folderContent: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  personRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  personName: { fontSize: 16, color: "#333", fontWeight: "500" },
  personPhone: { fontSize: 12, color: "#888" },
  debtRed: { color: "#e32f45", fontWeight: "bold" },
  debtGreen: { color: "#2ecc71", fontWeight: "bold" },

  addPersonContainer: { flexDirection: "row", marginTop: 15, gap: 5 },
  personInputName: {
    flex: 2,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#eee",
  },
  personInputPhone: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#eee",
  },
  addPersonButton: {
    backgroundColor: "#4cd137",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 5,
  },
  addPersonText: { color: "#fff", fontWeight: "bold" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalBtnCancel: {
    backgroundColor: "#999",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 5,
  },
  modalBtnSave: {
    backgroundColor: "#e32f45",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginLeft: 5,
  },
  modalBtnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
