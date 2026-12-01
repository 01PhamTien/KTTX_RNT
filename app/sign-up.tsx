import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BackHeader, PrimaryButton, TextField } from '../src/components/UI';
import { COLORS } from '../src/theme';

export default function SignUpScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const signUp = () => {
    if (!name.trim() || !email.includes('@') || password.length < 4) {
      Alert.alert('Missing information', 'Enter your name, a valid email and a password of at least 4 characters.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Password mismatch', 'The two passwords do not match.');
      return;
    }
    router.push({ pathname: '/verification', params: { email, purpose: 'signup' } });
  };

  return (
    <View style={styles.page}>
      <BackHeader title="" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Sign up</Text>
        <TextField value={name} onChangeText={setName} placeholder="Full name" icon="person-outline" autoCapitalize="words" />
        <TextField value={email} onChangeText={setEmail} placeholder="abc@email.com" icon="mail-outline" keyboardType="email-address" />
        <TextField value={password} onChangeText={setPassword} placeholder="Your password" icon="lock-closed-outline" secureTextEntry={!showPassword} right={<Pressable onPress={() => setShowPassword(!showPassword)}><Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={20} color="#9999A8" /></Pressable>} />
        <TextField value={confirm} onChangeText={setConfirm} placeholder="Confirm password" icon="lock-closed-outline" secureTextEntry={!showConfirm} right={<Pressable onPress={() => setShowConfirm(!showConfirm)}><Ionicons name={showConfirm ? 'eye-outline' : 'eye-off-outline'} size={20} color="#9999A8" /></Pressable>} />
        <View style={{ marginTop: 24 }}><PrimaryButton title="SIGN UP" onPress={signUp} /></View>
        <Text style={styles.or}>OR</Text>
        <Pressable style={styles.social} onPress={() => Alert.alert('Demo', 'Google sign-in is not connected.')}><Text style={styles.google}>G</Text><Text style={styles.socialText}>Login with Google</Text></Pressable>
        <Pressable style={styles.social} onPress={() => Alert.alert('Demo', 'Facebook sign-in is not connected.')}><Ionicons name="logo-facebook" size={23} color="#1877F2" /><Text style={styles.socialText}>Login with Facebook</Text></Pressable>
        <View style={styles.footer}><Text style={styles.footerText}>Already have an account? </Text><Pressable onPress={() => router.replace('/sign-in')}><Text style={styles.link}>Signin</Text></Pressable></View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 28, paddingTop: 4, paddingBottom: 28 },
  title: { color: COLORS.ink, fontSize: 26, fontWeight: '700', marginBottom: 28 },
  or: { color: '#9B9BA7', fontSize: 14, textAlign: 'center', marginVertical: 20 },
  social: { height: 54, borderRadius: 13, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 14, marginBottom: 12, borderWidth: 1, borderColor: '#F0F0F3' },
  google: { fontSize: 23, fontWeight: '800', color: '#4285F4' },
  socialText: { color: COLORS.ink, fontSize: 15 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  footerText: { color: COLORS.ink, fontSize: 13 },
  link: { color: '#5C68FF', fontSize: 13, fontWeight: '500' },
});
