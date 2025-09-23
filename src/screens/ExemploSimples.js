import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';

// 🎯 EXEMPLO SUPER SIMPLES DE API COM AXIOS
const ExemploSimples = () => {
  // 1. Estados para armazenar os dados
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // 2. Função que busca os filmes da API
  const buscarFilmes = async () => {
    try {
      // Faz a requisição para a API
      const resposta = await axios.get(
        'https://api.themoviedb.org/3/movie/popular?api_key=8265bd1679663a7ea12ac168da84d2e8&language=pt-BR'
      );
      
      // Salva os filmes no estado
      setFilmes(resposta.data.results);
      setCarregando(false);
    } catch (erro) {
      console.log('Erro:', erro);
      setCarregando(false);
    }
  };

  // 3. useEffect executa quando o componente é criado
  useEffect(() => {
    buscarFilmes();
  }, []);

  // 4. Renderiza cada filme da lista
  const renderizarFilme = ({ item }) => (
    <View style={styles.filme}>
      <Text style={styles.titulo}>{item.title}</Text>
      <Text>Nota: ⭐ {item.vote_average}</Text>
    </View>
  );

  // 5. Interface do componente
  return (
    <View style={styles.container}>
      <Text style={styles.cabecalho}>🎬 Filmes da API</Text>
      
      {carregando ? (
        <Text>Carregando...</Text>
      ) : (
        <FlatList
          data={filmes}
          renderItem={renderizarFilme}
          keyExtractor={item => item.id.toString()}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  cabecalho: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  filme: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ExemploSimples;