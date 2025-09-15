import React from 'react';
import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const {width} = Dimensions.get('window');

const DetalhesFilme = ({route}) => {
  const {filme} = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Image source={{uri: filme.poster}} style={styles.posterGrande} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.titulo}>{filme.titulo}</Text>
          
          <View style={styles.metaInfo}>
            <Text style={styles.ano}>{filme.ano}</Text>
            <Text style={styles.separador}>•</Text>
            <Text style={styles.genero}>{filme.genero}</Text>
          </View>
          
          <View style={styles.notaContainer}>
            <Text style={styles.notaTexto}>⭐ {filme.nota}/10</Text>
          </View>
          
          <Text style={styles.sinopseTitle}>Sinopse</Text>
          <Text style={styles.sinopse}>
            Este é um filme incrível que conquistou milhões de espectadores ao redor do mundo. 
            Uma obra-prima do cinema que combina ação, drama e emoção de forma única.
          </Text>
          
          <TouchableOpacity style={styles.botaoFavorito}>
            <Text style={styles.botaoTexto}>❤️ Adicionar aos Favoritos</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.botaoAssistir}>
            <Text style={styles.botaoAssistirTexto}>▶️ Assistir Trailer</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  posterGrande: {
    width: width,
    height: width * 1.5,
    resizeMode: 'cover',
  },
  infoContainer: {
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  ano: {
    fontSize: 16,
    color: '#ccc',
  },
  separador: {
    fontSize: 16,
    color: '#ccc',
    marginHorizontal: 8,
  },
  genero: {
    fontSize: 16,
    color: '#ffd700',
    fontWeight: '600',
  },
  notaContainer: {
    backgroundColor: '#2d2d2d',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 20,
  },
  notaTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffd700',
  },
  sinopseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  sinopse: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 24,
    marginBottom: 30,
  },
  botaoFavorito: {
    backgroundColor: '#ff4757',
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  botaoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  botaoAssistir: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ffd700',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoAssistirTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffd700',
  },
});

export default DetalhesFilme;