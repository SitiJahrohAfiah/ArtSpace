import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>ArtSpace</Text>
      <Text style={styles.subtitle}>
        Discover beautiful digital artworks
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: 1
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4
  }
});