import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useUserStore, useCheckinStore } from '../../store';
import { getGreeting } from '../../utils';
import { Colors, Spacing } from '../../theme';

export default function HomeScreen() {
  const user = useUserStore((state) => state.user);
  const todayCheckin = useCheckinStore((state) => state.todayCheckin);
  const isSubahComplete = useCheckinStore((state) => state.isCheckinComplete('subah'));
  const isDopaharComplete = useCheckinStore((state) => state.isCheckinComplete('dopahar'));
  const isRaatComplete = useCheckinStore((state) => state.isCheckinComplete('raat'));
  const isDayComplete = useCheckinStore((state) => state.isDayComplete());

  const greeting = getGreeting();

  const handleCheckinPress = (type: 'subah' | 'dopahar' | 'raat') => {
    router.push(`/checkin/${type}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Greeting */}
        <Text style={styles.greeting}>
          {greeting}, {user?.name || 'there'} ☀️
        </Text>

        {/* Streak Counter */}
        <View style={styles.streakContainer}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <View>
            <Text style={styles.streakNumber}>{user?.currentStreak || 0}</Text>
            <Text style={styles.streakLabel}>day streak</Text>
          </View>
        </View>

        {/* Completion Rings */}
        <View style={styles.ringsContainer}>
          {/* Subah Ring */}
          <Pressable
            style={[styles.ring, isSubahComplete && styles.ringComplete]}
            onPress={() => !isSubahComplete && handleCheckinPress('subah')}
          >
            <Text style={styles.ringEmoji}>🌅</Text>
            <Text style={styles.ringLabel}>Subah</Text>
            {isSubahComplete && <Text style={styles.ringCheck}>✓</Text>}
          </Pressable>

          {/* Dopahar Ring */}
          <Pressable
            style={[styles.ring, isDopaharComplete && styles.ringComplete]}
            onPress={() => !isDopaharComplete && handleCheckinPress('dopahar')}
          >
            <Text style={styles.ringEmoji}>☀️</Text>
            <Text style={styles.ringLabel}>Dopahar</Text>
            {isDopaharComplete && <Text style={styles.ringCheck}>✓</Text>}
          </Pressable>

          {/* Raat Ring */}
          <Pressable
            style={[styles.ring, isRaatComplete && styles.ringComplete]}
            onPress={() => !isRaatComplete && handleCheckinPress('raat')}
          >
            <Text style={styles.ringEmoji}>🌙</Text>
            <Text style={styles.ringLabel}>Raat</Text>
            {isRaatComplete && <Text style={styles.ringCheck}>✓</Text>}
          </Pressable>
        </View>

        {/* Day Complete Message */}
        {isDayComplete && (
          <View style={styles.completeCard}>
            <Text style={styles.completeText}>Aaj ka sab ho gaya! ✓</Text>
          </View>
        )}

        {/* Next Check-in */}
        {!isDayComplete && (
          <View style={styles.nextCheckinCard}>
            <Text style={styles.nextCheckinText}>Next check-in coming soon...</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl
  },
  greeting: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 28,
    color: Colors.text,
    marginBottom: Spacing.lg
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: 16,
    marginBottom: Spacing.xxl,
    gap: Spacing.md
  },
  streakEmoji: {
    fontSize: 40
  },
  streakNumber: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 32,
    color: Colors.primary
  },
  streakLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.textLight
  },
  ringsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Spacing.xxxl
  },
  ring: {
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: 16,
    opacity: 0.6
  },
  ringComplete: {
    opacity: 1,
    backgroundColor: Colors.accent + '20'
  },
  ringEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm
  },
  ringLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.text
  },
  ringCheck: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: Colors.accent,
    marginTop: Spacing.xs
  },
  completeCard: {
    backgroundColor: Colors.accent + '20',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center'
  },
  completeText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    color: Colors.accent
  },
  nextCheckinCard: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center'
  },
  nextCheckinText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight
  }
});
