import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BrandLogo, Heading, PrimaryButton, TextField } from '../src/components/UI';
import { COLORS } from '../src/theme';

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [visible, setVisible] = useState(false);

  const signIn = () => {
    if (!email.includes('@') || password.length < 4) {
      Alert.alert('Check your details', 'Enter a valid email and a password with at least 4 characters.');
      return;
    }
    router.replace('/home');
  };

  return (
    <View style={styles.page}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.logo}><BrandLogo /></View>
        <Heading size={25} style={{ marginBottom: 24 }}>Sign in</Heading>
        <TextField value={email} onChangeText={setEmail} placeholder="abc@email.com" icon="mail-outline" keyboardType="email-address" />
        <TextField value={password} onChangeText={setPassword} placeholder="Your password" icon="lock-closed-outline" secureTextEntry={!visible} right={<Pressable onPress={() => setVisible(!visible)}><Ionicons name={visible ? 'eye-outline' : 'eye-off-outline'} size={20} color="#9999A8" /></Pressable>} />
        <View style={styles.rememberRow}>
          <View style={styles.rememberLeft}><Switch value={remember} onValueChange={setRemember} trackColor={{ false: '#D8D8E1', true: '#7774FF' }} thumbColor="#FFFFFF" /><Text style={styles.rememberText}>Remember Me</Text></View>
          <Pressable onPress={() => router.push('/reset-password')}><Text style={styles.link}>Forgot Password?</Text></Pressable>
        </View>
        <PrimaryButton title="SIGN IN" onPress={signIn} />
        <Text style={styles.or}>OR</Text>
        <Pressable style={styles.social} onPress={() => Alert.alert('Demo', 'Google sign-in is not connected in this demo.')}><Text style={styles.google}>G</Text><Text style={styles.socialText}>Login with Google</Text></Pressable>
        <Pressable style={styles.social} onPress={() => Alert.alert('Demo', 'Facebook sign-in is not connected in this demo.')}><Ionicons name="logo-facebook" size={23} color="#1877F2" /><Text style={styles.socialText}>Login with Facebook</Text></Pressable>
        <View style={styles.footer}><Text style={styles.footerText}>Don’t have an account? </Text><Pressable onPress={() => router.push('/sign-up')}><Text style={styles.link}>Sign up</Text></Pressable></View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 28, paddingTop: 38, paddingBottom: 30 },
  logo: { alignItems: 'center', marginTop: 18, marginBottom: 55 },
  rememberRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2, marginBottom: 24 },
  rememberLeft: { flexDirection: 'row', alignItems: 'center', marginLeft: -7 },
  rememberText: { color: COLORS.text, fontSize: 13, marginLeft: 5 },
  link: { color: '#5C68FF', fontSize: 13, fontWeight: '500' },
  or: { color: '#9B9BA7', fontSize: 14, textAlign: 'center', marginVertical: 22 },
  social: { height: 54, borderRadius: 13, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 14, marginBottom: 12, borderWidth: 1, borderColor: '#F0F0F3' },
  google: { fontSize: 23, fontWeight: '800', color: '#4285F4' },
  socialText: { color: COLORS.ink, fontSize: 15 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 15 },
  footerText: { color: COLORS.ink, fontSize: 13 },
});
