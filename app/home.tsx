import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomNavigation, CategoryPill, EventCard, EventRow, SectionTitle } from '../src/components/UI';
import { EVENTS } from '../src/data/events';
import { useApp } from '../src/context/AppContext';
import { COLORS, SHADOW } from '../src/theme';

const categories = [
  { title: 'Sports', icon: 'basketball-outline' as const, color: '#F15F58' },
  { title: 'Music', icon: 'musical-notes-outline' as const, color: '#FF9A62' },
  { title: 'Food', icon: 'restaurant-outline' as const, color: '#24CFA0' },
  { title: 'Art', icon: 'color-palette-outline' as const, color: '#37C8E8' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedIds, toggleSaved } = useApp();
  const [category, setCategory] = useState('All');
  const [drawer, setDrawer] = useState(false);
  const visibleEvents = useMemo(() => category === 'All' ? EVENTS : EVENTS.filter((item) => item.category === category), [category]);

  const navigate = (target: 'home' | 'events' | 'map' | 'profile') => {
    if (target === 'events') router.push('/events');
    if (target === 'map') router.push('/search');
    if (target === 'profile') router.push('/profile');
  };

  return (
    <View style={styles.page}>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 22 }}>
        <View style={[styles.hero, { paddingTop: insets.top + 14 }]}>
          <View style={styles.headerRow}>
            <Pressable onPress={() => setDrawer(true)} style={styles.iconCircle}><Ionicons name="menu" size={27} color="#FFFFFF" /></Pressable>
            <View style={styles.location}><Text style={styles.locationCaption}>Current Location⌄</Text><Text style={styles.locationValue}>New York, USA</Text></View>
            <Pressable onPress={() => router.push('/notifications')} style={styles.bell}><Ionicons name="notifications-outline" size={23} color="#FFFFFF" /><View style={styles.bellDot} /></Pressable>
          </View>
          <View style={styles.searchRow}>
            <Pressable onPress={() => router.push('/search')} style={styles.searchInput}><Ionicons name="search" size={23} color="#FFFFFF" /><Text style={styles.searchPlaceholder}>Search...</Text></Pressable>
            <Pressable onPress={() => router.push('/search')} style={styles.filterButton}><Ionicons name="options" size={18} color="#FFFFFF" /><Text style={styles.filterText}>Filters</Text></Pressable>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories} contentContainerStyle={{ paddingHorizontal: 25 }}>
          {categories.map((item) => <CategoryPill key={item.title} title={item.title} icon={item.icon} color={item.color} active={category === 'All' || category === item.title} onPress={() => setCategory(category === item.title ? 'All' : item.title)} />)}
        </ScrollView>
        <View style={styles.section}>
          <SectionTitle title="Upcoming Events" onPress={() => router.push('/events')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 5, paddingRight: 20 }}>
            {visibleEvents.slice(0, 5).map((event) => <EventCard key={event.id} item={event} onPress={() => router.push({ pathname: '/event-details', params: { id: event.id } })} saved={savedIds.includes(event.id)} onSave={() => toggleSaved(event.id)} />)}
          </ScrollView>
        </View>
        <View style={styles.inviteBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
            <Pressable onPress={() => Alert.alert('Invite friends', 'Invite sharing will be connected in a later version.')} style={styles.inviteButton}><Text style={styles.inviteButtonText}>INVITE</Text></Pressable>
          </View>
          <View style={styles.giftWrap}><View style={styles.giftLid} /><View style={styles.giftBox}><View style={styles.giftRibbon} /></View><Text style={styles.confetti}>✦　•　✧</Text></View>
        </View>
        <View style={[styles.section, { paddingTop: 28 }]}>
          <SectionTitle title="Nearby You" onPress={() => router.push('/events')} />
          {EVENTS.slice(2, 4).map((event) => <EventRow key={event.id} item={event} onPress={() => router.push({ pathname: '/event-details', params: { id: event.id } })} />)}
        </View>
      </ScrollView>
      <BottomNavigation active="home" onSelect={navigate} />
      <Modal visible={drawer} transparent animationType="fade" onRequestClose={() => setDrawer(false)}>
        <View style={styles.drawerOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setDrawer(false)} />
          <View style={[styles.drawer, { paddingTop: insets.top + 24 }]}>
            <View style={styles.drawerProfile}><View style={styles.drawerAvatar}><Text style={{ color: '#FFFFFF', fontWeight: '700' }}>AS</Text></View><Text style={styles.drawerName}>Ashfak Sayem</Text><Text style={styles.drawerEmail}>ashfak@example.com</Text></View>
            {[['person-outline', 'My Profile', '/profile'], ['chatbubble-ellipses-outline', 'Messages', '/notifications'], ['calendar-outline', 'Calendar', '/events'], ['bookmark-outline', 'Bookmark', '/events'], ['notifications-outline', 'Notifications', '/notifications'], ['settings-outline', 'Settings', '/profile']].map(([icon, label, route]) => <Pressable key={label} onPress={() => { setDrawer(false); router.push(route as any); }} style={styles.drawerItem}><Ionicons name={icon as any} size={21} color="#77788B" /><Text style={styles.drawerLabel}>{label}</Text></Pressable>)}
            <Pressable onPress={() => { setDrawer(false); router.replace('/sign-in'); }} style={styles.drawerItem}><Ionicons name="log-out-outline" size={21} color="#77788B" /><Text style={styles.drawerLabel}>Sign Out</Text></Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  hero: { backgroundColor: COLORS.primary, paddingHorizontal: 24, paddingBottom: 36, borderBottomLeftRadius: 38, borderBottomRightRadius: 38 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  iconCircle: { width: 38, height: 42, justifyContent: 'center' },
  location: { alignItems: 'center', flex: 1 },
  locationCaption: { color: '#C8C6FF', fontSize: 13 },
  locationValue: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', marginTop: 3 },
  bell: { width: 43, height: 43, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' },
  bellDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00D9E8', position: 'absolute', top: 9, right: 10 },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginTop: 30, gap: 10 },
  searchInput: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, height: 48 },
  searchPlaceholder: { color: '#B9B6FF', fontSize: 22 },
  filterButton: { flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 24, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: 'rgba(255,255,255,0.18)' },
  filterText: { color: '#FFFFFF', fontSize: 13 },
  categories: { marginTop: -23, maxHeight: 60 },
  section: { paddingLeft: 25, paddingTop: 28 },
  inviteBanner: { marginHorizontal: 25, marginTop: 28, minHeight: 145, borderRadius: 22, backgroundColor: '#D9FFFF', padding: 20, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
  inviteTitle: { color: COLORS.ink, fontSize: 20, fontWeight: '700' },
  inviteSubtitle: { color: '#66708D', fontSize: 15, marginTop: 8 },
  inviteButton: { backgroundColor: '#00D8E5', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 9, alignSelf: 'flex-start', marginTop: 14 },
  inviteButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  giftWrap: { width: 118, height: 110, alignItems: 'center', justifyContent: 'center' },
  giftBox: { width: 74, height: 58, backgroundColor: '#FFD344', transform: [{ rotate: '8deg' }], alignItems: 'center' },
  giftLid: { width: 88, height: 18, backgroundColor: '#7868E8', transform: [{ rotate: '8deg' }], marginBottom: -3, zIndex: 1 },
  giftRibbon: { width: 14, height: 58, backgroundColor: '#F3B933' },
  confetti: { position: 'absolute', top: 4, right: 0, color: '#E87B4D', fontSize: 16 },
  drawerOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', flexDirection: 'row' },
  drawer: { width: '78%', backgroundColor: '#FFFFFF', paddingHorizontal: 23 },
  drawerProfile: { paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: '#F0F0F3', marginBottom: 12 },
  drawerAvatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#DDAE9E', alignItems: 'center', justifyContent: 'center' },
  drawerName: { color: COLORS.ink, fontSize: 17, fontWeight: '700', marginTop: 12 },
  drawerEmail: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  drawerItem: { height: 52, flexDirection: 'row', alignItems: 'center', gap: 17 },
  drawerLabel: { color: COLORS.text, fontSize: 15 },
});
