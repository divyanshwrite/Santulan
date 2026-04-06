import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';
import { useUserStore } from '../../store';

export default function PainPointsScreen() {
  const [selectedPainPoints, setSelectedPainPoints] = useState<string[]>([]);
  const updateProfile = useUserStore((state) => state.updateProfile);

  const togglePainPoint = (point: string) => {
    setSelectedPainPoints((prev) => {
      if (prev.includes(point)) {
        return prev.filter((p) => p !== point);
      } else {
        return [...prev, point];
      }
    });
  };

  const handleNext = () => {
    // Store pain points and proceed
    updateProfile({ painPoints: selectedPainPoints });
    router.push('/(onboarding)/name');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Headline */}
        <Text style={styles.headline}>{Copy.onboarding.painPoints.headline}</Text>

        {/* Pain Points Grid */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {Copy.onboarding.painPoints.options.map((option, index) => {
            const isSelected = selectedPainPoints.includes(option);
            return (
              <Pressable
                key={index}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => togglePainPoint(option)}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* CTA Button */}
        <Pressable
          style={[styles.button, selectedPainPoints.length === 0 && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={selectedPainPoints.length === 0}
        >
          <Text style={styles.buttonText}>{Copy.onboarding.painPoints.cta}</Text>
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
    paddingTop: Spacing.xxl
  },
  headline: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 28,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.xxl
  },
  scrollView: {
    flex: 1
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    paddingBottom: Spacing.lg
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'transparent'
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryDark
  },
  chipText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.text
  },
  chipTextSelected: {
    color: Colors.white
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg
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
