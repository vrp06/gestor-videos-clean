import { useEffect, useState } from 'react';

import {
    FlatList,
    StyleSheet,
    Text,
    View
} from 'react-native';

import {
    collection,
    onSnapshot,
    orderBy,
    query,
    where
} from 'firebase/firestore';

import { auth, db } from '../config/firebase';

import VideoCard from '../components/VideoCard';

export default function FavoritesScreen({ navigation }) {

  const [videos, setVideos] = useState([]);

  useEffect(() => {

    const q = query(
      collection(db, 'videos'),
      where('favorite', '==', true),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setVideos(data);

    });

    return unsubscribe;

  }, []);

  return (

    <View style={styles.container}>

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <VideoCard
            video={item}
            onPress={() =>
              navigation.navigate('VideoPlayer', {
                video: item
              })
            }
          />

        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hi ha vídeos favorits
          </Text>
        }
      />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f2f2f2'
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16
  }

});