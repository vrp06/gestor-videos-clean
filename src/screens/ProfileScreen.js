import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import { signOut } from 'firebase/auth';

import { auth } from '../config/firebase';

export default function ProfileScreen({ navigation }) {

  const logout = async () => {

    await signOut(auth);

    navigation.replace('Login');

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Perfil Usuari
      </Text>

      <Text style={styles.email}>
        {auth.currentUser?.email}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={logout}
      >

        <Text style={styles.buttonText}>
          Logout
        </Text>

      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },

  email: {
    fontSize: 18,
    marginBottom: 30
  },

  button: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 10,
    width: '80%'
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

});