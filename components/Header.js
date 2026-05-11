import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Header({ navigation }) {
  return (
    <View style={styles.header}>
      
      <View>
        <Text style={styles.title}>ArtSpace</Text>
        <Text style={styles.subtitle}>
          Discover beautiful digital artworks
        </Text>
      </View>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Search')}
      >
        <Text style={styles.btnText}>Search</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold'
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20
  },
  btnText: {
    color: '#fff',
    fontSize: 13
  }
});