import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>ArtSpace</Text>
        <Text style={styles.subtitle}>Where Art Meets Emotion ✨</Text>
      </View>

      {/* QUOTE (UNIK 🔥) */}
      <View style={styles.quoteBox}>
        <Text style={styles.quote}>
          "Art is not what you see, but what you make others feel."
        </Text>
      </View>

      {/* ABOUT */}
      <View style={styles.card}>
        <Text style={styles.section}>About App</Text>
        <Text style={styles.text}>
          ArtSpace adalah aplikasi yang menampilkan karya seni digital
          dengan tujuan memberikan inspirasi visual dan pengalaman yang
          lebih dari sekadar melihat gambar.
        </Text>
      </View>

      {/* STATS (BIAR HIDUP 💯) */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>50+</Text>
          <Text style={styles.statLabel}>Artworks</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>10+</Text>
          <Text style={styles.statLabel}>Artists</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>∞</Text>
          <Text style={styles.statLabel}>Inspiration</Text>
        </View>
      </View>

      {/* PURPOSE */}
      <View style={styles.card}>
        <Text style={styles.section}>Purpose</Text>
        <Text style={styles.text}>
          Aplikasi ini dibuat untuk membantu pengguna menemukan karya seni
          yang unik serta membangun apresiasi terhadap dunia kreatif digital.
        </Text>
      </View>

      {/* FUN NOTE */}
      <View style={styles.card}>
        <Text style={styles.section}>Fun Note</Text>
        <Text style={styles.text}>
          Setiap karya memiliki cerita yang berbeda. Kadang yang terlihat
          sederhana justru menyimpan makna paling dalam 💭
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },

  header: {
    padding: 20,
    alignItems: 'center'
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#777',
    marginTop: 5
  },

  quoteBox: {
    marginHorizontal: 20,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15
  },

  quote: {
    color: '#fff',
    fontStyle: 'italic',
    textAlign: 'center'
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    elevation: 3
  },

  section: {
    fontWeight: 'bold',
    marginBottom: 5
  },

  text: {
    color: '#555',
    lineHeight: 20
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15
  },

  statBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    width: 90,
    elevation: 3
  },

  statNumber: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  statLabel: {
    fontSize: 12,
    color: '#777'
  }
});