import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useUserStore } from '../store';

export default function Index() {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const isLoading = useUserStore((state) => state.isLoading);

  useEffect(() => {
    // Redirect based on user state
    if (isLoading) {
      return; // Still loading
    }

    if (!user) {
      // No user, go to onboarding
      router.replace('/(onboarding)/welcome');
    } else {
      // User exists, go to home
      router.replace('/(tabs)/home');
    }
  }, [user, isLoading, router]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F0E8' }}>
      <ActivityIndicator size="large" color="#C4622D" />
    </View>
  );
}
