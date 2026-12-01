import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { BackHeader, PrimaryButton } from '../src/components/UI';
import { COLORS } from '../src/theme';

export default function VerificationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string; purpose?: string }>();
  const email = typeof params.email === 'string' ? params.email : '';
  const purpose = typeof params.purpose === 'string' ? params.purpose : 'signup';
  const [digits, setDigits] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(20);
  type TextInputRef = React.ElementRef<typeof TextInput>;
  const inputs = useRef<Array<TextInputRef | null>>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const updateDigit = (index: number, value: string) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    setDigits((current) => current.map((item, i) => i === index ? digit : item));
    if (digit && index < 3) inputs.current[index + 1]?.focus();
  };
  const verify = () => {
    if (digits.join('') !== '1234') {
      Alert.alert('Incorrect code', 'This is a local demo. Enter 1234 to continue.');
      setDigits(['', '', '', '']);
      inputs.current[0]?.focus();
      return;
    }
    Alert.alert('Verified', purpose === 'reset' ? 'Demo verification complete. No email or SMS was sent.' : 'Email verification completed in demo mode.', [
      { text: 'Continue', onPress: () => router.replace('/sign-in') },
    ]);
  };

  return (
    <View style={styles.page}>
      <BackHeader title="" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Verification</Text>
        <Text style={styles.description}>We’ve sent you the verification code for</Text>
        <Text style={styles.email}>{email || 'your email address'}</Text>
        <Text style={styles.demo}>DEMO CODE: 1234</Text>
        <View style={styles.codeRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputs.current[index] = ref; }}
              value={digit}
              onChangeText={(value) => updateDigit(index, value)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace' && !digits[index] && index > 0) inputs.current[index - 1]?.focus();
              }}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
              style={[styles.codeBox, index === digits.findIndex((item) => !item) && styles.codeFocus]}
            />
          ))}
        </View>
        <PrimaryButton title="CONTINUE" onPress={verify} style={{ marginTop: 42 }} />
        <Pressable disabled={seconds > 0} onPress={() => { setSeconds(20); setDigits(['', '', '', '']); Alert.alert('Demo code', 'The code remains 1234. No SMS or email is sent.'); }} style={styles.resend}>
          <Text style={styles.resendText}>{seconds > 0 ? 'Re-send code in  0:' + String(seconds).padStart(2, '0') : 'Re-send demo code'}</Text>
        </Pressable>
        <Text style={styles.note}>This screen is for local testing only. It does not send a real OTP.</Text>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 28, paddingTop: 6, paddingBottom: 32 },
  title: { color: COLORS.ink, fontSize: 27, fontWeight: '700', marginBottom: 26 },
  description: { color: COLORS.ink, fontSize: 16, lineHeight: 25 },
  email: { color: COLORS.ink, fontSize: 16, fontWeight: '600', marginTop: 3 },
  demo: { color: COLORS.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1, marginTop: 20 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 26, gap: 13 },
  codeBox: { flex: 1, maxWidth: 64, height: 66, borderWidth: 1, borderColor: '#8E8E9B', borderRadius: 13, fontSize: 24, color: COLORS.ink, backgroundColor: '#FFFFFF' },
  codeFocus: { borderColor: COLORS.primary, borderWidth: 1.5 },
  resend: { alignSelf: 'center', marginTop: 27, padding: 8 },
  resendText: { color: '#5961AE', fontSize: 14 },
  note: { color: '#A1A1AD', fontSize: 11, textAlign: 'center', marginTop: 14 },
});
