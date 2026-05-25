import { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import {
    addDoc,
    collection,
    onSnapshot
} from 'firebase/firestore';

import { auth, db } from '../config/firebase';

export default function ListsScreen({ navigation }) {

  const [lists, setLists] = useState([]);
  const [newList, setNewList] = useState('');

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, 'lists'),
      (snapshot) => {

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        // Només mostrar llistes de l'usuari actual
        const filteredLists = data.filter(
          (list) => list.userId === auth.currentUser.uid
        );

        setLists(filteredLists);
      }
    );

    return unsubscribe;

  }, []);

  const addList = async () => {

    if (!newList.trim()) {
      Alert.alert('Error', 'Introdueix un nom per la llista');
      return;
    }

    try {

      await addDoc(collection(db, 'lists'), {
        name: newList,
        userId: auth.currentUser.uid,
        createdAt: new Date()
      });

      setNewList('');

      Alert.alert('Correcte', 'Llista creada');

    } catch (error) {

      Alert.alert('Error', error.message);

    }
  };

  const renderList = ({ item }) => {

    return (

      <TouchableOpacity
        style={styles.listItem}
        onPress={() =>
          navigation.navigate('ListDetail', {
            list: item
          })
        }
      >

        <Text style={styles.listTitle}>
          {item.name}
        </Text>

      </TouchableOpacity>

    );
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Les meves llistes
      </Text>

      <TextInput
        placeholder="Nom de la nova llista"
        value={newList}
        onChangeText={setNewList}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={addList}
      >

        <Text style={styles.buttonText}>
          Afegir llista
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addVideoButton}
        onPress={() => navigation.navigate('AddVideo')}
      >

        <Text style={styles.buttonText}>
          Afegir vídeo
        </Text>

      </TouchableOpacity>

      <FlatList
        data={lists}
        keyExtractor={(item) => item.id}
        renderItem={renderList}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hi ha llistes creades
          </Text>
        }
      />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2'
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },

  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  addVideoButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  listItem: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3
  },

  listTitle: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: 'gray'
  }

});