import { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';
import { useUserStore } from '../../store';

export default function NameScreen() {
  const [name, setName] = useState('');
  const updateProfile = useUserStore((state) => state.updateProfile);
  const setUser = useUserStore((state) => state.setUser);

  const handleContinue = () => {
    if (name.trim().length === 0) return;

    // Store name
    updateProfile({ name: name.trim() });

    // TODO: Trigger Google Sign-In
    // For now, proceed to home
    const user = {
      uid: 'temp-user-id',
      name: name.trim(),
      language: 'hinglish' as const,
      painPoints: [],
      isPro: false,
      proExpiresAt: null,
      currentStreak: 0,
      longestStreak: 0,
      totalCheckins: 0,
      reminderTimes: {
        subah: '07:30',
        dopahar: '13:00',
        raat: '21:30'
      },
      createdAt: new Date(),
      lastCheckinDate: null
    };

    setUser(user);
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Headline */}
        <Text style={styles.headline}>{Copy.onboarding.name.headline}</Text>

        {/* Subcopy */}
        <Text style={styles.subcopy}>{Copy.onboarding.name.subcopy}</Text>

        {/* Name Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder={Copy.onboarding.name.placeholder}
            placeholderTextColor={Colors.textLight}
            value={name}
            onChangeText={setName}
            autoFocus
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            maxLength={20}
          />
        </View>

        {/* Spacer */}
        <View style={{ flex: 1 }} />

        {/* CTA Button */}
        <Pressable
          style={[styles.button, name.trim().length === 0 && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={name.trim().length === 0}
        >
          <Text style={styles.buttonText}>{Copy.onboarding.name.cta}</Text>
        </Pressable>
      </KeyboardAvoidingView>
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
    paddingTop: Spacing.xxxl
  },
  headline: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 32,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md
  },
  subcopy: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.xxxl
  },
  inputContainer: {
    marginBottom: Spacing.lg
  },
  input: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 24,
    color: Colors.text,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
    paddingBottom: Spacing.md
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
