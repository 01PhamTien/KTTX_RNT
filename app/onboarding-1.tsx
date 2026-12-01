import React from 'react';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '../src/components/UI';

export default function OnboardingOne() {
  const router = useRouter();
  return (
    <OnboardingScreen
      step={1}
      title="Explore Upcoming and Nearby Events"
      description="In publishing and graphic design, Lorem is a placeholder text commonly used to demonstrate the visual form."
      onSkip={() => router.replace('/sign-in')}
      onNext={() => router.push('/onboarding-2')}
    />
  );
}
