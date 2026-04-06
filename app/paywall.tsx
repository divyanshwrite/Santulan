import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Copy } from '../utils/copy';
import { Colors, Spacing } from '../theme';
import { useUserStore } from '../store';

export default function PaywallScreen() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const user = useUserStore((state) => state.user);

  const handleSubscribe = () => {
    // TODO: Implement RevenueCat purchase
    console.log('Subscribe to', selectedPlan);
  };

  const handleDismiss = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Close Button */}
        <Pressable onPress={handleDismiss} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>

        {/* Header */}
        <Text style={styles.headline}>{Copy.paywall.headline}</Text>

        {/* Plans */}
        <View style={styles.plansContainer}>
          {/* Yearly Plan (Recommended) */}
          <Pressable
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]}
            onPress={() => setSelectedPlan('yearly')}
          >
            {selectedPlan === 'yearly' && (
              <View style={styles.recommendationBadge}>
                <Text style={styles.recommendationText}>33% Bachat</Text>
              </View>
            )}

            <Text style={styles.planName}>Annual</Text>
            <Text style={styles.planPrice}>{Copy.paywall.proYearly}</Text>
            <Text style={styles.planPerMonth}>₹66/month</Text>
          </Pressable>

          {/* Monthly Plan */}
          <Pressable
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardSelected]}
            onPress={() => setSelectedPlan('monthly')}
          >
            <Text style={styles.planName}>Monthly</Text>
            <Text style={styles.planPrice}>{Copy.paywall.proMonthly}</Text>
            <Text style={styles.planPerMonth}>₹99/month</Text>
          </Pressable>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>{Copy.paywall.features.history}</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>{Copy.paywall.features.summary}</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureCheck}>✓</Text>
            <Text style={styles.featureText}>{Copy.paywall.features.whatsapp}</Text>
          </View>
        </View>

        {/* CTA */}
        <Pressable style={styles.subscribeButton} onPress={handleSubscribe}>
          <Text style={styles.subscribeText}>
            {selectedPlan === 'yearly'
              ? `Subscribe ${Copy.paywall.proYearly}`
              : `Subscribe ${Copy.paywall.proMonthly}`}
          </Text>
        </Pressable>

        {/* Cancel Anytime */}
        <Text style={styles.cancelText}>{Copy.paywall.cancelAnytime}</Text>

        {/* Free Plan Info */}
        <View style={styles.freePlanContainer}>
          <Text style={styles.freePlanText}>
                    Free plan: 7-day history, basic streaks
          </Text>
        </View>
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
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.lg
  },
  closeText: {
    fontSize: 28,
    color: Colors.textLight
  },
  headline: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.xxxl
  },
  plansContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl
  },
  planCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent'
  },
  planCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10'
  },
  recommendationBadge: {
    position: 'absolute',
    top: -10,
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: 12
  },
  recommendationText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 10,
    color: Colors.white
  },
  planName: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.xs
  },
  planPrice: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    color: Colors.primary,
    marginBottom: 4
  },
  planPerMonth: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: Colors.textLight
  },
  featuresContainer: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: Spacing.xl,
    marginBottom: Spacing.xl
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md
  },
  featureCheck: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: Colors.accent,
    marginRight: Spacing.md
  },
  featureText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: Colors.text
  },
  subscribeButton: {
    width: '100%',
    height: 52,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md
  },
  subscribeText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: Colors.white
  },
  cancelText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Spacing.xl
  },
  freePlanContainer: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: Spacing.md
  },
  freePlanText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: Colors.textLight,
    textAlign: 'center'
  }
});
