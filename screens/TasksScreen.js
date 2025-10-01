
import React, { useContext, useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, Button, Alert } from "react-native";
import { ProjectContext } from "../context/ProjectContext";
import { db } from "../firebase";
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove, deleteDoc } from "firebase/firestore";

export default function TasksScreen({ navigation }) {
  const { selectedProject, setSelectedProject } = useContext(ProjectContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!selectedProject) return;

    const projectRef = doc(db, "projects", selectedProject.id);
    const unsub = onSnapshot(projectRef, (docSnap) => {
      if (!docSnap.exists()) {
        Alert.alert("Project Deleted", "This project has been deleted.");
        setSelectedProject(null);
        navigation.goBack();
        return;
      }
      setTasks(docSnap.data().tasks || []);
    });

    return unsub;
  }, [selectedProject]);

  const addTask = async () => {
    if (!newTask.trim()) return;
    const projectRef = doc(db, "projects", selectedProject.id);
    await updateDoc(projectRef, {
      tasks: arrayUnion(newTask)
    });
    setNewTask("");
  };

  const deleteTask = async (task) => {
    const projectRef = doc(db, "projects", selectedProject.id);
    await updateDoc(projectRef, {
      tasks: arrayRemove(task)
    });
  };

  if (!selectedProject) return <Text>Loading...</Text>;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>{selectedProject.name} Tasks</Text>
      {tasks.length === 0 && <Text>No tasks found for this project.</Text>}
      <FlatList
        data={tasks}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 8 }}>
            <Text>{item}</Text>
            <Button title="Delete" onPress={() => deleteTask(item)} />
          </View>
        )}
      />
      <TextInput
        placeholder="New Task"
        value={newTask}
        onChangeText={setNewTask}
        style={{ borderWidth: 1, padding: 8, marginVertical: 12 }}
      />
      <Button title="Add Task" onPress={addTask} />
    </View>
  );
}
