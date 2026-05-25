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

import { db } from '../config/firebase';

import VideoCard from '../components/VideoCard';

export default function ListDetailScreen({
  route,
  navigation
}) {

  const { list } = route.params;

  const [videos, setVideos] = useState([]);

  useEffect(() => {

    const q = query(
      collection(db, 'videos'),
      where('listId', '==', list.id),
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
            No hi ha vídeos en aquesta llista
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