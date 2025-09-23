import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  FlatList,
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

// URL da API - usando TMDB (The Movie Database)
const API_URL = 'https://api.themoviedb.org/3/movie/popular?api_key=8265bd1679663a7ea12ac168da84d2e8&language=pt-BR';

const ListaFilmes = () => {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Função para buscar filmes da API
  const buscarFilmes = async () => {
    try {
      setCarregando(true);
      const response = await axios.get(API_URL);
      setFilmes(response.data.results);
    } catch (error) {
      console.error('Erro ao buscar filmes:', error);
    } finally {
      setCarregando(false);
    }
  };

  // useEffect para chamar a API quando o componente carregar
  useEffect(() => {
    buscarFilmes();
  }, []);

  // Função para renderizar cada filme
  const renderFilme = ({ item }) => (
    <TouchableOpacity style={styles.filmeContainer}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.poster}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{item.title}</Text>
        <Text style={styles.ano}>
          {new Date(item.release_date).getFullYear()}
        </Text>
        <View style={styles.notaContainer}>
          <Text style={styles.notaTexto}>⭐ {item.vote_average.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  // Se estiver carregando, mostra o loading
  if (carregando) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>🎬 Lista de Filmes</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ffd700" />
          <Text style={styles.loadingText}>Carregando filmes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🎬 Lista de Filmes</Text>
      <FlatList
        data={filmes}
        renderItem={renderFilme}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    paddingVertical: 20,
    backgroundColor: '#2d2d2d',
  },
  lista: {
    padding: 16,
  },
  filmeContainer: {
    flexDirection: 'row',
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  ano: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
  },
  notaContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffd700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  notaTexto: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },
});

export default ListaFilmes;