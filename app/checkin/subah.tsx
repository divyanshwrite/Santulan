import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';
import { useCheckinStore } from '../../store';

const MOOD_EMOJIS = ['😔', '😐', '🙂', '😊', '🤩'];

export default function SubahCheckinScreen() {
  const [mood, setMood] = useState<number>(0);
  const [intentions, setIntentions] = useState<string[]>(['', '', '']);
  const [energy, setEnergy] = useState<number>(5);

  const updateSubah = useCheckinStore((state) => state.updateSubah);

  const handleComplete = () => {
    if (mood === 0) return;

    updateSubah({
      mood,
      intentions: intentions.filter((i) => i.trim().length > 0).slice(0, 3),
      energy
    });

    router.back();
  };

  const updateIntention = (index: number, value: string) => {
    const newIntentions = [...intentions];
    newIntentions[index] = value;
    setIntentions(newIntentions);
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

        <Text style={styles.title}>{Copy.checkin.subah.title}</Text>

        {/* Mood Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.subah.moodLabel}</Text>
          <View style={styles.moodRow}>
            {MOOD_EMOJIS.map((emoji, index) => (
              <Pressable
                key={index}
                style={[styles.moodButton, mood === index + 1 && styles.moodButtonSelected]}
                onPress={() => setMood(index + 1)}
              >
                <Text style={styles.moodEmoji}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Three Word Intentions */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.subah.intentionsLabel}</Text>
          <View style={styles.intentionsContainer}>
            {[0, 1, 2].map((index) => (
              <View key={index} style={styles.intentionInput}>
                <Text style={styles.intentionNumber}>{index + 1}</Text>
                <Pressable
                  style={styles.intentionBox}
                  onPress={() => {
                    // TODO: Show text input
                  }}
                >
                  <Text style={styles.intentionText}>
                    {intentions[index] || Copy.checkin.subah.intentionsPlaceholder}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>

        {/* Energy Slider */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.subah.energyLabel}</Text>
          <View style={styles.energyContainer}>
            <Text style={styles.energyLabel}>🌙</Text>
            <View style={styles.energySlider}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                <Pressable
                  key={value}
                  style={[styles.energyPoint, energy >= value && styles.energyPointSelected]}
                  onPress={() => setEnergy(value)}
                />
              ))}
            </View>
            <Text style={styles.energyLabel}>☀️</Text>
          </View>
          <Text style={styles.energyValue}>{energy}/10</Text>
        </View>

        {/* CTA */}
        <Pressable
          style={[styles.button, mood === 0 && styles.buttonDisabled]}
          onPress={handleComplete}
          disabled={mood === 0}
        >
          <Text style={styles.buttonText}>{Copy.checkin.subah.cta}</Text>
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
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  moodButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6
  },
  moodButtonSelected: {
    opacity: 1,
    backgroundColor: Colors.primary + '20'
  },
  moodEmoji: {
    fontSize: 32
  },
  intentionsContainer: {
    gap: Spacing.md
  },
  intentionInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md
  },
  intentionNumber: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.primary,
    width: 20
  },
  intentionBox: {
    flex: 1,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 12
  },
  intentionText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight
  },
  energyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md
  },
  energyLabel: {
    fontSize: 24
  },
  energySlider: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 40,
    alignItems: 'center'
  },
  energyPoint: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.card
  },
  energyPointSelected: {
    backgroundColor: Colors.subah
  },
  energyValue: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center',
    marginTop: Spacing.sm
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
