import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Colors } from '../../theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarStyle: {
          backgroundColor: Colors.background,
          height: 60,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0
        },
        tabBarLabelStyle: {
          fontFamily: 'PlusJakartaSans-Medium',
          fontSize: 12
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <View style={{ transform: [{ scale: 1.2 }] }}>
              {/* TODO: Add proper icons */}
              <Text style={{ color, fontSize: size }}>🏠</Text>
            </View>
          )
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color, size }) => (
            <View style={{ transform: [{ scale: 1.2 }] }}>
              <Text style={{ color, fontSize: size }}>📊</Text>
            </View>
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <View style={{ transform: [{ scale: 1.2 }] }}>
              <Text style={{ color, fontSize: size }}>👤</Text>
            </View>
          )
        }}
      />
    </Tabs>
  );
}
