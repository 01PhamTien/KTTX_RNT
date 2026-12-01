import React from 'react';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '../src/components/UI';

export default function OnboardingTwo() {
  const router = useRouter();
  return (
    <OnboardingScreen
      step={2}
      title="We Have Modern Events Calendar Feature"
      description="In publishing and graphic design, Lorem is a placeholder text commonly used to demonstrate the visual form."
      onSkip={() => router.replace('/sign-in')}
      onNext={() => router.push('/onboarding-3')}
    />
  );
}
