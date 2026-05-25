import { TouchableOpacity, Text, View, Image } from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

export default function VideoCard({ video, onPress }) {

  const toggleFavorite = async () => {

    await updateDoc(doc(db, 'videos', video.id), {
      favorite: !video.favorite
    });

  };

  return (
    <TouchableOpacity onPress={onPress} style={{ marginBottom: 10 }}>

      <Image
  source={{ uri: video.thumbnail }}
  style={{ width: '100%', height: 180, borderRadius: 10 }}
  resizeMode="cover"
/>

      <Text>{video.title}</Text>
      <Text>{new Date(video.createdAt?.seconds * 1000).toLocaleDateString()}</Text>

      <TouchableOpacity onPress={toggleFavorite}>
        <Text style={{ color: 'gold', fontSize: 18 }}>
          {video.favorite ? '★ Favorit' : '☆ Afegir favorit'}
        </Text>
      </TouchableOpacity>

    </TouchableOpacity>
  );
}