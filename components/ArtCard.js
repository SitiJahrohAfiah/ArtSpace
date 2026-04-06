import React, { useState } from 'react';
import { TouchableOpacity, Image, View, Text, StyleSheet } from 'react-native';

export default function ArtCard({ item }) {
  const [liked, setLiked] = useState(false);

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => setLiked(!liked)}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.artist}>{item.artist}</Text>

        <Text style={styles.like}>
          {liked ? "❤️" : "🤍"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 15
  },
  image: {
    width: '100%',
    height: 140,
    borderRadius: 12
  },
  textContainer: {
    marginTop: 6
  },
  title: {
    fontSize: 14,
    fontWeight: '500'
  },
  artist: {
    fontSize: 12,
    color: '#888'
  },
  like: {
    marginTop: 4,
    fontSize: 14
  }
});