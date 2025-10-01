
import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { db } from "../firebase";
import { collection, onSnapshot, doc, deleteDoc } from "firebase/firestore";
import { ProjectContext } from "../context/ProjectContext";

export default function ProjectsScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const { setSelectedProject } = useContext(ProjectContext);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "projects"), (snapshot) => {
      const projList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projList);
    });
    return unsub;
  }, []);

  const openProject = (project) => {
    setSelectedProject(project);
    navigation.navigate("Tasks");
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openProject(item)}>
            <View style={{ padding: 12, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: 18 }}>{item.name}</Text>
              <Text>{item.tasks?.length || 0} tasks</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
