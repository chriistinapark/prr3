import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Профиль</Text>
      <Text style={{ marginBottom: 12 }}>Имя пользователя: Demo User</Text>
      <Button title="Редактировать" onPress={() => Alert.alert('Профиль', 'Открыть экран редактирования профиля')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
});
