import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { BottomNavigation } from '../src/components/UI';
import { EventArtwork as PosterArtwork } from '../src/components/Artwork';
import { EVENTS, type EventItem } from '../src/data/events';
import { useApp } from '../src/context/AppContext';
import { COLORS, SHADOW } from '../src/theme';

const MAP_LOCATIONS: Record<string, { latitude: number; longitude: number }> = {
  band: { latitude: 51.5169, longitude: -0.0832 },
  mother: { latitude: 36.9741, longitude: -122.0308 },
  jazz: { latitude: 37.8077, longitude: -122.2708 },
  women: { latitude: 37.7909, longitude: -122.4009 },
  kids: { latitude: 37.8091, longitude: -122.2688 },
  jimi: { latitude: 36.9627, longitude: -122.0247 },
  gala: { latitude: 51.5180, longitude: -0.0818 },
};

const CATEGORY_OPTIONS = [
  { title: 'All', label: 'All events', icon: 'apps-outline' as const, color: COLORS.primary },
  { title: 'Sports', label: 'Sports', icon: 'basketball-outline' as const, color: COLORS.coral },
  { title: 'Music', label: 'Music', icon: 'musical-notes-outline' as const, color: COLORS.orange },
  { title: 'Food', label: 'Food', icon: 'restaurant-outline' as const, color: COLORS.green },
  { title: 'Art', label: 'Art', icon: 'color-palette-outline' as const, color: COLORS.cyan },
];

function markerColor(category: string) {
  if (category === 'Sports') return '#F15F58';
  if (category === 'Music') return '#6674F5';
  if (category === 'Food') return '#22CFA0';
  return '#35BDEB';
}
function markerSymbol(category: string) {
  if (category === 'Sports') return '●';
  if (category === 'Music') return '♫';
  if (category === 'Food') return '✣';
  return '✦';
}

