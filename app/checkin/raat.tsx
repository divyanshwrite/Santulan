import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';
import { useCheckinStore } from '../../store';

const DAY_RATINGS = [
  { emoji: '😔', label: 'Bahut bura' },
  { emoji: '😕', label: 'Thoda bura' },
  { emoji: '😐', label: 'Theek' },
  { emoji: '🙂', label: 'Acha',
  { emoji: '😊', label: 'Bahut acha' }
];

const SLEEP_PREP_OPTIONS = Copy.checkin.raat.sleepPrepOptions;

export default function RaatCheckinScreen() {
  const [dayRating, setDayRating] = useState<number>(0);
  const [tomorrowIntention, setTomorrowIntention] = useState<string>('');
  const [sleepPrep, setSleepPrep] = useState<string>('');

  const updateRaat = useCheckinStore((state) => state.updateRaat);

  const handleComplete = () => {
    if (dayRating === 0) return;

    updateRaat({
      dayRating,
      tomorrowIntention: tomorrowIntention.trim(),
      sleepPrep: sleepPrep || SLEEP_PREP_OPTIONS[2] // Default to 'Bas phone rakh do'
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>✕</Text>
        </Pressable>

        <Text style={styles.title}>{Copy.checkin.raat.title}</Text>

        {/* Day Rating */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.raat.dayRatingLabel}</Text>
          <View style={styles.ratingRow}>
            {DAY_RATINGS.map((rating, index) => (
              <Pressable
                key={index}
                onPress={() => setDayRating(index + 1)}
                style={styles.ratingButton}
              >
                <View
                  style={[
                    styles.ratingCircle,
                    dayRating === index + 1 && styles.ratingCircleSelected
                  ]}
                >
                  <Text style={styles.ratingEmoji}>{rating.emoji}</Text>
                </View>
                <Text style={styles.ratingLabel}>{rating.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Tomorrow Intention */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.raat.tomorrowLabel}</Text>
          <Pressable
            style={styles.intentionInput}
            onPress={() => {
              // TODO: Show text input
            }}
          >
            <Text style={styles.intentionText}>
              {tomorrowIntention || Copy.checkin.raat.tomorrowPlaceholder}
            </Text>
          </Pressable>
        </View>

        {/* Sleep Prep */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.raat.sleepPrepLabel}</Text>
          <View style={styles.sleepPrepContainer}>
            {SLEEP_PREP_OPTIONS.map((option, index) => (
              <Pressable
                key={index}
                style={[
                  styles.sleepPrepButton,
                  sleepPrep === option && styles.sleepPrepButtonSelected
                ]}
                onPress={() => setSleepPrep(option)}
              >
                <Text
                  style={[
                    styles.sleepPrepText,
                    sleepPrep === option && styles.sleepPrepTextSelected
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* CTA */}
        <Pressable
          style={[styles.button, dayRating === 0 && styles.buttonDisabled]}
          onPress={handleComplete}
          disabled={dayRating === 0}
        >
          <Text style={styles.buttonText}>{Copy.checkin.raat.cta}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background
  },
  scrollView: {
    flex: 1
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: Spacing.lg
  },
  backText: {
    fontSize: 24,
    color: Colors.textLight
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 28,
    color: Colors.text,
    marginBottom: Spacing.xxl
  },
  section: {
    marginBottom: Spacing.xxl
  },
  label: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.lg
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm
  },
  ratingButton: {
    flex: 1,
    alignItems: 'center'
  },
  ratingCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs
  },
  ratingCircleSelected: {
    backgroundColor: Colors.raat + '20',
    borderWidth: 2,
    borderColor: Colors.raat
  },
  ratingEmoji: {
    fontSize: 28
  },
  ratingLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 10,
    color: Colors.textLight,
    textAlign: 'center'
  },
  intentionInput: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    borderRadius: 12,
    minHeight: 80,
    justifyContent: 'center'
  },
  intentionText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight
  },
  sleepPrepContainer: {
    gap: Spacing.sm
  },
  sleepPrepButton: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 12
  },
  sleepPrepButtonSelected: {
    backgroundColor: Colors.raat + '20',
    borderWidth: 2,
    borderColor: Colors.raat
  },
  sleepPrepText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center'
  },
  sleepPrepTextSelected: {
    color: Colors.raat,
    fontFamily: 'PlusJakartaSans-SemiBold'
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonDisabled: {
    backgroundColor: Colors.card
  },
  buttonText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.white
  }
});
