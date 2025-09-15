import React from 'react';
import {
  SafeAreaView,
  FlatList,
  Text,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';

// Dados dos filmes
const filmes = [
  {
    id: '1',
    titulo: 'Vingadores: Ultimato',
    ano: 2019,
    genero: 'Ação',
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    nota: 8.4,
  },
  {
    id: '2',
    titulo: 'Parasita',
    ano: 2019,
    genero: 'Thriller',
    poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    nota: 8.6,
  },
  {
    id: '3',
    titulo: 'Coringa',
    ano: 2019,
    genero: 'Drama',
    poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    nota: 8.4,
  },
  {
    id: '4',
    titulo: 'Interestelar',
    ano: 2014,
    genero: 'Ficção Científica',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    nota: 8.6,
  },
  {
    id: '5',
    titulo: 'Pantera Negra',
    ano: 2018,
    genero: 'Ação',
    poster: 'https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg',
    nota: 7.3,
  },
];

const ListaFilmes = ({navigation}) => {
  const renderFilme = ({item}) => (
    <TouchableOpacity
      style={styles.filmeContainer}
      onPress={() => navigation.navigate('DetalhesFilme', {filme: item})}>
      <Image source={{uri: item.poster}} style={styles.poster} />
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.ano}>{item.ano} • {item.genero}</Text>
        <View style={styles.notaContainer}>
          <Text style={styles.notaTexto}>⭐ {item.nota}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filmes}
        renderItem={renderFilme}
        keyExtractor={item => item.id}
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
});
export default ListaFilmes;