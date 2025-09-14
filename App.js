import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import ListaFilmes from './src/screens/ListaFilmes';
import DetalhesFilme from './src/screens/DetalhesFilme';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ListaFilmes"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2d2d2d',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        <Stack.Screen
          name="ListaFilmes"
          component={ListaFilmes}
          options={{title: '🎬 Meus Filmes'}}
        />
        <Stack.Screen
          name="DetalhesFilme"
          component={DetalhesFilme}
          options={{title: 'Detalhes do Filme'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;