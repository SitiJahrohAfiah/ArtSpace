import React from 'react';
import { ScrollView } from 'react-native';
import Header from '../components/Header';
import FeaturedList from '../components/FeaturedList';
import GalleryList from '../components/GalleryList';
import artworks from '../data/artworks';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={true}>
      <Header navigation={navigation} />
      <FeaturedList data={artworks} />
      <GalleryList data={artworks} navigation={navigation} />
    </ScrollView>
  );
}