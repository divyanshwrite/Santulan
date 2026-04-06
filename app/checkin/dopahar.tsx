import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';
import { useCheckinStore } from '../../store';

const STRESS_EMOJIS = ['😌', '🙂', '😐', '😰', '😫'];

export default function DopaharCheckinScreen() {
  const [stress, setStress] = useState<number>(0);
  const [positiveNote, setPositiveNote] = useState<string>('');

  const updateDopahar = useCheckinStore((state) => state.updateDopahar);

  const handleComplete = () => {
    if (stress === 0) return;

    updateDopahar({
      stress,
      positiveNote: positiveNote.trim() || null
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

        <Text style={styles.title}>{Copy.checkin.dopahar.title}</Text>

        {/* Breathing Exercise */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.dopahar.breathingLabel}</Text>
          <View style={styles.breathingCircle}>
            <View style={styles.breathingInner}>
              <Text style={styles.breathingText}>Breathe</Text>
            </View>
          </View>
          <Text style={styles.breathingInstruction}>
            {Copy.checkin.dopahar.breathingInstruction}
          </Text>
          {/* TODO: Add animated pulsing */}
        </View>

        {/* Stress Level */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.dopahar.stressLabel}</Text>
          <View style={styles.stressRow}>
            {STRESS_EMOJIS.map((emoji, index) => (
              <Pressable
                key={index}
                style={[styles.stressButton, stress === index + 1 && styles.stressButtonSelected]}
                onPress={() => setStress(index + 1)}
              >
                <Text style={styles.stressEmoji}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Positive Note */}
        <View style={styles.section}>
          <Text style={styles.label}>{Copy.checkin.dopahar.positiveLabel}</Text>
          <Pressable
            style={styles.positiveInput}
            onPress={() => {
              // TODO: Show text input
            }}
          >
            <Text style={styles.positiveText}>
              {positiveNote || Copy.checkin.dopahar.positivePlaceholder}
            </Text>
          </Pressable>
          <Text style={styles.optionalText}>Optional</Text>
        </View>

        {/* CTA */}
        <Pressable
          style={[styles.button, stress === 0 && styles.buttonDisabled]}
          onPress={handleComplete}
          disabled={stress === 0}
        >
          <Text style={styles.buttonText}>{Copy.checkin.dopahar.cta}</Text>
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
    marginBottom: Spacing.lg,
    textAlign: 'center'
  },
  breathingCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  breathingInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center'
  },
  breathingText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 18,
    color: Colors.white
  },
  breathingInstruction: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: Spacing.md
  },
  stressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  stressButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6
  },
  stressButtonSelected: {
    opacity: 1,
    backgroundColor: Colors.accent + '20'
  },
  stressEmoji: {
    fontSize: 32
  },
  positiveInput: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    borderRadius: 12,
    minHeight: 80,
    justifyContent: 'center'
  },
  positiveText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.textLight
  },
  optionalText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: Colors.textLight,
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
