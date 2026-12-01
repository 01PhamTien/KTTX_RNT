import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BackHeader, CategoryPill, EventRow } from '../src/components/UI';
import { EVENTS } from '../src/data/events';
import { COLORS } from '../src/theme';

const filters = [
  { title: 'Sports', icon: 'basketball-outline' as const, color: '#F15F58' },
  { title: 'Music', icon: 'musical-notes-outline' as const, color: '#FF9A62' },
  { title: 'Food', icon: 'restaurant-outline' as const, color: '#24CFA0' },
  { title: 'Art', icon: 'color-palette-outline' as const, color: '#37C8E8' },
];

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [filterVisible, setFilterVisible] = useState(false);
  const results = useMemo(() => EVENTS.filter((event) => {
    const matchQuery = (event.title + ' ' + event.location + ' ' + event.category).toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === 'All' || event.category === category;
    return matchQuery && matchCategory;
  }), [query, category]);

  return (
    <View style={styles.page}>
      <BackHeader title="Search" onBack={() => router.back()} right={<Pressable onPress={() => setFilterVisible(true)} style={styles.filter}><Ionicons name="options-outline" size={18} color={COLORS.primary} /><Text style={styles.filterText}>Filters</Text></Pressable>} />
      <View style={styles.searchBox}><Ionicons name="search" size={21} color="#A0A0AE" /><TextInput value={query} onChangeText={setQuery} placeholder="Search event, location etc." placeholderTextColor="#A0A0AE" style={styles.input} autoFocus /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories} contentContainerStyle={{ paddingHorizontal: 22 }}>
        <Pressable onPress={() => setCategory('All')} style={[styles.allChip, category === 'All' && styles.allChipActive]}><Text style={{ color: category === 'All' ? '#FFFFFF' : COLORS.text }}>All</Text></Pressable>
        {filters.map((item) => <CategoryPill key={item.title} title={item.title} icon={item.icon} color={item.color} active={category === item.title} onPress={() => setCategory(category === item.title ? 'All' : item.title)} />)}
      </ScrollView>
      <ScrollView contentContainerStyle={styles.results} showsVerticalScrollIndicator={false}>
        <Text style={styles.resultTitle}>{results.length} Events Found</Text>
        {results.map((event) => <EventRow key={event.id} item={event} onPress={() => router.push({ pathname: '/event-details', params: { id: event.id } })} />)}
        {results.length === 0 ? <View style={styles.empty}><Ionicons name="search-outline" size={48} color="#C7C8D5" /><Text style={styles.emptyTitle}>No events found</Text><Text style={styles.emptyText}>Try another keyword or category.</Text></View> : null}
      </ScrollView>
      <Modal transparent visible={filterVisible} animationType="slide" onRequestClose={() => setFilterVisible(false)}>
        <View style={styles.modalOverlay}><Pressable style={StyleSheet.absoluteFill} onPress={() => setFilterVisible(false)} /><View style={styles.sheet}>
          <View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>Filter</Text><Text style={styles.sheetLabel}>Categories</Text>
          <View style={styles.filterGrid}>
            <Pressable onPress={() => setCategory('All')} style={[styles.filterOption, category === 'All' && styles.filterOptionActive]}><Text style={{ color: category === 'All' ? COLORS.primary : COLORS.text }}>All events</Text></Pressable>
            {filters.map((item) => <Pressable key={item.title} onPress={() => setCategory(item.title)} style={[styles.filterOption, category === item.title && styles.filterOptionActive]}><Text style={{ color: category === item.title ? COLORS.primary : COLORS.text }}>{item.title}</Text></Pressable>)}
          </View>
          <Pressable onPress={() => { setCategory('All'); setQuery(''); }}><Text style={styles.reset}>RESET</Text></Pressable>
          <Pressable onPress={() => setFilterVisible(false)} style={styles.apply}><Text style={styles.applyText}>APPLY</Text></Pressable>
        </View></View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  filter: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F1FF', borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7, gap: 5 },
  filterText: { color: COLORS.primary, fontSize: 12 },
  searchBox: { height: 52, marginHorizontal: 23, marginTop: 14, paddingHorizontal: 15, borderWidth: 1, borderColor: '#E8E8EE', borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, color: COLORS.ink, fontSize: 14 },
  categories: { maxHeight: 58, marginTop: 18 },
  allChip: { height: 40, paddingHorizontal: 17, borderRadius: 20, borderWidth: 1, borderColor: '#E4E4EB', justifyContent: 'center', marginRight: 10 },
  allChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  results: { paddingHorizontal: 22, paddingTop: 20, paddingBottom: 30 },
  resultTitle: { color: COLORS.text, fontSize: 18, fontWeight: '700', marginBottom: 15 },
  empty: { alignItems: 'center', paddingTop: 90 },
  emptyTitle: { color: COLORS.ink, fontSize: 18, fontWeight: '700', marginTop: 14 },
  emptyText: { color: COLORS.muted, marginTop: 7 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(10,10,30,0.35)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 25, paddingBottom: 38 },
  sheetHandle: { width: 45, height: 5, borderRadius: 4, backgroundColor: '#E1E1E8', alignSelf: 'center', marginBottom: 20 },
  sheetTitle: { color: COLORS.ink, fontSize: 23, fontWeight: '700' },
  sheetLabel: { color: COLORS.text, fontWeight: '600', marginTop: 24, marginBottom: 14 },
  filterGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  filterOption: { paddingHorizontal: 17, paddingVertical: 11, borderWidth: 1, borderColor: '#E6E6EC', borderRadius: 20 },
  filterOptionActive: { borderColor: COLORS.primary, backgroundColor: '#F1F1FF' },
  reset: { color: COLORS.muted, textAlign: 'center', fontWeight: '700', marginTop: 24 },
  apply: { backgroundColor: COLORS.primary, padding: 16, borderRadius: 13, marginTop: 15 },
  applyText: { color: '#FFFFFF', textAlign: 'center', fontWeight: '700' },
});
