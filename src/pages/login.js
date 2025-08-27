import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, TouchableOpacity, ImageBackground } from 'react-native';

import { styles } from '../style/styles';

import { useNavigation } from '@react-navigation/native';

import { useState } from 'react';

import { getItem, setItem } from '../components/AsyncStorage';

export default function login() {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const navigation = useNavigation()

  const Login = async () => {
    if (email === "isa@gmail.com" && senha === "12345") {
      navigation.navigate('home')
    } else {
      alert("E-mail ou senha errados")
    }
    await setItem('login', 'loged')
    navigation.navigate("home")
  }

  return (
    <ImageBackground style={styles.img} source={require("../img/background.jpg")}>
      <Text style={{
        color: "#fff",
        fontSize: 30
      }}>LOGIN</Text>

      <TextInput
        style={styles.input}
        placeholder='Digite seu E-mail'
        placeholderTextColor={'#fff'}
        onChangeText={setEmail} />

      <TextInput
        style={styles.input}
        placeholder='Digite sua senha'
        placeholderTextColor={'#fff'}
        onChangeText={setSenha}
        secureTextEntry={true} />

      <TouchableOpacity onPress={Login} style={{
        width: 160,
        height: 50,
        borderRadius: 20,
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: 'center',
        margin: 20,
      }}>
        <Text style={{
          color: '#fff',
          fontSize: 25
        }}>L O G I N</Text>
      </TouchableOpacity>
    </ImageBackground>
  )
}
