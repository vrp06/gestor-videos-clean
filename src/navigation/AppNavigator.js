import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddVideoScreen from '../screens/AddVideoScreen';
import ListDetailScreen from '../screens/ListDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ListDetail"
          component={ListDetailScreen}
          options={{ title: 'Llista' }}
        />

        <Stack.Screen
          name="AddVideo"
          component={AddVideoScreen}
          options={{ title: 'Afegir vídeo' }}
        />

        <Stack.Screen
          name="VideoPlayer"
          component={VideoPlayerScreen}
          options={{ title: 'Reproductor' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}