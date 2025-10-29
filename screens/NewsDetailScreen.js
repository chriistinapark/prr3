import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, Button, Alert, ScrollView } from 'react-native';

export default function NewsDetailScreen({ route, navigation }) {
  const { id, title, content } = route.params ?? {};

  useLayoutEffect(() => {
    navigation.setOptions({ title: title ?? 'Детали' });
  }, [title, navigation]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.meta}>ID статьи: {id ?? '—'}</Text>
      <Text style={styles.title}>{title ?? 'Без названия'}</Text>
      <Text style={styles.content}>
        {content ?? 'Текст статьи не передан.'}
      </Text>

      <View style={{ height: 12 }} />
      <Button
        title="Открыть профиль автора"
        onPress={() => Alert.alert('Профиль', 'Здесь может быть переход на профиль.')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  meta: { color: '#888', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  content: { fontSize: 16, lineHeight: 22 },
});
