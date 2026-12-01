import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, TextInput, View,
  type KeyboardTypeOptions, type StyleProp, type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOW } from '../theme';
import { EventArtwork } from './Artwork';
import type { EventItem } from '../data/events';

export function Page({ children, style, scroll = false, contentStyle }: {
  children: React.ReactNode; style?: StyleProp<ViewStyle>; scroll?: boolean; contentStyle?: StyleProp<ViewStyle>;
}) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.page, style]}>
      {scroll ? <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scrollContent, contentStyle]}>{children}</ScrollView> : children}
    </SafeAreaView>
  );
}
export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <View style={styles.logoRow}>
      <View style={styles.logoMark}><Text style={styles.logoMarkText}>e</Text><View style={styles.logoCut} /></View>
      <Text style={[styles.logoText, compact && { fontSize: 23 }]}>Event<Text style={{ color: COLORS.aqua }}>Hub</Text></Text>
    </View>
  );
}
export function Heading({ children, size = 26, style }: { children: React.ReactNode; size?: number; style?: any }) {
  return <Text style={[styles.heading, { fontSize: size }, style]}>{children}</Text>;
}
export function BodyText({ children, style }: { children: React.ReactNode; style?: any }) {
  return <Text style={[styles.body, style]}>{children}</Text>;
}
export function PrimaryButton({ title, onPress, icon = 'arrow-forward', disabled = false, style }: {
  title: string; onPress: () => void; icon?: keyof typeof Ionicons.glyphMap | null; disabled?: boolean; style?: any;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[styles.buttonWrap, disabled && { opacity: 0.55 }, style]}>
      <LinearGradient colors={['#655CFF', '#4D5EFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.button}>
        <Text style={styles.buttonText}>{title}</Text>
        {icon ? <View style={styles.buttonIcon}><Ionicons name={icon} size={21} color="#FFFFFF" /></View> : null}
      </LinearGradient>
    </Pressable>
  );
}
export function TextField({ value, onChangeText, placeholder, icon, secureTextEntry = false, keyboardType, autoCapitalize = 'none', right, multiline = false }: {
  value: string; onChangeText: (value: string) => void; placeholder: string; icon?: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean; keyboardType?: KeyboardTypeOptions; autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'; right?: React.ReactNode; multiline?: boolean;
}) {
  return (
    <View style={[styles.field, multiline && { height: 104, alignItems: 'flex-start', paddingTop: 15 }]}>
      {icon ? <Ionicons name={icon} size={20} color="#9293A2" style={{ marginRight: 13, marginTop: multiline ? 1 : 0 }} /> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9293A2"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        style={[styles.input, multiline && { minHeight: 78, textAlignVertical: 'top' }]}
      />
      {right}
    </View>
  );
}
export function BackHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <View style={styles.backHeader}>
      <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}><Ionicons name="arrow-back" size={25} color={COLORS.ink} /></Pressable>
      <Text style={styles.backTitle}>{title}</Text>
      <View style={{ marginLeft: 'auto' }}>{right}</View>
    </View>
  );
}
export function Avatar({ name, size = 44, color = '#F5C5B8' }: { name: string; size?: number; color?: string }) {
  const initials = name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' }}><Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: size * 0.28 }}>{initials}</Text></View>;
}
export function CategoryPill({ title, icon, color, active = true, onPress }: {
  title: string; icon: keyof typeof Ionicons.glyphMap; color: string; active?: boolean; onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.categoryPill, { backgroundColor: active ? color : '#F0F0F4' }]}>
      <Ionicons name={icon} size={18} color={active ? '#FFFFFF' : COLORS.muted} />
      <Text style={[styles.categoryText, { color: active ? '#FFFFFF' : COLORS.text }]}>{title}</Text>
    </Pressable>
  );
}
export function SectionTitle({ title, action = 'See All', onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionTitleText}>{title}</Text>
      {onPress ? <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={styles.sectionAction}>{action}</Text><Ionicons name="caret-forward" size={12} color="#A3A3B2" /></Pressable> : null}
    </View>
  );
}
export function EventCard({ item, onPress, width = 265, saved = false, onSave }: {
  item: EventItem; onPress: () => void; width?: number; saved?: boolean; onSave?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.eventCard, { width }]}>
      <View style={styles.posterWrap}>
        <EventArtwork kind={item.poster} height={142} />
        <View style={styles.dateBadge}><Text style={styles.dateDay}>{item.dateShort.split(' ')[1]}</Text><Text style={styles.dateMonth}>{item.dateShort.split(' ')[0].toUpperCase()}</Text></View>
        {onSave ? <Pressable onPress={onSave} hitSlop={8} style={styles.saveButton}><Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={18} color={COLORS.primary} /></Pressable> : null}
      </View>
      <View style={styles.eventCardBody}>
        <Text numberOfLines={1} style={styles.eventTitle}>{item.title}</Text>
        <View style={styles.goingRow}><Avatar name="Amy Lee" size={25} color="#E3A69D" /><Avatar name="Michael Uzi" size={25} color="#B9C5D9" /><Avatar name="John David" size={25} color="#E7C0A3" /><Text style={styles.goingText}>+{item.going} Going</Text></View>
        <View style={styles.locationRow}><Ionicons name="location" size={16} color="#B1B1C0" /><Text numberOfLines={1} style={styles.locationText}>{item.location}</Text></View>
      </View>
    </Pressable>
  );
}
export function EventRow({ item, onPress }: { item: EventItem; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.eventRow}>
      <View style={styles.rowPoster}><EventArtwork kind={item.poster} height={108} /></View>
      <View style={styles.eventRowInfo}>
        <Text style={styles.eventDate}>{item.dateShort} · {item.time.split(',').slice(-1)[0].trim()}</Text>
        <Text numberOfLines={2} style={styles.eventRowTitle}>{item.title}</Text>
        <View style={styles.locationRow}><Ionicons name="location" size={15} color="#B1B1C0" /><Text numberOfLines={1} style={styles.locationText}>{item.location}</Text></View>
      </View>
    </Pressable>
  );
}
export function BottomNavigation({ active, onSelect }: { active: 'home' | 'events' | 'map' | 'profile'; onSelect: (target: 'home' | 'events' | 'map' | 'profile') => void }) {
  const tabs = [
    { key: 'home' as const, label: 'Explore', icon: 'compass-outline' as const },
    { key: 'events' as const, label: 'Events', icon: 'calendar-outline' as const },
    { key: 'map' as const, label: 'Map', icon: 'location-outline' as const },
    { key: 'profile' as const, label: 'Profile', icon: 'person-outline' as const },
  ];
  return (
    <SafeAreaView edges={['bottom']} style={styles.bottomSafe}>
      <View style={styles.bottomBar}>
        {tabs.slice(0, 2).map((tab) => <Pressable key={tab.key} onPress={() => onSelect(tab.key)} style={styles.tabItem}><Ionicons name={tab.icon} size={22} color={active === tab.key ? COLORS.primary : '#C9CAD2'} /><Text style={[styles.tabLabel, active === tab.key && { color: COLORS.primary }]}>{tab.label}</Text></Pressable>)}
        <Pressable onPress={() => onSelect('events')} style={styles.fab}><Ionicons name="add" size={29} color="#FFFFFF" /></Pressable>
        {tabs.slice(2).map((tab) => <Pressable key={tab.key} onPress={() => onSelect(tab.key)} style={styles.tabItem}><Ionicons name={tab.icon} size={22} color={active === tab.key ? COLORS.primary : '#C9CAD2'} /><Text style={[styles.tabLabel, active === tab.key && { color: COLORS.primary }]}>{tab.label}</Text></Pressable>)}
      </View>
    </SafeAreaView>
  );
}
export function OnboardingScreen({ step, title, description, onNext, onSkip, isLast = false }: {
  step: 1 | 2 | 3; title: string; description: string; onNext: () => void; onSkip: () => void; isLast?: boolean;
}) {
  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 22 }}>
        <OnboardingPhone variant={step} />
      </View>
      <View style={{ backgroundColor: COLORS.primary, minHeight: 275, borderTopLeftRadius: 34, borderTopRightRadius: 34, paddingHorizontal: 28, paddingTop: 34, paddingBottom: 24, justifyContent: 'space-between' }}>
        <View>
          <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '700', textAlign: 'center', lineHeight: 30 }}>{title}</Text>
          <Text style={{ color: '#E6E5FF', fontSize: 14, lineHeight: 23, textAlign: 'center', marginTop: 15 }}>{description}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 28 }}>
          <Pressable onPress={onSkip}><Text style={{ color: '#C8C7FF', fontSize: 15 }}>Skip</Text></Pressable>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[1, 2, 3].map((item) => <View key={item} style={{ width: item === step ? 9 : 7, height: item === step ? 9 : 7, borderRadius: 5, backgroundColor: item === step ? '#FFFFFF' : '#9292FF' }} />)}
          </View>
          <Pressable onPress={onNext}><Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>{isLast ? 'Get Started' : 'Next'}</Text></Pressable>
        </View>
      </View>
    </View>
  );
}
export function OnboardingPhone({ variant }: { variant: 1 | 2 | 3 }) {
  return (
    <View style={styles.phoneOuter}>
      <View style={styles.phoneInner}>
        <View style={styles.phoneNotch} />
        {variant === 1 ? <>
          <View style={styles.phoneHeader}><View style={styles.phoneLine} /><View style={styles.phoneLineShort} /></View>
          <View style={styles.phoneSearch}><Ionicons name="search" size={12} color="#A4A4B2" /><Text style={{ color: '#A4A4B2', fontSize: 8 }}>Search...</Text></View>
          <View style={styles.phoneChips}><View style={{ backgroundColor: '#F15F58', height: 18, flex: 1, borderRadius: 9 }} /><View style={{ backgroundColor: '#FF9C66', height: 18, flex: 1, borderRadius: 9 }} /><View style={{ backgroundColor: '#27CEA0', height: 18, flex: 1, borderRadius: 9 }} /></View>
          <View style={styles.phonePoster}><EventArtwork kind="gala" height={90} /></View>
          <View style={styles.phoneLines}><View style={{ height: 5, width: '85%', backgroundColor: '#E8E8EF', borderRadius: 3 }} /><View style={{ height: 5, width: '68%', backgroundColor: '#E8E8EF', borderRadius: 3 }} /><View style={{ height: 5, width: '78%', backgroundColor: '#E8E8EF', borderRadius: 3 }} /></View>
        </> : variant === 2 ? <>
          <Text style={styles.phoneCalendarTitle}>Calendar ▴</Text><Text style={styles.phoneMonth}>‹　 March 2021　 ›</Text>
          <View style={styles.calendarGrid}>{Array.from({ length: 28 }, (_, i) => <View key={i} style={[styles.calendarCell, [8, 13, 18, 24].includes(i) && styles.calendarSelected]}><Text style={{ fontSize: 7, color: [8, 13, 18, 24].includes(i) ? '#FFFFFF' : '#5B5B6A' }}>{i + 1}</Text></View>)}</View>
          <View style={[styles.calendarEvent, { backgroundColor: '#FF9D72' }]} /><View style={[styles.calendarEvent, { backgroundColor: '#A68AF0' }]} />
        </> : <>
          <View style={styles.mapSearch}><Ionicons name="search" size={12} color="#A5A5B2" /><Text style={{ fontSize: 8, color: '#A5A5B2' }}>Search event, location...</Text></View>
          <View style={styles.mapArea}><View style={styles.mapRoadOne} /><View style={styles.mapRoadTwo} /><View style={styles.mapPinOne}><Ionicons name="musical-notes" size={10} color="#FFFFFF" /></View><View style={styles.mapPinTwo}><Ionicons name="football" size={10} color="#FFFFFF" /></View></View>
          <View style={styles.phonePoster}><EventArtwork kind="woman" height={82} /></View>
        </>}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.surface },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 28 },
  logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  logoMark: { width: 34, height: 34, borderRadius: 17, borderWidth: 6, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginRight: 5, overflow: 'hidden' },
  logoMarkText: { color: COLORS.primary, fontSize: 1 },
  logoCut: { position: 'absolute', right: -2, top: 11, width: 18, height: 6, backgroundColor: COLORS.aqua, transform: [{ rotate: '-28deg' }] },
  logoText: { fontSize: 30, fontWeight: '700', color: COLORS.primary, letterSpacing: -1 },
  heading: { color: COLORS.ink, fontWeight: '700', letterSpacing: -0.5 },
  body: { color: COLORS.text, fontSize: 15, lineHeight: 24 },
  buttonWrap: { width: '100%', borderRadius: 14, overflow: 'hidden', ...SHADOW },
  button: { minHeight: 56, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 0.5, textAlign: 'center', flex: 1, marginLeft: 20 },
  buttonIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(37,48,190,0.35)', alignItems: 'center', justifyContent: 'center' },
  field: { minHeight: 56, borderWidth: 1, borderColor: '#E1E1E8', borderRadius: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', marginBottom: 14 },
  input: { flex: 1, color: COLORS.ink, fontSize: 15, paddingVertical: 0 },
  backHeader: { flexDirection: 'row', alignItems: 'center', minHeight: 52, paddingHorizontal: 22 },
  backButton: { width: 38, height: 42, justifyContent: 'center' },
  backTitle: { color: COLORS.ink, fontSize: 23, fontWeight: '700', marginLeft: 5 },
  categoryPill: { borderRadius: 25, paddingHorizontal: 17, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 8, marginRight: 10 },
  categoryText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  sectionTitleText: { color: COLORS.text, fontSize: 22, fontWeight: '700' },
  sectionAction: { color: '#77788B', fontSize: 14, marginRight: 4 },
  eventCard: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 10, marginRight: 16, ...SHADOW },
  posterWrap: { borderRadius: 15, overflow: 'hidden', position: 'relative' },
  dateBadge: { position: 'absolute', top: 10, left: 10, width: 52, height: 57, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  dateDay: { color: COLORS.coral, fontSize: 21, fontWeight: '700' },
  dateMonth: { color: COLORS.coral, fontSize: 10, fontWeight: '700' },
  saveButton: { position: 'absolute', right: 10, top: 10, backgroundColor: '#FFFFFF', width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  eventCardBody: { paddingHorizontal: 8, paddingTop: 12, paddingBottom: 6 },
  eventTitle: { color: '#14121E', fontSize: 17, fontWeight: '700', marginBottom: 11 },
  goingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 9 },
  goingText: { color: COLORS.primary, fontSize: 13, fontWeight: '600', marginLeft: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  locationText: { color: '#9999AA', fontSize: 12, flex: 1 },
  eventRow: { flexDirection: 'row', padding: 10, borderRadius: 20, backgroundColor: '#FFFFFF', marginBottom: 14, ...SHADOW },
  rowPoster: { width: 105, height: 108, borderRadius: 13, overflow: 'hidden' },
  eventRowInfo: { flex: 1, paddingLeft: 16, justifyContent: 'center', gap: 7 },
  eventDate: { color: '#6170FF', fontSize: 13 },
  eventRowTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700', lineHeight: 21 },
  bottomSafe: { backgroundColor: '#FFFFFF' },
  bottomBar: { height: 70, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 8, borderTopWidth: 1, borderTopColor: '#F4F4F6' },
  tabItem: { width: '19%', alignItems: 'center', justifyContent: 'center', gap: 4 },
  tabLabel: { color: '#C1C2CC', fontSize: 12 },
  fab: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#5960FF', alignItems: 'center', justifyContent: 'center', marginTop: -37, ...SHADOW },
  phoneOuter: { width: 235, height: 390, borderRadius: 35, borderWidth: 9, borderColor: '#E5E8F0', backgroundColor: '#F8F9FC', padding: 8, ...SHADOW },
  phoneInner: { flex: 1, borderRadius: 25, backgroundColor: '#FFFFFF', overflow: 'hidden', padding: 10 },
  phoneNotch: { position: 'absolute', zIndex: 2, top: 0, alignSelf: 'center', width: 72, height: 12, borderBottomLeftRadius: 9, borderBottomRightRadius: 9, backgroundColor: '#DCE1EB' },
  phoneHeader: { height: 65, backgroundColor: COLORS.primary, borderRadius: 12, padding: 12, justifyContent: 'flex-end' },
  phoneLine: { height: 5, width: 65, backgroundColor: '#FFFFFF', borderRadius: 4, marginBottom: 5 },
  phoneLineShort: { height: 4, width: 40, backgroundColor: '#C5C4FF', borderRadius: 4 },
  phoneSearch: { height: 30, marginTop: 9, borderWidth: 1, borderColor: '#E8E8EE', borderRadius: 7, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 7, gap: 5 },
  phoneChips: { flexDirection: 'row', gap: 7, marginTop: 9 },
  phonePoster: { marginTop: 12, borderRadius: 9, overflow: 'hidden' },
  phoneLines: { marginTop: 8, gap: 5 },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 16 },
  calendarCell: { width: '13%', height: 23, alignItems: 'center', justifyContent: 'center', borderRadius: 12, marginBottom: 5 },
  calendarSelected: { backgroundColor: COLORS.coral },
  phoneCalendarTitle: { textAlign: 'center', marginTop: 20, color: COLORS.ink, fontWeight: '700' },
  phoneMonth: { textAlign: 'center', marginTop: 12, color: COLORS.text, fontSize: 12 },
  calendarEvent: { height: 33, borderRadius: 8, marginTop: 12 },
  mapSearch: { marginTop: 17, height: 28, borderWidth: 1, borderColor: '#E8E8EE', borderRadius: 8, alignItems: 'center', flexDirection: 'row', paddingHorizontal: 6, gap: 5 },
  mapArea: { height: 195, backgroundColor: '#F0F3F5', marginTop: 7, borderRadius: 8, overflow: 'hidden' },
  mapRoadOne: { position: 'absolute', width: 260, height: 3, backgroundColor: '#FFFFFF', top: 70, left: -10, transform: [{ rotate: '30deg' }] },
  mapRoadTwo: { position: 'absolute', width: 250, height: 3, backgroundColor: '#FFFFFF', top: 130, left: -10, transform: [{ rotate: '-25deg' }] },
  mapPinOne: { position: 'absolute', top: 40, left: 52, backgroundColor: '#5D65F9', width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  mapPinTwo: { position: 'absolute', top: 100, right: 43, backgroundColor: '#F15F58', width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
