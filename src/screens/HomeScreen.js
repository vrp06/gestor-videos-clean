import {
    StyleSheet,
    Text,
    View
} from 'react-native';

import FavoritesScreen from './FavoritesScreen';

export default function HomeScreen({ navigation }) {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Vídeos Favorits
      </Text>

      <FavoritesScreen navigation={navigation} />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 15
  }

});