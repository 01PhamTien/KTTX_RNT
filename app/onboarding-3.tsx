import React from 'react';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '../src/components/UI';

export default function OnboardingThree() {
  const router = useRouter();
  return (
    <OnboardingScreen
      step={3}
      title="To Look Up More Events or Activities Nearby By Map"
      description="Discover activities around you, explore the map and find events that fit your interests."
      onSkip={() => router.replace('/sign-in')}
      onNext={() => router.replace('/sign-in')}
      isLast
    />
  );
}
