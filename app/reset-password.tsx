import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BackHeader, PrimaryButton, TextField } from '../src/components/UI';
import { COLORS } from '../src/theme';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const send = () => {
    if (!email.includes('@')) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }
    router.push({ pathname: '/verification', params: { email, purpose: 'reset' } });
  };
  return (
    <View style={styles.page}>
      <BackHeader title="" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.description}>Please enter your email address to request a password reset.</Text>
        <View style={{ marginTop: 28 }}><TextField value={email} onChangeText={setEmail} placeholder="abc@email.com" icon="mail-outline" keyboardType="email-address" /></View>
        <PrimaryButton title="SEND" onPress={send} style={{ marginTop: 16 }} />
        <Text style={styles.note}>Demo only: no reset email will be sent. Use OTP 1234 on the next screen.</Text>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 28, paddingTop: 6, paddingBottom: 30 },
  title: { color: COLORS.ink, fontSize: 27, fontWeight: '700', marginBottom: 14 },
  description: { color: COLORS.ink, fontSize: 16, lineHeight: 26 },
  note: { color: '#A1A1AD', fontSize: 12, lineHeight: 19, textAlign: 'center', marginTop: 18 },
});
