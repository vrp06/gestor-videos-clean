import {
    StyleSheet,
    Text,
    TouchableOpacity
} from 'react-native';

export default function CustomButton({
  title,
  onPress
}) {

  return (

    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >

      <Text style={styles.text}>
        {title}
      </Text>

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  text: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

});