function createMapHtml(events: EventItem[], selectedId: string) {
  const points = events.map((event) => ({
    id: event.id,
    title: event.title,
    category: event.category,
    latitude: MAP_LOCATIONS[event.id]?.latitude ?? 36.9741,
    longitude: MAP_LOCATIONS[event.id]?.longitude ?? -122.0308,
    color: markerColor(event.category),
    symbol: markerSymbol(event.category),
  }));
  const selected = points.find((point) => point.id === selectedId) ?? points[0];
  const center = selected ? '[' + selected.latitude + ',' + selected.longitude + ']' : '[36.9741,-122.0308]';
  return [
    '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">',
    '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>',
    '<style>html,body,#map{height:100%;width:100%;margin:0;background:#f4f4f4;overflow:hidden}.leaflet-control-attribution{font-size:9px!important;background:rgba(255,255,255,.75)!important}.leaflet-control-attribution a{color:#555}.event-pin{width:42px;height:42px;border:4px solid #fff;border-radius:14px 14px 14px 4px;transform:rotate(-45deg);box-shadow:0 5px 16px rgba(32,34,60,.2);display:flex;align-items:center;justify-content:center}.event-pin span{transform:rotate(45deg);font:700 20px Arial;color:#fff}.leaflet-marker-icon{background:transparent;border:0}</style>',
    '</head><body><div id="map"></div>',
    '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>',
    'const points = ' + JSON.stringify(points).replace(/</g, '\\u003c') + ';',
    'const map = L.map("map",{zoomControl:false,attributionControl:true}).setView(' + center + ',12);',
    'L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(map);',
    'const markerLayer = L.layerGroup().addTo(map);',
    'points.forEach(function(point){',
    ' const icon=L.divIcon({className:"leaflet-marker-icon",html:"<div class=\\"event-pin\\" style=\\"background:"+point.color+"\\"><span>"+point.symbol+"</span></div>",iconSize:[42,42],iconAnchor:[21,21]});',
    ' L.marker([point.latitude,point.longitude],{icon:icon}).addTo(markerLayer).on("click",function(){window.ReactNativeWebView.postMessage(point.id);});',
    '});',
    'window.focusEvent=function(id){const point=points.find(function(item){return item.id===id;});if(point){map.flyTo([point.latitude,point.longitude],13,{duration:.55});}};',
    'setTimeout(function(){map.invalidateSize();},250);',
    '</script></body></html>',
  ].join('');
}

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string }>();
  const initialId = typeof params.id === 'string' && EVENTS.some((event) => event.id === params.id) ? params.id : 'mother';
  const [selectedId, setSelectedId] = useState(initialId);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef<WebView>(null);
  const { savedIds, toggleSaved } = useApp();

  const filteredEvents = useMemo(() => EVENTS.filter((event) => {
    const matchesCategory = category === 'All' || event.category === category;
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = !normalizedQuery || [event.title, event.venue, event.location, event.category].some((value) => value.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesQuery;
  }), [category, query]);
  const mapKey = filteredEvents.map((event) => event.id).join('-') || 'no-events';
  const mapHtml = useMemo(() => createMapHtml(filteredEvents, selectedId), [mapKey]);

  useEffect(() => {
    if (filteredEvents.length && !filteredEvents.some((event) => event.id === selectedId)) {
      setSelectedId(filteredEvents[0].id);
    }
  }, [mapKey, selectedId]);
  useEffect(() => {
    setMapLoaded(false);
  }, [mapKey]);
  useEffect(() => {
    if (mapLoaded) {
      mapRef.current?.injectJavaScript('window.focusEvent && window.focusEvent(' + JSON.stringify(selectedId) + '); true;');
    }
  }, [selectedId, mapLoaded]);

  const selectedEvent = filteredEvents.find((event) => event.id === selectedId) ?? filteredEvents[0];
  const handleMapMessage = (message: WebViewMessageEvent) => {
    const id = message.nativeEvent.data;
    if (filteredEvents.some((event) => event.id === id)) setSelectedId(id);
  };
  const selectCategory = (value: string) => {
    setCategory(value);
    setFilterOpen(false);
  };
  const openEvent = (event: EventItem) => {
    router.push({ pathname: '/event-details', params: { id: event.id } });
  };

  return (
    <View style={styles.page}>
      <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
      <WebView
        key={mapKey}
        ref={mapRef}
        source={{ html: mapHtml }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        onLoadEnd={() => setMapLoaded(true)}
        onMessage={handleMapMessage}
        style={styles.webMap}
      />

      <View style={[styles.topControls, { top: insets.top + 12 }]}>
        <View style={styles.searchRow}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={23} color={COLORS.ink} />
          </Pressable>
          <Ionicons name="search" size={19} color="#A4A5B3" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Find for event or venue..."
            placeholderTextColor="#A4A5B3"
            style={styles.searchInput}
            returnKeyType="search"
          />
          <Pressable
            onPress={() => mapRef.current?.injectJavaScript('window.focusEvent && window.focusEvent(' + JSON.stringify(selectedId) + '); true;')}
            style={styles.locateButton}
            accessibilityLabel="Center selected event"
          >
            <Ionicons name="locate" size={23} color={COLORS.primary} />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {CATEGORY_OPTIONS.map((item) => (
            <Pressable key={item.title} onPress={() => selectCategory(item.title)} style={[styles.categoryChip, category === item.title && styles.categoryChipActive]}>
              <Ionicons name={item.icon} size={19} color={item.color} />
              <Text style={styles.categoryText}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Pressable
        onPress={() => setFilterOpen(true)}
        style={[styles.filterButton, { bottom: 172 + insets.bottom }]}
        accessibilityLabel="Open map filters"
      >
        <Ionicons name="options" size={23} color={COLORS.primary} />
      </Pressable>

      <View style={[styles.eventCarousel, { bottom: 72 + insets.bottom }]}>
        {selectedEvent ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventCarouselContent}>
            {filteredEvents.map((event) => (
              <View key={event.id} style={[styles.eventCard, selectedId === event.id && styles.eventCardSelected]}>
                <Pressable onPress={() => setSelectedId(event.id)} style={styles.eventCardMain}>
                  <View style={styles.posterWrap}><PosterArtwork kind={event.poster} height={94} /></View>
                  <View style={styles.eventInfo}>
                    <Text style={styles.eventDate}>{event.dateShort} · {event.time.split(',').slice(-1)[0].trim()}</Text>
                    <Text numberOfLines={2} style={styles.eventTitle}>{event.title}</Text>
                    <View style={styles.locationRow}><Ionicons name="location" size={14} color="#A3A4B3" /><Text numberOfLines={1} style={styles.locationText}>{event.location}</Text></View>
                  </View>
                </Pressable>
                <Pressable onPress={() => toggleSaved(event.id)} style={styles.saveButton}>
                  <Ionicons name={savedIds.includes(event.id) ? 'bookmark' : 'bookmark-outline'} size={20} color={COLORS.primary} />
                </Pressable>
                <Pressable onPress={() => openEvent(event)} style={styles.detailsButton}>
                  <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
                </Pressable>
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyCard}><Text style={styles.emptyText}>No events found. Try another search or category.</Text></View>
        )}
      </View>

      <View style={styles.bottomNavigation}>
        <BottomNavigation active="map" onSelect={(target) => {
          if (target === 'home') router.push('/home');
          if (target === 'events') router.push('/events');
          if (target === 'map') return;
          if (target === 'profile') router.push('/profile');
        }} />
      </View>

      <Modal visible={filterOpen} transparent animationType="fade" onRequestClose={() => setFilterOpen(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setFilterOpen(false)}>
          <View style={[styles.filterSheet, { paddingBottom: Math.max(insets.bottom, 22) }]} onStartShouldSetResponder={() => true}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Filter events on map</Text>
            {CATEGORY_OPTIONS.map((item) => (
              <Pressable key={item.title} onPress={() => selectCategory(item.title)} style={styles.filterOption}>
                <View style={[styles.optionIcon, { backgroundColor: item.color + '18' }]}><Ionicons name={item.icon} size={20} color={item.color} /></View>
                <Text style={styles.optionLabel}>{item.label}</Text>
                {category === item.title ? <Ionicons name="checkmark-circle" size={21} color={COLORS.primary} /> : <View style={styles.optionEmpty} />}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
      {!mapLoaded ? <View pointerEvents="none" style={styles.loading}><ActivityIndicator color={COLORS.primary} /><Text style={styles.loadingText}>Loading map…</Text></View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F4F6' },
  webMap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#F4F4F6' },
  topControls: { position: 'absolute', left: 22, right: 22, gap: 16 },
  searchRow: { minHeight: 58, borderRadius: 18, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingLeft: 12, paddingRight: 8, ...SHADOW },
  backButton: { width: 34, height: 42, alignItems: 'center', justifyContent: 'center', marginRight: 5 },
  searchInput: { flex: 1, color: COLORS.ink, fontSize: 15, paddingVertical: 8, paddingHorizontal: 9 },
  locateButton: { width: 46, height: 46, borderRadius: 14, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginLeft: 5, ...SHADOW },
  categoryRow: { gap: 10, paddingRight: 16 },
  categoryChip: { height: 47, paddingHorizontal: 17, borderRadius: 24, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', gap: 9, ...SHADOW },
  categoryChipActive: { borderWidth: 1.5, borderColor: COLORS.primary },
  categoryText: { color: '#77788B', fontSize: 14, fontWeight: '500' },
  filterButton: { position: 'absolute', right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', ...SHADOW },
  eventCarousel: { position: 'absolute', left: 0, right: 0 },
  eventCarouselContent: { paddingHorizontal: 20, gap: 12 },
  eventCard: { width: 335, minHeight: 118, borderRadius: 20, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', padding: 10, borderWidth: 2, borderColor: 'transparent', ...SHADOW },
  eventCardSelected: { borderColor: '#E4E5FF' },
  eventCardMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  posterWrap: { width: 83, height: 94, borderRadius: 12, overflow: 'hidden', backgroundColor: '#F3E9E5' },
  eventInfo: { flex: 1, gap: 5 },
  eventDate: { color: COLORS.primary, fontSize: 12, fontWeight: '500' },
  eventTitle: { color: COLORS.ink, fontSize: 15, lineHeight: 20, fontWeight: '700' },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  locationText: { flex: 1, color: COLORS.muted, fontSize: 11 },
  saveButton: { position: 'absolute', right: 39, top: 8, padding: 4, zIndex: 2 },
  detailsButton: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginLeft: 4 },
  emptyCard: { marginHorizontal: 22, minHeight: 78, borderRadius: 18, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: 15, ...SHADOW },
  emptyText: { color: COLORS.muted, fontSize: 13, textAlign: 'center' },
  bottomNavigation: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(20,20,40,0.3)' },
  filterSheet: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 26, borderTopRightRadius: 26, paddingHorizontal: 24, paddingTop: 13 },
  sheetHandle: { width: 42, height: 5, borderRadius: 4, backgroundColor: '#E4E4EA', alignSelf: 'center', marginBottom: 19 },
  sheetTitle: { color: COLORS.ink, fontSize: 20, fontWeight: '700', marginBottom: 12 },
  filterOption: { flexDirection: 'row', alignItems: 'center', minHeight: 56, borderBottomWidth: 1, borderBottomColor: '#F0F0F4' },
  optionIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  optionLabel: { color: COLORS.text, fontSize: 15, flex: 1 },
  optionEmpty: { width: 21, height: 21, borderRadius: 11, borderWidth: 1.5, borderColor: '#D9D9E2' },
  loading: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(248,248,250,0.72)' },
  loadingText: { color: COLORS.muted, fontSize: 13, marginTop: 9 },
});
