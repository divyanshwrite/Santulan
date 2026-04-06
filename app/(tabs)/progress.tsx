import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore } from '../../store';
import { Colors, Spacing } from '../../theme';
import { Copy } from '../../utils/copy';

export default function ProgressScreen() {
  const user = useUserStore((state) => state.user);

  // TODO: Fetch weekly check-ins and display graph
  const weeklyActivity = [false, true, true, false, true, true, false]; // Placeholder

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <Text style={styles.header}>{Copy.progress.title}</Text>

        {/* Weekly Mood Graph */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{Copy.progress.weeklyMood}</Text>
          <View style={styles.graphContainer}>
            {weeklyActivity.map((active, index) => (
              <View key={index} style={styles.graphBar}>
                <View
                  style={[
                    styles.graphBarFill,
                    { backgroundColor: active ? Colors.accent : Colors.cardDark }
                  ]}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Streak Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.currentStreak || 0}</Text>
            <Text style={styles.statLabel}>Current</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.longestStreak || 0}</Text>
            <Text style={styles.statLabel}>Longest</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.totalCheckins || 0}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        {/* Monthly Summary (Pro Only) */}
        {user?.isPro ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{Copy.progress.monthlySummary}</Text>
            <Text style={styles.summaryText}>
              You've been consistent this month! Keep it up.
            </Text>
          </View>
        ) : (
          <View style={[styles.card, styles.proCard]}>
            <Text style={styles.cardTitle}>{Copy.progress.monthlySummary}</Text>
            <Text style={styles.proText}>Get Pro to see your monthly summary</Text>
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
  header: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 32,
    color: Colors.text,
    marginBottom: Spacing.xl
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.xl,
    marginBottom: Spacing.lg
  },
  cardTitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.lg
  },
  graphContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 100,
    alignItems: 'flex-end'
  },
  graphBar: {
    flex: 1,
    marginHorizontal: 2,
    height: '100%',
    justifyContent: 'flex-end'
  },
  graphBarFill: {
    width: '100%',
    borderRadius: 4,
    minHeight: 4
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.lg,
    alignItems: 'center',
    marginHorizontal: 4
  },
  statValue: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: Colors.primary,
    marginBottom: Spacing.xs
  },
  statLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: Colors.textLight
  },
  proCard: {
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed'
  },
  proText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.primary
  },
  summaryText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20
  }
});
