import { View, Text, Pressable, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useUserStore } from '../../store';
import { Colors, Spacing } from '../../theme';
import { Copy } from '../../utils/copy';

export default function ProfileScreen() {
  const user = useUserStore((state) => state.user);
  const updateReminderTimes = useUserStore((state) => state.updateReminderTimes);

  const toggleWhatsAppReminder = () => {
    if (!user?.isPro) {
      router.push('/paywall');
      return;
    }
    // TODO: Implement WhatsApp reminder toggle
  };

  const handleLogout = () => {
    // TODO: Implement logout
    console.log('Logout');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Avatar & Name */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          {user?.isPro && (
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          )}
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.currentStreak || 0}</Text>
            <Text style={styles.statLabel}>Current</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.longestStreak || 0}</Text>
            <Text style={styles.statLabel}>Longest</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.totalCheckins || 0}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{Copy.profile.reminders.title}</Text>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Subah ({user?.reminderTimes.subah})</Text>
            {/* TODO: Add time picker */}
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Dopahar ({user?.reminderTimes.dopahar})</Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Raat ({user?.reminderTimes.raat})</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingLabel}>{Copy.profile.reminders.whatsapp}</Text>
              {!user?.isPro && (
                <Text style={styles.proHint}>Pro feature</Text>
              )}
            </View>
            <Switch
              value={false}
              onValueChange={toggleWhatsAppReminder}
              disabled={!user?.isPro}
              trackColor={{ false: Colors.cardDark, true: Colors.primary }}
            />
          </View>
        </View>

        {/* Language Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{Copy.profile.language}</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Hinglish</Text>
            <Switch
              value={user?.language === 'hinglish'}
              // TODO: Implement language toggle
              trackColor={{ false: Colors.cardDark, true: Colors.primary }}
            />
          </View>
        </View>

        {/* Subscription */}
        <Pressable
          style={styles.settingItem}
          onPress={() => router.push('/paywall')}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.settingLabel}>{Copy.profile.subscription}</Text>
            <Text style={styles.settingValue}>
              {user?.isPro ? 'Pro Plan' : 'Free Plan'}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        {/* Logout */}
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>{Copy.profile.logout}</Text>
        </Pressable>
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
    paddingTop: Spacing.xl
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md
  },
  avatarEmoji: {
    fontSize: 40
  },
  userName: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: Colors.text,
    marginBottom: Spacing.xs
  },
  proBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: 12
  },
  proBadgeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: Colors.white
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.xl
  },
  statItem: {
    alignItems: 'center'
  },
  statValue: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    color: Colors.primary,
    marginBottom: 4
  },
  statLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: Colors.textLight
  },
  section: {
    marginBottom: Spacing.lg
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: Colors.textLight,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.md
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    marginBottom: Spacing.xs
  },
  settingLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: Colors.text,
    flex: 1
  },
  settingValue: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight
  },
  proHint: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: Colors.primary
  },
  chevron: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: Colors.textLight,
    marginLeft: Spacing.md
  },
  logoutButton: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: Spacing.xl
  },
  logoutText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    color: Colors.primary
  }
});
