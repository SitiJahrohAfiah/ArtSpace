import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const artworks = [
  {
    id: 1,
    title: "Digital Sunset Art",
    artist: "Andi",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    id: 2,
    title: "Flower Illustration",
    artist: "Rina",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
  },
  {
    id: 3,
    title: "City Night Drawing",
    artist: "Budi",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156"
  }
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <Text style={styles.title}>ArtSpace</Text>
          <Text style={styles.subtitle}>Temukan karya seni digital terbaik</Text>
        </View>

        {/* ===== FEATURED (beda dari list biasa) ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {artworks.map((item) => (
              <View key={item.id} style={styles.featuredCard}>
                <Image source={{ uri: item.image }} style={styles.featuredImage} />
                <Text style={styles.featuredText}>{item.title}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ===== GALLERY LIST ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gallery</Text>

          {artworks.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={styles.textContainer}>
                <Text style={styles.artTitle}>{item.title}</Text>
                <Text style={styles.artist}>By {item.artist}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// ===== STYLE =====
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },

  header: {
    padding: 20,
    alignItems: 'flex-start' // 👉 jadi kiri
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold'
  },

  subtitle: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5
  },

  section: {
    marginTop: 10,
    paddingHorizontal: 15
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },

  // ===== FEATURED =====
  featuredCard: {
    marginRight: 15
  },

  featuredImage: {
    width: 140,
    height: 140,
    borderRadius: 10
  },

  featuredText: {
    marginTop: 5,
    fontSize: 12
  },

  // ===== LIST =====
  card: {
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3 // shadow android
  },

  image: {
    width: '100%',
    height: 180
  },

  textContainer: {
    padding: 10
  },

  artTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  artist: {
    fontSize: 12,
    color: 'gray'
  }
});