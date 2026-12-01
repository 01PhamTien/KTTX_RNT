import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import * as Location from 'expo-location';
import { BottomNavigation } from '../src/components/UI';
import { EventArtwork as PosterArtwork } from '../src/components/Artwork';
import { EVENTS, type EventItem } from '../src/data/events';
import { useApp } from '../src/context/AppContext';
import { COLORS, SHADOW } from '../src/theme';

type Coordinates = { latitude: number; longitude: number };
type RouteStep = {
  distance: number;
  duration: number;
  name: string;
  maneuver: { type: string; modifier?: string; location: [number, number] };
};
type RouteResult = {
  distance: number;
  duration: number;
  geometry: { coordinates: [number, number][] };
  legs: { steps: RouteStep[] }[];
};
type RouteState = { distance: number; duration: number; coordinates: [number, number][]; steps: RouteStep[] };

const MAP_LOCATIONS: Record<string, Coordinates> = {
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
function formatDistance(meters: number) {
  return meters < 1000 ? Math.round(meters) + ' m' : (meters / 1000).toFixed(1) + ' km';
}
function formatDuration(seconds: number) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return minutes + ' phút';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? hours + ' giờ ' + rest + ' phút' : hours + ' giờ';
}
function distanceBetween(a: Coordinates, b: Coordinates) {
  const toRad = (value: number) => value * Math.PI / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
function maneuverText(step?: RouteStep) {
  if (!step) return 'Tiếp tục đi theo tuyến đường';
  const type = step.maneuver.type;
  const modifier = step.maneuver.modifier ?? '';
  if (type === 'arrive') return 'Bạn đã đến điểm đến';
  if (type === 'depart') return 'Bắt đầu di chuyển';
  if (type === 'roundabout' || type === 'rotary') return 'Đi vào vòng xuyến' + (step.name ? ' tại ' + step.name : '');
  if (type === 'merge') return 'Nhập vào đường' + (step.name ? ' ' + step.name : '');
  if (type === 'fork') return modifier.includes('left') ? 'Giữ nhánh bên trái' : 'Giữ nhánh bên phải';
  if (type === 'turn' || type === 'end of road' || type === 'on ramp' || type === 'off ramp') {
    const direction = modifier.includes('left') ? 'rẽ trái' : modifier.includes('right') ? 'rẽ phải' : modifier === 'uturn' ? 'quay đầu' : 'đi thẳng';
    return direction.charAt(0).toUpperCase() + direction.slice(1) + (step.name ? ' vào ' + step.name : '');
  }
  if (type === 'continue' || type === 'new name') return 'Tiếp tục đi' + (step.name ? ' trên ' + step.name : '');
  return 'Tiếp tục đi' + (step.name ? ' trên ' + step.name : '');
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
    '<style>html,body,#map{height:100%;width:100%;margin:0;background:#f4f4f4;overflow:hidden}.leaflet-control-attribution{font-size:9px!important;background:rgba(255,255,255,.78)!important}.leaflet-control-attribution a{color:#555}.event-pin{width:42px;height:42px;border:4px solid #fff;border-radius:14px 14px 14px 4px;transform:rotate(-45deg);box-shadow:0 5px 16px rgba(32,34,60,.2);display:flex;align-items:center;justify-content:center}.event-pin span{transform:rotate(45deg);font:700 20px Arial;color:#fff}.leaflet-marker-icon{background:transparent;border:0}.user-dot{width:19px;height:19px;border-radius:50%;background:#3478F6;border:4px solid white;box-shadow:0 1px 9px #5d76a9}.route-start,.route-end{width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 1px 7px #666}.route-start{background:#20B98A}.route-end{background:#554BFF}</style>',
    '</head><body><div id="map"></div>',
    '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>',
    'const points = ' + JSON.stringify(points).replace(/</g, '\\u003c') + ';',
    'const map = L.map("map",{zoomControl:false,attributionControl:true}).setView(' + center + ',13);',
    'L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(map);',
    'const markerLayer = L.layerGroup().addTo(map);',
    'points.forEach(function(point){const icon=L.divIcon({className:"leaflet-marker-icon",html:"<div class=\\"event-pin\\" style=\\"background:"+point.color+"\\"><span>"+point.symbol+"</span></div>",iconSize:[42,42],iconAnchor:[21,21]});L.marker([point.latitude,point.longitude],{icon:icon}).addTo(markerLayer).on("click",function(){window.ReactNativeWebView.postMessage("event:"+point.id);});});',
    'let userMarker=null,routeLine=null,startMarker=null,endMarker=null;',
    'window.focusEvent=function(id){const point=points.find(function(item){return item.id===id;});if(point){map.flyTo([point.latitude,point.longitude],15,{duration:.55});}};',
    'window.setUserLocation=function(lat,lon){const ll=[lat,lon];if(!userMarker){userMarker=L.marker(ll,{icon:L.divIcon({className:"",html:"<div class=\\"user-dot\\"></div>",iconSize:[19,19],iconAnchor:[9,9]})}).addTo(map);}else{userMarker.setLatLng(ll);}};',
    'window.drawRoute=function(coords){if(routeLine){map.removeLayer(routeLine);}if(startMarker){map.removeLayer(startMarker);}if(endMarker){map.removeLayer(endMarker);}const latlngs=coords.map(function(c){return [c[1],c[0]];});routeLine=L.polyline(latlngs,{color:"#554BFF",weight:6,opacity:.92,lineCap:"round",lineJoin:"round"}).addTo(map);if(latlngs.length){startMarker=L.circleMarker(latlngs[0],{radius:8,color:"#fff",weight:3,fillColor:"#20B98A",fillOpacity:1}).addTo(map);endMarker=L.circleMarker(latlngs[latlngs.length-1],{radius:8,color:"#fff",weight:3,fillColor:"#554BFF",fillOpacity:1}).addTo(map);map.fitBounds(routeLine.getBounds(),{padding:[48,48]});}};',
    'window.clearRoute=function(){if(routeLine){map.removeLayer(routeLine);routeLine=null;}if(startMarker){map.removeLayer(startMarker);startMarker=null;}if(endMarker){map.removeLayer(endMarker);endMarker=null;}};',
    'window.flyToUser=function(){if(userMarker){map.flyTo(userMarker.getLatLng(),16,{duration:.5});}};',
    'setTimeout(function(){map.invalidateSize();},300);',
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
  const [currentLocation, setCurrentLocation] = useState<Coordinates | null>(null);
  const [route, setRoute] = useState<RouteState | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [guidanceActive, setGuidanceActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [locationError, setLocationError] = useState('');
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
  const selectedEvent = filteredEvents.find((event) => event.id === selectedId) ?? filteredEvents[0];

  useEffect(() => {
    if (filteredEvents.length && !filteredEvents.some((event) => event.id === selectedId)) {
      setSelectedId(filteredEvents[0].id);
      setRoute(null);
      setGuidanceActive(false);
    }
  }, [mapKey, selectedId]);

  useEffect(() => {
    setMapLoaded(false);
  }, [mapKey]);

  useEffect(() => {
    if (!mapLoaded) return;
    if (route) {
      mapRef.current?.injectJavaScript('window.drawRoute && window.drawRoute(' + JSON.stringify(route.coordinates) + '); true;');
    } else {
      mapRef.current?.injectJavaScript('window.clearRoute && window.clearRoute(); true;');
    }
  }, [route, mapLoaded]);

  useEffect(() => {
    if (mapLoaded) {
      mapRef.current?.injectJavaScript('window.focusEvent && window.focusEvent(' + JSON.stringify(selectedId) + '); true;');
    }
  }, [selectedId, mapLoaded]);

  useEffect(() => {
    if (mapLoaded && currentLocation) {
      mapRef.current?.injectJavaScript('window.setUserLocation && window.setUserLocation(' + currentLocation.latitude + ',' + currentLocation.longitude + '); true;');
    }
  }, [currentLocation, mapLoaded]);

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let cancelled = false;
    if (guidanceActive && route) {
      Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 3000, distanceInterval: 5 },
        (position) => {
          const next = { latitude: position.coords.latitude, longitude: position.coords.longitude };
          setCurrentLocation(next);
          mapRef.current?.injectJavaScript('window.setUserLocation && window.setUserLocation(' + next.latitude + ',' + next.longitude + '); true;');
          setCurrentStepIndex((previous) => {
            const step = route.steps[previous];
            if (step && step.maneuver.location) {
              const target = { latitude: step.maneuver.location[1], longitude: step.maneuver.location[0] };
              if (distanceBetween(next, target) < 28 && previous < route.steps.length - 1) return previous + 1;
            }
            return previous;
          });
        },
        (reason) => setLocationError(reason),
      ).then((value) => {
        if (cancelled) value.remove();
        else subscription = value;
      }).catch(() => setLocationError('Không thể tiếp tục nhận vị trí GPS.'));
    }
    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [guidanceActive, route]);

  const locateMe = async () => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Cần quyền vị trí', 'Hãy cho phép EventHub truy cập vị trí khi sử dụng ứng dụng để hiển thị vị trí hiện tại.');
        return;
      }
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const next = { latitude: position.coords.latitude, longitude: position.coords.longitude };
      setCurrentLocation(next);
      mapRef.current?.injectJavaScript('window.setUserLocation && window.setUserLocation(' + next.latitude + ',' + next.longitude + '); window.flyToUser && window.flyToUser(); true;');
      setLocationError('');
    } catch {
      Alert.alert('Không lấy được vị trí', 'Vui lòng bật GPS và thử lại.');
    }
  };

  const requestDirections = async () => {
    if (!selectedEvent) return;
    const destination = MAP_LOCATIONS[selectedEvent.id];
    if (!destination) {
      Alert.alert('Thiếu vị trí sự kiện', 'Sự kiện này chưa có tọa độ chính xác.');
      return;
    }
    setRouteLoading(true);
    setLocationError('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Cần quyền vị trí', 'Cho phép EventHub truy cập vị trí khi dùng ứng dụng để tính tuyến đường.');
        return;
      }
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const origin = { latitude: position.coords.latitude, longitude: position.coords.longitude };
      setCurrentLocation(origin);
      const url = 'https://router.project-osrm.org/route/v1/driving/' +
        origin.longitude + ',' + origin.latitude + ';' + destination.longitude + ',' + destination.latitude +
        '?overview=full&geometries=geojson&steps=true&alternatives=false';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Dịch vụ tìm đường hiện không phản hồi (' + response.status + ').');
      const payload = await response.json() as { code: string; message?: string; routes?: RouteResult[] };
      if (payload.code !== 'Ok' || !payload.routes?.length) {
        throw new Error(payload.message || 'Không tìm thấy đường đi đến địa điểm này.');
      }
      const best = payload.routes[0];
      const steps = best.legs.reduce<RouteStep[]>((all, leg) => all.concat(leg.steps), []).filter((step) => step.maneuver.type !== 'depart');
      const nextRoute: RouteState = {
        distance: best.distance,
        duration: best.duration,
        coordinates: best.geometry.coordinates,
        steps,
      };
      setRoute(nextRoute);
      setCurrentStepIndex(0);
      setGuidanceActive(false);
      setLocationError('');
    } catch (error) {
      Alert.alert('Không thể tìm đường', error instanceof Error ? error.message : 'Vui lòng thử lại khi có kết nối Internet.');
    } finally {
      setRouteLoading(false);
    }
  };

  const handleMapMessage = (message: WebViewMessageEvent) => {
    const data = message.nativeEvent.data;
    if (!data.startsWith('event:')) return;
    const id = data.slice(6);
    if (filteredEvents.some((event) => event.id === id)) {
      setSelectedId(id);
      setRoute(null);
      setGuidanceActive(false);
    }
  };
  const selectCategory = (value: string) => {
    setCategory(value);
    setRoute(null);
    setGuidanceActive(false);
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
        userAgent="EventHub/1.0 (+https://github.com/01PhamTien/KTTX_RNT)"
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
          <TextInput value={query} onChangeText={setQuery} placeholder="Find for event or venue..." placeholderTextColor="#A4A5B3" style={styles.searchInput} returnKeyType="search" />
          <Pressable onPress={locateMe} style={styles.locateButton} accessibilityLabel="Show my current location">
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

      {!route && selectedEvent ? (
        <Pressable onPress={requestDirections} disabled={routeLoading} style={[styles.directionsButton, { bottom: 204 + insets.bottom }]}>
          {routeLoading ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Ionicons name="navigate" size={19} color="#FFFFFF" />}
          <Text style={styles.directionsButtonText}>{routeLoading ? 'Đang tìm đường…' : 'Chỉ đường đến sự kiện'}</Text>
        </Pressable>
      ) : null}

      {!route ? (
        <View style={[styles.eventCarousel, { bottom: 72 + insets.bottom }]}>
          {selectedEvent ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventCarouselContent}>
              {filteredEvents.map((event) => (
                <View key={event.id} style={[styles.eventCard, selectedId === event.id && styles.eventCardSelected]}>
                  <Pressable onPress={() => { setSelectedId(event.id); setRoute(null); }} style={styles.eventCardMain}>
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
      ) : (
        <View style={[styles.routePanel, { bottom: 72 + insets.bottom }]}>
          <View style={styles.routeHeader}>
            <View style={styles.routeIcon}><Ionicons name={guidanceActive ? 'navigate' : 'car'} size={21} color={COLORS.primary} /></View>
            <View style={styles.routeSummary}>
              <Text style={styles.routeTitle}>{guidanceActive ? 'Đang dẫn đường' : 'Tuyến đường lái xe'}</Text>
              <Text style={styles.routeStats}>{formatDistance(route.distance)} · khoảng {formatDuration(route.duration)}</Text>
            </View>
            <Pressable onPress={() => { setRoute(null); setGuidanceActive(false); }} style={styles.closeRoute}><Ionicons name="close" size={21} color={COLORS.muted} /></Pressable>
          </View>
          {guidanceActive ? (
            <View style={styles.currentInstruction}>
              <Ionicons name="arrow-forward-circle" size={27} color={COLORS.primary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.instructionLabel}>HƯỚNG DẪN TIẾP THEO</Text>
                <Text style={styles.instructionText}>{maneuverText(route.steps[currentStepIndex])}</Text>
                {route.steps[currentStepIndex] ? <Text style={styles.instructionDistance}>{formatDistance(route.steps[currentStepIndex].distance)} · {route.steps[currentStepIndex].name || 'Đường không tên'}</Text> : null}
              </View>
            </View>
          ) : (
            <ScrollView style={styles.stepsList} nestedScrollEnabled>
              {route.steps.slice(0, 4).map((step, index) => (
                <View key={index} style={styles.stepRow}>
                  <Ionicons name={step.maneuver.modifier?.includes('left') ? 'arrow-undo' : step.maneuver.modifier?.includes('right') ? 'arrow-redo' : 'arrow-up'} size={18} color={COLORS.primary} />
                  <Text style={styles.stepText}>{maneuverText(step)} · {formatDistance(step.distance)}</Text>
                </View>
              ))}
            </ScrollView>
          )}
          <View style={styles.routeActions}>
            <Pressable onPress={() => setGuidanceActive((value) => !value)} style={styles.startNavigationButton}>
              <Ionicons name={guidanceActive ? 'pause' : 'navigate'} size={18} color="#FFFFFF" />
              <Text style={styles.startNavigationText}>{guidanceActive ? 'Tạm dừng' : 'Bắt đầu dẫn đường'}</Text>
            </Pressable>
            <Pressable onPress={() => { setRoute(null); setGuidanceActive(false); }} style={styles.cancelNavigationButton}>
              <Text style={styles.cancelNavigationText}>{guidanceActive ? 'Kết thúc' : 'Hủy'}</Text>
            </Pressable>
          </View>
          {guidanceActive ? <Text style={styles.foregroundNote}>GPS cập nhật khi EventHub đang mở. Không hỗ trợ dẫn đường nền trong Expo Go.</Text> : null}
        </View>
      )}

      <Pressable onPress={() => setFilterOpen(true)} style={[styles.filterButton, { bottom: route ? 330 + insets.bottom : 204 + insets.bottom }]} accessibilityLabel="Open map filters">
        <Ionicons name="options" size={23} color={COLORS.primary} />
      </Pressable>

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
      {!mapLoaded || routeLoading ? <View pointerEvents="none" style={styles.loading}><ActivityIndicator color={COLORS.primary} /><Text style={styles.loadingText}>{routeLoading ? 'Đang tính tuyến đường…' : 'Loading map…'}</Text></View> : null}
      {locationError ? <View style={[styles.locationError, { top: insets.top + 132 }]}><Text style={styles.locationErrorText}>{locationError}</Text></View> : null}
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
  directionsButton: { position: 'absolute', left: 22, minHeight: 49, borderRadius: 16, backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18, ...SHADOW },
  directionsButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  filterButton: { position: 'absolute', right: 24, width: 54, height: 54, borderRadius: 27, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', ...SHADOW },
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
  routePanel: { position: 'absolute', left: 14, right: 14, maxHeight: 280, borderRadius: 22, backgroundColor: '#FFFFFF', padding: 15, ...SHADOW },
  routeHeader: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 9 },
  routeIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#F0EFFF', alignItems: 'center', justifyContent: 'center' },
  routeSummary: { flex: 1, gap: 3 },
  routeTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  routeStats: { color: COLORS.muted, fontSize: 13 },
  closeRoute: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  stepsList: { maxHeight: 102, marginBottom: 10 },
  stepRow: { minHeight: 29, flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepText: { color: COLORS.text, fontSize: 12, flex: 1 },
  currentInstruction: { minHeight: 84, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  instructionLabel: { color: COLORS.muted, fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  instructionText: { color: COLORS.ink, fontSize: 17, lineHeight: 23, fontWeight: '700', marginTop: 3 },
  instructionDistance: { color: COLORS.muted, fontSize: 12, marginTop: 3 },
  routeActions: { flexDirection: 'row', gap: 9, marginTop: 4 },
  startNavigationButton: { flex: 1, minHeight: 45, borderRadius: 14, backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  startNavigationText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  cancelNavigationButton: { minWidth: 76, minHeight: 45, borderRadius: 14, backgroundColor: '#F1F1F5', alignItems: 'center', justifyContent: 'center' },
  cancelNavigationText: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
  foregroundNote: { color: COLORS.muted, fontSize: 10, marginTop: 7, textAlign: 'center' },
  locationError: { position: 'absolute', left: 22, right: 22, borderRadius: 12, backgroundColor: '#FFF3E8', padding: 10 },
  locationErrorText: { color: '#9B4A18', fontSize: 12 },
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
