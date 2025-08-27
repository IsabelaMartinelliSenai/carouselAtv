import AsyncStorage from "@react-native-async-storage/async-storage";

export const setItem = async (key, value) => { //salva os dados na memoria interna do dispositivo
  try {
    await AsyncStorage.setItem(key, value)
  } catch (error) {
    console.log(error)
  }
}
export const getItem = async (key, value) => { //resgata os dados
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.log(error)
  }
}
export const removeItem = async (key, value) => { // remove os dados
  try {
    await AsyncStorage.removeItem(key)
  } catch (error) {
    console.log(error)
  }
}
