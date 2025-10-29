import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import DrawerNavigator from './navigation/DrawerNavigator';
import { StatusBar } from 'expo-status-bar';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2f95dc',
    background: '#ffffff',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <StatusBar style="auto" />
      <DrawerNavigator />
    </NavigationContainer>
  );
}
