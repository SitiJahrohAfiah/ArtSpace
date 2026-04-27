import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import AboutScreen from './screens/AboutScreen';
import ProfileScreen from './screens/ProfileScreen';

// Icons (gunakan Ionicons atau vector icons)
// Jika tidak ingin install, bisa pakai Text sementara
import { Ionicons } from '@expo/vector-icons'; // sudah tersedia di Expo

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigator untuk tab Home (biar bisa navigasi ke Detail)
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Stack untuk About (biasanya hanya 1 screen, tapi tetap pakai stack untuk konsistensi)
function AboutStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AboutScreen" component={AboutScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

// Stack untuk Profile
function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Beranda') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Tentang') {
              iconName = focused ? 'information-circle' : 'information-circle-outline';
            } else if (route.name === 'Akun Saya') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Beranda" component={HomeStack} />
        <Tab.Screen name="Tentang" component={AboutStack} />
        <Tab.Screen name="Akun Saya" component={ProfileStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}