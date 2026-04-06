import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../../utils/copy';
import { Colors, Spacing } from '../../theme';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Illustration placeholder */}
        <View style={styles.illustration}>
          <Text style={styles.emoji}>☀️</Text>
        </View>

        {/* Headline */}
        <Text style={styles.headline}>{Copy.onboarding.welcome.headline}</Text>

        {/* Subtext */}
        <Text style={styles.subtext}>{Copy.onboarding.welcome.subtext}</Text>

        {/* CTA Button */}
        <Pressable
          style={styles.button}
          onPress={() => router.push('/(onboarding)/painpoints')}
        >
          <Text style={styles.buttonText}>{Copy.onboarding.welcome.cta}</Text>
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
    justifyContent: 'center',
    alignItems: 'center'
  },
  illustration: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xxl
  },
  emoji: {
    fontSize: 80
  },
  headline: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 32,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md
  },
  subtext: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 18,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.xxxl
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.white
  }
});
