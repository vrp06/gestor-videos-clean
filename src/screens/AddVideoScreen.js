import { useEffect, useState } from 'react';

import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Switch
} from 'react-native';

import {
  collection,
  addDoc,
  getDocs
} from 'firebase/firestore';

import { Picker } from '@react-native-picker/picker';

import { auth, db } from '../config/firebase';

import { getYoutubeThumbnail } from '../services/videoService';

export default function AddVideoScreen({ navigation }) {

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  const [lists, setLists] = useState([]);
  const [selectedList, setSelectedList] = useState('');

  const [newListName, setNewListName] = useState('');

  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    loadLists();
  }, []);

  const loadLists = async () => {

    const snapshot = await getDocs(collection(db, 'lists'));

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const userLists = data.filter(
      l => l.userId === auth.currentUser.uid
    );

    setLists(userLists);

    if (userLists.length > 0) {
      setSelectedList(userLists[0].id);
    }
  };

  const createListIfNeeded = async () => {

    if (newListName.trim() === '') return selectedList;

    const docRef = await addDoc(collection(db, 'lists'), {
      name: newListName,
      userId: auth.currentUser.uid,
      createdAt: new Date()
    });

    return docRef.id;
  };

  const saveVideo = async () => {

    if (!title || !url) {
      Alert.alert('Error', 'Omple tots els camps');
      return;
    }

    try {

      const finalListId = await createListIfNeeded();

      await addDoc(collection(db, 'videos'), {
        title,
        url,
        listId: finalListId,
        favorite,
        userId: auth.currentUser.uid,
        thumbnail: getYoutubeThumbnail(url),
        createdAt: new Date()
      });

      Alert.alert('Correcte', 'Vídeo afegit');

      navigation.goBack();

    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (

    <View style={styles.container}>

      <TextInput
        placeholder="Títol del vídeo"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="URL del vídeo"
        value={url}
        onChangeText={setUrl}
        style={styles.input}
      />

      <Text style={styles.label}>
        Crear nova llista (opcional)
      </Text>

      <TextInput
        placeholder="Nom nova llista"
        value={newListName}
        onChangeText={setNewListName}
        style={styles.input}
      />

      <Text style={styles.label}>
        O selecciona una existent
      </Text>

      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={selectedList}
          onValueChange={setSelectedList}
        >

          {lists.map(list => (
            <Picker.Item
              key={list.id}
              label={list.name}
              value={list.id}
            />
          ))}

        </Picker>

      </View>

      <View style={styles.favoriteContainer}>

        <Text>Afegir a favorits</Text>

        <Switch
          value={favorite}
          onValueChange={setFavorite}
        />

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={saveVideo}
      >

        <Text style={styles.buttonText}>
          Guardar vídeo
        </Text>

      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: 'bold'
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15
  },

  favoriteContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20
  },

  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

});