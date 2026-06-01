import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);

  if (gameStarted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Aquí va el juego</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider style={{ backgroundColor: '#99b3ffff' }}>
      <SafeAreaView style={{ flex: 1, marginTop: 12, marginBottom: 12 }}>
        <View style={styles.container}>
          <StatusBar style="auto" />
          <Image source={require('./assets/ambulancia_minimalista.png')} style={styles.image} />
          <Text style={styles.title}>Bienvenido!!</Text>
          <Text style={styles.subtitle}>
            Preparado para ser un experto en Intervenciones de Emergencias??
          </Text>
          <Pressable
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            onPress={() => setGameStarted(true)}
          >
            <Text style={styles.buttonText}>Comenzar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#520000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 50,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#ff6929ff',
  },

  subtitle: {
    fontSize: 30,
    textAlign: 'center',
    color: '#ffad5fff',
    marginTop: 10,
  },
  button: {
    marginTop: 40,
    backgroundColor: '#c10000ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  buttonText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },
});
