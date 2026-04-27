import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet } from 'react-native';

export default function ArtCard({ item, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 10
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 10
  },
  title: {
    marginTop: 5,
    fontSize: 14
  }
});