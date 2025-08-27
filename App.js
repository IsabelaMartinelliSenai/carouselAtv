import { StatusBar } from 'expo-status-bar';

import { Text, View } from 'react-native';

//IMPORT PAGES
import home from './src/pages/home';
import login from './src/pages/login';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';

import { getItem } from './src/components/AsyncStorage';

const Stack = createNativeStackNavigator()

export default function App() {
  const [showLogin, setShowLogin] = useState(null)

  useEffect(() => {
    checkIfAlreadyLoged();
  }, [])

  const checkIfAlreadyLoged = async () => {
    let loged = await getItem('loged')
    if (loged === '1') {
      setShowLogin(false)
    } else {
      setShowLogin(true)
    }
  }

  if (showLogin === null) {
    return null
  }

  if (showLogin) {
    return (
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName='login'
        >
          <Stack.Screen name='login' component={login} options={{ headerShown: false }} />
          <Stack.Screen name='home' component={home} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  } else {
    return (
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName='home'
        >
          <Stack.Screen name='login' component={login} options={{ headerShown: false }} />
          <Stack.Screen name='home' component={home} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

}


