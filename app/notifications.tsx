import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Avatar, BackHeader } from '../src/components/UI';
import { useApp } from '../src/context/AppContext';
import { COLORS } from '../src/theme';

const items = [
  { id: 'n1', name: 'David Silbia', message: 'Invite Jo Malone London’s Mother’s Day Presents', time: 'Just now', event: 'mother', invite: true, color: '#E6AD68' },
  { id: 'n2', name: 'Adnan Safi', message: 'Started following you', time: '5 min ago', event: 'band', invite: false, color: '#8C9F91' },
  { id: 'n3', name: 'Joan Baker', message: 'Invite A virtual Evening of Smooth Jazz', time: '20 min ago', event: 'jazz', invite: true, color: '#8998C4' },
  { id: 'n4', name: 'Ronald C. Kinch', message: 'Like your events', time: '1 hr ago', event: 'women', invite: false, color: '#7789D4' },
  { id: 'n5', name: 'Clara Tolson', message: 'Join your Event Gala Music Festival', time: '9 hr ago', event: 'gala', invite: false, color: '#A6A18B' },
  { id: 'n6', name: 'Jennifer Fritz', message: 'Invite you International Kids Safe Parents Night Out', time: 'Tue, 5:10 pm', event: 'kids', invite: true, color: '#E5A85B' },
  { id: 'n7', name: 'Eric G. Prickett', message: 'Started following you', time: 'Wed, 3:30 pm', event: 'jimi', invite: false, color: '#9CA3B0' },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const { acceptedIds, dismissedIds, acceptNotification, dismissNotification } = useApp();
  const [menuVisible, setMenuVisible] = useState(false);
  const visible = useMemo(() => items.filter((item) => !dismissedIds.includes(item.id)), [dismissedIds]);

  return (
    <View style={styles.page}>
      <BackHeader title="Notification" onBack={() => router.back()} right={<Pressable onPress={() => setMenuVisible(true)} hitSlop={10}><Ionicons name="ellipsis-vertical" size={22} color={COLORS.ink} /></Pressable>} />
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {visible.map((item) => {
          const accepted = acceptedIds.includes(item.id);
          return (
            <View key={item.id} style={styles.notification}>
              <Pressable onPress={() => router.push({ pathname: '/event-details', params: { id: item.event } })}><Avatar name={item.name} size={49} color={item.color} /></Pressable>
              <View style={styles.messageColumn}>
                <View style={styles.messageTop}><Text style={styles.message}><Text style={styles.name}>{item.name} </Text>{item.message}</Text><Text style={styles.time}>{item.time}</Text></View>
                {item.invite && !accepted ? <View style={styles.actions}>
                  <Pressable onPress={() => dismissNotification(item.id)} style={styles.reject}><Text style={styles.rejectText}>Reject</Text></Pressable>
                  <Pressable onPress={() => { acceptNotification(item.id); Alert.alert('Invitation accepted', 'You accepted the demo invitation.'); }} style={styles.accept}><Text style={styles.acceptText}>Accept</Text></Pressable>
                </View> : null}
                {accepted ? <Text style={styles.accepted}>Invitation accepted</Text> : null}
              </View>
            </View>
          );
        })}
        {visible.length === 0 ? <View style={styles.empty}><Ionicons name="notifications-off-outline" size={65} color="#D0D2E1" /><Text style={styles.emptyTitle}>No Notifications!</Text><Text style={styles.emptyText}>You’re all caught up.</Text></View> : null}
      </ScrollView>
      <Modal transparent visible={menuVisible} animationType="fade" onRequestClose={() => setMenuVisible(false)}>
        <Pressable style={styles.menuOverlay} onPress={() => setMenuVisible(false)}><View style={styles.menu}><Pressable onPress={() => { visible.forEach((item) => dismissNotification(item.id)); setMenuVisible(false); }}><Text style={styles.menuText}>Clear all notifications</Text></Pressable></View></Pressable>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  list: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 30 },
  notification: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 27 },
  messageColumn: { flex: 1, marginLeft: 14 },
  messageTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  message: { flex: 1, color: COLORS.text, fontSize: 14, lineHeight: 22 },
  name: { color: COLORS.ink, fontWeight: '700' },
  time: { color: COLORS.text, fontSize: 11, marginTop: 3 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 13 },
  reject: { flex: 1, height: 43, borderRadius: 9, borderWidth: 1, borderColor: '#E5E5EA', alignItems: 'center', justifyContent: 'center' },
  rejectText: { color: '#777780', fontSize: 14 },
  accept: { flex: 1, height: 43, borderRadius: 9, backgroundColor: '#5862FF', alignItems: 'center', justifyContent: 'center' },
  acceptText: { color: '#FFFFFF', fontSize: 14 },
  accepted: { color: '#26B98E', fontSize: 12, marginTop: 10, fontWeight: '600' },
  empty: { alignItems: 'center', paddingTop: 140 },
  emptyTitle: { color: COLORS.ink, fontSize: 20, fontWeight: '700', marginTop: 16 },
  emptyText: { color: COLORS.muted, marginTop: 8 },
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.15)', alignItems: 'flex-end', paddingTop: 90, paddingRight: 20 },
  menu: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 12, elevation: 5 },
  menuText: { color: COLORS.text, fontSize: 14 },
});
