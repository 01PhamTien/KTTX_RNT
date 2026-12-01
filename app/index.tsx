import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { BrandLogo } from '../src/components/UI';

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => router.replace('/onboarding-1'), 1800);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <Pressable style={{ flex: 1 }} onPress={() => router.replace('/onboarding-1')}>
      <LinearGradient colors={['#FFFFFF', '#F8F7FF', '#FFFFFF']} style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.center}><BrandLogo /></View>
        <Text style={styles.hint}>Tap to continue</Text>
      </LinearGradient>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, justifyContent: 'center' },
  hint: { color: '#B8B8C8', fontSize: 11, marginBottom: 30 },
});
