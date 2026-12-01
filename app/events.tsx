import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BackHeader, EventRow } from '../src/components/UI';
import { EVENTS } from '../src/data/events';
import { COLORS } from '../src/theme';

export default function EventsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'UPCOMING' | 'PAST'>('UPCOMING');
  const visible = tab === 'UPCOMING' ? EVENTS : [];
  return (
    <View style={styles.page}>
      <BackHeader title="Events" onBack={() => router.back()} right={<View style={{ flexDirection: 'row', gap: 18 }}><Pressable onPress={() => router.push('/search')}><Ionicons name="search" size={23} color={COLORS.ink} /></Pressable><Pressable onPress={() => setTab(tab === 'UPCOMING' ? 'PAST' : 'UPCOMING')}><Ionicons name="ellipsis-vertical" size={22} color={COLORS.ink} /></Pressable></View>} />
      <View style={styles.tabs}>
        <Pressable onPress={() => setTab('UPCOMING')} style={[styles.tab, tab === 'UPCOMING' && styles.tabActive]}><Text style={[styles.tabText, tab === 'UPCOMING' && styles.tabTextActive]}>UPCOMING</Text></Pressable>
        <Pressable onPress={() => setTab('PAST')} style={[styles.tab, tab === 'PAST' && styles.tabActive]}><Text style={[styles.tabText, tab === 'PAST' && styles.tabTextActive]}>PAST EVENTS</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {visible.map((event) => <EventRow key={event.id} item={event} onPress={() => router.push({ pathname: '/event-details', params: { id: event.id } })} />)}
        {visible.length === 0 ? <View style={styles.empty}><Ionicons name="calendar-outline" size={72} color="#D0D3E6" /><Text style={styles.emptyTitle}>No Past Events</Text><Text style={styles.emptyText}>Your past events will appear here.</Text><Pressable onPress={() => setTab('UPCOMING')} style={styles.explore}><Text style={styles.exploreText}>EXPLORE EVENTS</Text></Pressable></View> : null}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  tabs: { flexDirection: 'row', marginHorizontal: 24, marginTop: 15, marginBottom: 18, backgroundColor: '#F3F3F7', borderRadius: 23, padding: 4 },
  tab: { flex: 1, borderRadius: 20, alignItems: 'center', paddingVertical: 11 },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { color: '#8B8C9A', fontSize: 11, fontWeight: '700' },
  tabTextActive: { color: '#FFFFFF' },
  list: { paddingHorizontal: 22, paddingBottom: 30 },
  empty: { alignItems: 'center', paddingTop: 110 },
  emptyTitle: { color: COLORS.ink, fontSize: 20, fontWeight: '700', marginTop: 20 },
  emptyText: { color: COLORS.muted, marginTop: 8 },
  explore: { marginTop: 28, backgroundColor: COLORS.primary, paddingHorizontal: 28, paddingVertical: 15, borderRadius: 13 },
  exploreText: { color: '#FFFFFF', fontWeight: '700' },
});
