import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import { Ionicons } from '@expo/vector-icons';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Главное меню"
      screenOptions={{ headerTitleAlign: 'center' }}
    >
      <Drawer.Screen
        name="Главное меню"
        component={TabNavigator}
        options={{
          drawerIcon: ({ size, color }) => <Ionicons name="home-outline" size={size} color={color} />,
          headerShown: false,
        }}
      />
      <Drawer.Screen
        name="Настройки"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ size, color }) => <Ionicons name="settings-outline" size={size} color={color} />,
          title: 'Настройки',
        }}
      />
    </Drawer.Navigator>
  );
}
