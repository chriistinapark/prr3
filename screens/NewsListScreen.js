import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const NEWS = [
  {
    id: '1',
    title: 'Учёные доказали: мурлыканье кошек снижает стресс',
    summary: 'Мурлыканье частотой 25–150 Гц помогает снизить уровень стресса и ускоряет заживление ран.',
    content: `Новое исследование британских зоологов показало, что кошачье мурлыканье имеет терапевтический эффект. 
Частоты от 25 до 150 герц благотворно влияют на нервную систему человека, снижают уровень гормона кортизола и даже ускоряют восстановление мышечной ткани. 
Учёные шутят: "Кошка — это не просто домашний питомец, это переносной антистрессовый прибор".`,
  },
  {
    id: '2',
    title: 'Кот из Владивостока стал капитаном корабля',
    summary: 'Барсик официально назначен "главным мышеловом" на рыболовецком судне и носит капитанскую фуражку.',
    content: `На судне "Морская удача" кот Барсик занимает должность "главного мышелова" уже три года. 
Недавно экипаж в шутку подарил ему капитанскую фуражку и собственную каюту. 
Моряки уверены, что без Барсика рейсы идут хуже: "Он наш талисман и настоящий член команды". 
Сейчас Барсик стал звездой TikTok, где его морские приключения набрали более миллиона просмотров.`,
  },
  {
    id: '3',
    title: 'Самая пушистая кошка мира вошла в Книгу рекордов',
    summary: 'Персидская кошка Луна с длиной шерсти 28 см покорила интернет и получила мировой рекорд.',
    content: `Персидская кошка по кличке Луна из Санкт-Петербурга вошла в Книгу рекордов Гиннесса как самая пушистая кошка в мире. 
Длина её шерсти составляет 28 сантиметров, а уход за ней занимает почти два часа в день. 
Луна уже набрала более 2 миллионов подписчиков в Instagram, где её хозяйка делится советами по уходу за длинношерстными породами.`,
  },
];

export default function NewsListScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('NewsDetail', {
          id: item.id,
          title: item.title,
          content: item.content, // Передаём текст статьи
        })
      }
    >
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.summary}>{item.summary}</Text>
      <Text style={styles.link}>Читать далее →</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={NEWS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  card: {
    backgroundColor: '#f7f9fc',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e6eff7',
  },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 6 },
  summary: { color: '#555', marginBottom: 8 },
  link: { color: '#2f95dc', fontWeight: '500' },
});
