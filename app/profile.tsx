import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar, BackHeader, PrimaryButton } from '../src/components/UI';
import { useApp } from '../src/context/AppContext';
import { COLORS } from '../src/theme';

const interestColors = ['#6574EA', '#F15F58', '#FF9664', '#8866E8', '#22CFA0', '#39C9E7'];
const allInterests = ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Others'];

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useApp();
  const [editVisible, setEditVisible] = useState(false);
  const [name, setName] = useState(profile.name);
  const [about, setAbout] = useState(profile.about);
  const [expanded, setExpanded] = useState(false);
  const [interests, setInterests] = useState(profile.interests);

  const save = () => {
    updateProfile({ name: name.trim() || profile.name, about, interests });
    setEditVisible(false);
  };

  return (
    <View style={styles.page}>
      <BackHeader title="Profile" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileTop}><Avatar name={profile.name} size={104} color="#A9B4C1" /><Text style={styles.name}>{profile.name}</Text>
          <View style={styles.stats}><View style={styles.stat}><Text style={styles.statNumber}>350</Text><Text style={styles.statLabel}>Following</Text></View><View style={styles.divider} /><View style={styles.stat}><Text style={styles.statNumber}>346</Text><Text style={styles.statLabel}>Followers</Text></View></View>
          <Pressable onPress={() => { setName(profile.name); setAbout(profile.about); setInterests(profile.interests); setEditVisible(true); }} style={styles.editButton}><Ionicons name="create-outline" size={22} color={COLORS.primary} /><Text style={styles.editText}>Edit Profile</Text></Pressable>
        </View>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.about}>{expanded ? profile.about : profile.about.slice(0, 165) + (profile.about.length > 165 ? '...' : '')}</Text>
        <Pressable onPress={() => setExpanded(!expanded)}><Text style={styles.readMore}>{expanded ? 'Read Less⌃' : 'Read More⌄'}</Text></Pressable>
        <View style={styles.interestHeading}><Text style={styles.sectionTitle}>Interest</Text><Pressable onPress={() => setEditVisible(true)} style={styles.change}><Ionicons name="create-outline" size={16} color={COLORS.primary} /><Text style={styles.changeText}>CHANGE</Text></Pressable></View>
        <View style={styles.interestWrap}>{allInterests.filter((item) => interests.includes(item)).map((item) => <View key={item} style={[styles.interestChip, { backgroundColor: interestColors[allInterests.indexOf(item)] }]}><Text style={styles.interestText}>{item}</Text></View>)}</View>
      </ScrollView>
      <Modal transparent visible={editVisible} animationType="slide" onRequestClose={() => setEditVisible(false)}>
        <View style={styles.modalOverlay}><Pressable style={StyleSheet.absoluteFill} onPress={() => setEditVisible(false)} /><View style={styles.sheet}>
          <View style={styles.handle} /><Text style={styles.sheetTitle}>Edit Profile</Text>
          <Text style={styles.label}>Full name</Text><TextInput value={name} onChangeText={setName} style={styles.editInput} placeholder="Your name" />
          <Text style={styles.label}>About Me</Text><TextInput value={about} onChangeText={setAbout} multiline style={[styles.editInput, { height: 90, textAlignVertical: 'top' }]} />
          <Text style={styles.label}>Interests</Text><View style={styles.interestWrap}>{allInterests.map((item, index) => {
            const selected = interests.includes(item);
            return <Pressable key={item} onPress={() => setInterests((current) => selected ? current.filter((value) => value !== item) : [...current, item])} style={[styles.interestChip, { backgroundColor: selected ? interestColors[index] : '#EEEEF3' }]}><Text style={[styles.interestText, !selected && { color: COLORS.text }]}>{item}</Text></Pressable>;
          })}</View>
          <PrimaryButton title="SAVE CHANGES" onPress={save} style={{ marginTop: 24 }} />
        </View></View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingHorizontal: 23, paddingBottom: 36 },
  profileTop: { alignItems: 'center', paddingTop: 26, paddingBottom: 36 },
  name: { color: COLORS.ink, fontSize: 25, fontWeight: '700', marginTop: 20 },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 26, marginBottom: 25 },
  stat: { width: 125, alignItems: 'center', gap: 5 },
  statNumber: { color: COLORS.ink, fontSize: 20, fontWeight: '700' },
  statLabel: { color: COLORS.muted, fontSize: 15 },
  divider: { height: 40, width: 1, backgroundColor: '#E2E2E8' },
  editButton: { height: 54, minWidth: 190, borderWidth: 1.5, borderColor: '#626DFF', borderRadius: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 13 },
  editText: { color: '#626DFF', fontSize: 16 },
  sectionTitle: { color: COLORS.text, fontSize: 21, fontWeight: '700', marginBottom: 15 },
  about: { color: '#45445A', fontSize: 16, lineHeight: 27 },
  readMore: { color: COLORS.primary, fontSize: 15, marginTop: 5 },
  interestHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 34 },
  change: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 15, paddingVertical: 9, backgroundColor: '#F0F0FF', borderRadius: 22 },
  changeText: { color: COLORS.primary, fontSize: 11, fontWeight: '700' },
  interestWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 7 },
  interestChip: { borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 },
  interestText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(10,10,30,0.35)' },
  sheet: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 24, paddingBottom: 35 },
  handle: { width: 45, height: 5, borderRadius: 4, backgroundColor: '#E2E2E9', alignSelf: 'center', marginBottom: 18 },
  sheetTitle: { color: COLORS.ink, fontSize: 23, fontWeight: '700', marginBottom: 18 },
  label: { color: COLORS.text, fontWeight: '600', marginBottom: 8, marginTop: 8 },
  editInput: { borderWidth: 1, borderColor: '#E3E3EA', borderRadius: 11, paddingHorizontal: 13, paddingVertical: 12, color: COLORS.ink, fontSize: 14 },
});
