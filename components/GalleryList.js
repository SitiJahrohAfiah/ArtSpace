import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ArtCard from './ArtCard';

export default function GalleryList({ data }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Gallery</Text>

      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ArtCard item={item} />}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    marginTop: 20
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10
  }
});