import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.artist}>By {item.artist}</Text>

        <Text style={styles.sectionTitle}>About Artwork</Text>
        <Text style={styles.description}>
          Karya ini menggambarkan suasana malam dengan sentuhan cahaya neon
          yang menciptakan kesan futuristik dan misterius. Setiap detail warna
          dipilih untuk menghadirkan emosi tenang namun penuh makna.
        </Text>

        <Text style={styles.sectionTitle}>Concept</Text>
        <Text style={styles.description}>
          Terinspirasi dari kehidupan kota modern, karya ini merepresentasikan
          perjalanan seseorang dalam menemukan jati diri di tengah hiruk pikuk dunia.
          Cahaya menjadi simbol harapan, sedangkan gelap melambangkan tantangan hidup.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: 300
  },
  content: {
    padding: 20
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },
  artist: {
    color: 'gray',
    marginBottom: 15
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15
  },
  description: {
    color: '#555',
    marginTop: 5,
    lineHeight: 20
  }
});