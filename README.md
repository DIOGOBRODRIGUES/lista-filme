# Lista de Filmes - Exemplo com API# Lista de Filmes



Este é um projeto de aplicativo para listar filmes, desenvolvido em React Native, que demonstra como consumir uma API usando Axios.Este é um projeto de aplicativo para listar filmes, desenvolvido em React Native.



## 🎯 Funcionalidades## Funcionalidades

- Busca filmes de uma API real (TMDB)- Exibe uma lista de filmes

- Exibe lista de filmes populares- Permite visualizar detalhes de cada filme

- Mostra informações como título, ano e nota- Interface simples e intuitiva

- Interface simples e intuitiva

- Loading enquanto carrega os dados## Tecnologias Utilizadas

- React Native

## 🛠️ Tecnologias Utilizadas- JavaScript

- React Native

- JavaScript## Como Executar o Projeto

- Axios (para requisições HTTP)1. Instale as dependências:

- API do TMDB (The Movie Database)   ```bash

   npm install

## 📚 Para Estudantes   ```

Este projeto contém dois exemplos:2. Inicie o projeto:

   ```bash

### 1. `ListaFilmes.js` - Versão Completa   npx start

- Interface mais elaborada   ```

- Tratamento de erros3. Siga as instruções do terminal para rodar no emulador ou dispositivo físico.

- Loading com ActivityIndicator

- Layout responsivo## Estrutura do Projeto

- `App.js`: Arquivo principal do aplicativo

### 2. `ExemploSimples.js` - Versão Didática- `src/screens/`: Telas do aplicativo

- Código mais simples e fácil de entender- `assets/`: Imagens e ícones

- Menos componentes visuais

- Foco na lógica da API## Autor

- Ideal para aprender os conceitos básicosDiogo Rodrigues



## 🚀 Como Executar o Projeto---

1. Instale as dependências:

   ```bash
   npm install
   ```
2. Inicie o projeto:
   ```bash
   npx start
   ```
3. Siga as instruções do terminal para rodar no emulador ou dispositivo físico.

## 📖 Conceitos Abordados
- **useState**: Para gerenciar estado dos filmes e loading
- **useEffect**: Para executar código quando o componente carrega
- **async/await**: Para lidar com requisições assíncronas
- **axios.get()**: Para fazer requisições HTTP GET
- **FlatList**: Para renderizar listas de dados
- **Tratamento de erro**: Como lidar com falhas na API

## 🔑 API Utilizada
- **TMDB (The Movie Database)**: API gratuita de filmes
- **Endpoint**: `https://api.themoviedb.org/3/movie/popular`
- **Parâmetros**: `api_key` e `language=pt-BR`

## 📁 Estrutura do Projeto
```
src/
  screens/
    ListaFilmes.js      # Versão completa
    ExemploSimples.js   # Versão didática
App.js                  # Arquivo principal
assets/                 # Imagens e ícones
```

## 👨‍🏫 Para Professores
Este projeto é ideal para ensinar:
- Consumo de APIs REST
- Estados e ciclo de vida em React
- Programação assíncrona
- Componentes funcionais
- Hooks básicos (useState, useEffect)

## 👨‍💻 Autor
Diogo Rodrigues

---
💡 **Dica**: Comece pelo `ExemploSimples.js` para entender os conceitos básicos, depois evolua para o `ListaFilmes.js`!