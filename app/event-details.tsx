import React, { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, StatusBar, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar, PrimaryButton } from '../src/components/UI';
import { EventArtwork } from '../src/components/Artwork';
import { getEvent } from '../src/data/events';
import { useApp } from '../src/context/AppContext';
import { COLORS, SHADOW } from '../src/theme';

export default function EventDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const event = getEvent(typeof id === 'string' ? id : undefined);
  const { savedIds, toggleSaved } = useApp();
  const saved = savedIds.includes(event.id);
  const [booking, setBooking] = useState(false);
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.page}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 115 }}>
        <View style={styles.hero}>
          <EventArtwork kind={event.poster} height={270} />
          <View style={[styles.heroBar, { top: insets.top + 10 }]}>
            <Pressable onPress={() => router.back()} style={styles.heroIcon}><Ionicons name="arrow-back" size={25} color="#FFFFFF" /></Pressable>
            <Text style={styles.heroTitle}>Event Details</Text>
            <Pressable onPress={() => toggleSaved(event.id)} style={styles.heroIcon}><Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color="#FFFFFF" /></Pressable>
          </View>
        </View>
        <View style={styles.goingPill}>
          <View style={styles.avatars}><Avatar name="Amy Lee" size={42} color="#E7B19D" /><View style={{ marginLeft: -12 }}><Avatar name="Michael Uzi" size={42} color="#B5C3D5" /></View><View style={{ marginLeft: -12 }}><Avatar name="John David" size={42} color="#D8A783" /></View></View>
          <Text style={styles.goingText}>+{event.going} Going</Text>
          <Pressable onPress={() => Alert.alert('Invite friends', 'Invite sharing will be connected later.')} style={styles.invite}><Text style={styles.inviteText}>Invite</Text></Pressable>
        </View>
        <View style={styles.content}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <View style={styles.infoRow}><View style={styles.infoIcon}><Ionicons name="calendar" size={25} color={COLORS.primary} /></View><View style={styles.infoText}><Text style={styles.infoHeading}>{event.date}</Text><Text style={styles.infoSub}>{event.time}</Text></View></View>
          <Pressable style={styles.infoRow} onPress={() => router.push({ pathname: '/map', params: { id: event.id } })}><View style={styles.infoIcon}><Ionicons name="location" size={27} color={COLORS.primary} /></View><View style={styles.infoText}><Text style={styles.infoHeading}>{event.venue}</Text><Text style={styles.infoSub}>{event.location}</Text><Text style={{ color: COLORS.primary, fontSize: 12, fontWeight: '600', marginTop: 5 }}>View on map</Text></View><Ionicons name="chevron-forward" size={18} color={COLORS.muted} /></Pressable>
          <View style={styles.organizerRow}><Avatar name={event.organizer} size={54} color="#C56E4C" /><View style={{ flex: 1, marginLeft: 13 }}><Text style={styles.organizerName}>{event.organizer}</Text><Text style={styles.infoSub}>Organizer</Text></View><Pressable style={styles.follow} onPress={() => Alert.alert('Follow', 'Organizer followed in demo mode.')}><Text style={styles.followText}>Follow</Text></Pressable></View>
          <Text style={styles.aboutTitle}>About Event</Text>
          <Text style={styles.aboutText}>{event.about} Food from local food trucks will be available for purchase.</Text>
          <Pressable onPress={() => Alert.alert('About Event', event.about)}><Text style={styles.readMore}>Read More⌄</Text></Pressable>
        </View>
      </ScrollView>
      <View style={[styles.bottomCta, { paddingBottom: Math.max(insets.bottom, 14) }]}><PrimaryButton title={'BUY TICKET $' + event.price} onPress={() => setBooking(true)} /></View>
      <Modal transparent visible={booking} animationType="slide" onRequestClose={() => setBooking(false)}>
        <View style={styles.modalOverlay}><Pressable style={StyleSheet.absoluteFill} onPress={() => setBooking(false)} /><View style={styles.sheet}>
          <View style={styles.handle} /><Text style={styles.sheetTitle}>Select Ticket</Text><Text style={styles.ticketName}>Standard Ticket</Text><Text style={styles.ticketPrice}>$ {event.price} / ticket</Text>
          <View style={styles.quantityRow}><Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))} style={styles.quantityButton}><Ionicons name="remove" size={22} color={COLORS.primary} /></Pressable><Text style={styles.quantity}>{quantity}</Text><Pressable onPress={() => setQuantity(Math.min(10, quantity + 1))} style={styles.quantityButton}><Ionicons name="add" size={22} color={COLORS.primary} /></Pressable></View>
          <View style={styles.totalRow}><Text style={styles.totalLabel}>Total</Text><Text style={styles.total}>$ {event.price * quantity}</Text></View>
          <Text style={styles.demoNote}>Demo booking only. No payment is processed.</Text>
          <PrimaryButton title="CONFIRM BOOKING" onPress={() => { setBooking(false); Alert.alert('Booking confirmed', quantity + ' demo ticket(s) reserved for ' + event.title + '. No payment was taken.'); }} />
        </View></View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  hero: { height: 270, backgroundColor: '#682E2C' },
  heroBar: { position: 'absolute', left: 22, right: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroIcon: { width: 43, height: 43, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  heroTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', flex: 1, marginLeft: 12 },
  goingPill: { marginHorizontal: 22, marginTop: -31, minHeight: 76, borderRadius: 40, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, ...SHADOW },
  avatars: { flexDirection: 'row', alignItems: 'center' },
  goingText: { color: COLORS.primary, fontSize: 15, fontWeight: '700', marginLeft: 10, flex: 1 },
  invite: { backgroundColor: '#5962FF', paddingHorizontal: 19, paddingVertical: 12, borderRadius: 12 },
  inviteText: { color: '#FFFFFF', fontSize: 14 },
  content: { paddingHorizontal: 23, paddingTop: 32 },
  eventTitle: { color: COLORS.ink, fontSize: 31, lineHeight: 39, fontWeight: '500', marginBottom: 28 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  infoIcon: { width: 58, height: 58, borderRadius: 15, backgroundColor: '#F0F0FF', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  infoText: { flex: 1 },
  infoHeading: { color: COLORS.text, fontSize: 17, fontWeight: '700', marginBottom: 6 },
  infoSub: { color: COLORS.muted, fontSize: 14 },
  organizerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 7, marginBottom: 30 },
  organizerName: { color: COLORS.ink, fontSize: 17, marginBottom: 5 },
  follow: { paddingHorizontal: 18, paddingVertical: 10, backgroundColor: '#F0F0FF', borderRadius: 12 },
  followText: { color: COLORS.primary, fontSize: 14 },
  aboutTitle: { color: COLORS.text, fontSize: 21, fontWeight: '700', marginBottom: 15 },
  aboutText: { color: COLORS.text, fontSize: 16, lineHeight: 27 },
  readMore: { color: COLORS.primary, fontSize: 15, marginTop: 7 },
  bottomCta: { position: 'absolute', left: 22, right: 22, bottom: 0, backgroundColor: 'rgba(255,255,255,0.97)', paddingTop: 12 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(12,12,30,0.35)' },
  sheet: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 25, paddingBottom: 34 },
  handle: { width: 45, height: 5, borderRadius: 4, backgroundColor: '#E2E2E9', alignSelf: 'center', marginBottom: 22 },
  sheetTitle: { color: COLORS.ink, fontSize: 23, fontWeight: '700' },
  ticketName: { color: COLORS.text, fontSize: 16, fontWeight: '600', marginTop: 24 },
  ticketPrice: { color: COLORS.primary, marginTop: 7 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 25, marginVertical: 22 },
  quantityButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#F0F0FF', alignItems: 'center', justifyContent: 'center' },
  quantity: { color: COLORS.ink, fontSize: 22, fontWeight: '700' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#ECECF1', paddingTop: 18 },
  totalLabel: { color: COLORS.text, fontSize: 16 },
  total: { color: COLORS.primary, fontSize: 22, fontWeight: '700' },
  demoNote: { color: COLORS.muted, fontSize: 12, textAlign: 'center', marginVertical: 18 },
});
