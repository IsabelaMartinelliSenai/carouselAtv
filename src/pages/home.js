import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { Text, View, image, Dimensions, FlatList, StyleSheet, Touchable, TouchableOpacity } from 'react-native';

import { useNavigation } from '@react-navigation/native';

//IMPORT reanimated
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate
} from 'react-native-reanimated';

import axios from 'axios';

import { styles } from '../style/styles';
import { removeItem } from '../components/AsyncStorage';

const { width } = Dimensions.get('screen');
const imageWidth = width * 0.7;
const imageHeight = imageWidth * 1.76;
const spacing = 12;

function Photo({ item, index, scrollx }) {
  const stylez = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: interpolate(scrollx.value, [index - 1, index, index + 1], [1.6, 1, 1.6])
        },
        {
          rotate: `${interpolate(scrollx.value, [index - 1, index, index + 1], [15, 1, -15])}deg`
        }
      ]
    }
  })
  return (
    <View style={{
      width: imageWidth,
      height: imageHeight,
      overflow: 'hidden',
      borderRadius: 20
    }}>
      <Animated.Image source={{ uri: item }} style={[{ flex: 1 }, stylez]} />
    </View>
  )

}

function BackdropPhoto({ photo, index, scrollx }) {
  const stylez = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollx.value, [index - 1, index, index + 1], [0, 1, 0])
    }
  })
  return (
    <Animated.Image source={{ uri: photo }} style={[StyleSheet.absoluteFillObject, stylez]} />
  )
}

export default function home() {
  const navigation = useNavigation

  const handleReset = async () => {
    await removeItem('loged');
    navigation.navigate('login')
  }

  const [data, setData] = useState([]);

  const scrollx = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollx.value = e.contentOffset.x / (imageWidth + spacing);
  })

  useEffect(() => {
    fechData();
  }, [])

  const fechData = async () => {
    try {
      const res = await axios.get(
        `http://www.omdbapi.com/?s=movie&page=2&apikey=3fed203c`,
      );
      const posterFilme = res.data.Search.map(movie => movie.Poster)
      setData(posterFilme);
      console.log(posterFilme)
    } catch (error) {
      console.log("Erro ao buscar imagens", error)
    }
  }

  if (data.length === 0) {
    return (
      <View style={styles.conteiner}>
        <Text>Carregando...</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFill}>
        {data.map((photo, index) => (
          <BackdropPhoto key={index} photo={photo} index={index} scrollx={scrollx} />
        ))}
      </View>

      <Animated.FlatList
        data={data}
        keyExtractor={(index) => String(index)}
        horizontal
        snapToInterval={imageWidth + spacing}
        decelerationRate={'fast'}
        contentContainerStyle={{
          gap: spacing,
          paddingHorizontal: (width - imageWidth) / 2,
          alignItems: 'center'
        }}
        renderItem={({ item, index }) => <Photo item={item} index={index} scrollx={scrollx} />}
        onScroll={onScroll}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
      />
      <StatusBar style='auto' />
      <TouchableOpacity onPress={handleReset} style={{
        height: 40,
        width: '70%',
        backgroundColor: '#000',
        marginBottom: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20
      }}>
        <Text style={{ color: '#fff', fontSize: 25 }}>Logout</Text>
      </TouchableOpacity>

    </View>
  )

}
