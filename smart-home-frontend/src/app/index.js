import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import axios from 'axios';

import DeviceToggle from '../components/DeviceToggle';
import TemperatureGauge from '../components/TemperatureGauge';
import SystemReport from '../components/SystemReport';

export default function DashboardScreen() {
  // --- STATE MANAGEMENT FOR INTERACTIVITY ---
  const [activeRoom, setActiveRoom] = useState('Living Room');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [dbDevices, setDbDevices] = useState([]);

  const rooms = ['Living Room', 'Conference Room', 'Dining Room', 'Board Room', 'Meeting Room', 'Bed Room'];
  const tabs = [
    { name: 'Dashboard', icon: '⏱' }, { name: 'Devices', icon: '📱' },
    { name: 'Analytics', icon: '📊' }, { name: 'Services', icon: '🤝' },
    { name: 'Settings', icon: '⚙️' }
  ];

  useEffect(() => {
    axios.get('http://localhost:3000/devices')
      .then(response => setDbDevices(response.data))
      .catch(error => console.log("API not running yet"));
  }, []);

  // Simulate different devices depending on which room you click!
  const getDevicesForRoom = () => {
    if (activeRoom === 'Living Room') return [{ name: 'Main Lights', status: 'off' }, { name: 'Air Conditioner', status: 'on' }];
    if (activeRoom === 'Conference Room') return [{ name: 'Projector', status: 'off' }, { name: 'LED Strips', status: 'on' }];
    if (activeRoom === 'Dining Room') return [{ name: 'Chandelier', status: 'on' }];
    return [{ name: `${activeRoom} Light`, status: 'off' }];
  };

  return (
    <View style={styles.container}>
      
      {/* LEFT SIDEBAR */}
      <View style={styles.sidebar}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoIcon}>🔗</Text>
          <Text style={styles.logoText}>Smart app</Text>
        </View>

        {tabs.map(tab => (
          <TouchableOpacity 
            key={tab.name}
            style={[styles.navItem, activeTab === tab.name && styles.navItemActive]}
            onPress={() => setActiveTab(tab.name)}
          >
            <Text style={styles.navIcon}>{tab.icon}</Text>
            <Text style={[styles.navText, activeTab === tab.name && styles.navTextActive]}>{tab.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* MAIN CONTENT AREA */}
      <View style={styles.mainWrapper}>
        
        {/* Top Navigation Bar */}
        <View style={styles.topBar}>
          <Text style={styles.pageTitle}>Dashboard</Text>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput style={styles.searchInput} placeholder="Search here..." placeholderTextColor="#A0A3BD" />
          </View>
          <View style={styles.profileContainer}>
            <Text style={styles.profileName}>👤 Alex John</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* INTERACTIVE ROOM PILLS */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.roomPillsContainer}>
            {rooms.map((room) => (
              <TouchableOpacity 
                key={room} 
                style={[styles.roomPill, activeRoom === room && styles.roomPillActive]}
                onPress={() => setActiveRoom(room)} // Changes the active room!
              >
                <Text style={[styles.roomPillText, activeRoom === room && styles.roomPillTextActive]}>{room}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 3-Column Top Grid */}
          <View style={styles.gridContainer}>
            
            {/* Column 1: Overall Stats */}
            <View style={styles.column1}>
              <Text style={styles.sectionTitle}>Overall stats</Text>
              <View style={[styles.statCard, {backgroundColor: '#2D3A5D'}]}><Text style={styles.statNumber}>180</Text><Text style={styles.statLabel}>Automation Control</Text></View>
              <View style={[styles.statCard, {backgroundColor: '#2D4B3D'}]}><Text style={styles.statNumber}>180</Text><Text style={styles.statLabel}>Recent Connected</Text></View>
              <View style={[styles.statCard, {backgroundColor: '#5D3A2D'}]}><Text style={styles.statNumber}>180</Text><Text style={styles.statLabel}>No of Devices</Text></View>
            </View>

            {/* Column 2: Dynamic Toggles & Power */}
            <View style={styles.column2}>
               <View style={styles.togglesRow}>
                  {/* These update dynamically when you click a different room */}
                  {getDevicesForRoom().map((dev, idx) => (
                     <DeviceToggle key={idx} deviceName={dev.name} initialStatus={dev.status} />
                  ))}
               </View>
               <TemperatureGauge currentTemp={24} />
               <SystemReport />
            </View>

            {/* Column 3: Connected Gateway */}
            <View style={styles.column3}>
               <Text style={styles.sectionTitle}>Connected Gateway</Text>
               <View style={styles.hubCard}><Text style={styles.hubTitle}>Smart Hub 1</Text></View>
               <View style={styles.hubCard}><Text style={styles.hubTitle}>Smart Hub 2</Text></View>
            </View>

          </View>

          {/* NEW: BOTTOM ANALYTICS ROW */}
          <View style={styles.bottomRow}>
            {/* Analytics Chart Mockup */}
            <View style={styles.bottomCardLeft}>
               <Text style={styles.chartHeader}>Analytics</Text>
               <Text style={styles.chartSub}>Empowering Your Strategy with Weather Analytics</Text>
               <View style={styles.mockChartContainer}>
                 {/* CSS Mockup of data waves */}
                 <View style={[styles.mockBar, {height: 40, backgroundColor: '#FF6B6B'}]} />
                 <View style={[styles.mockBar, {height: 70, backgroundColor: '#4ECDC4'}]} />
                 <View style={[styles.mockBar, {height: 50, backgroundColor: '#45B7D1'}]} />
                 <View style={[styles.mockBar, {height: 90, backgroundColor: '#96CEB4'}]} />
                 <View style={[styles.mockBar, {height: 60, backgroundColor: '#FFEEAD'}]} />
                 <View style={[styles.mockBar, {height: 30, backgroundColor: '#FF6B6B'}]} />
                 <View style={[styles.mockBar, {height: 80, backgroundColor: '#4ECDC4'}]} />
               </View>
            </View>

            {/* Energy Efficient Chart Mockup */}
            <View style={styles.bottomCardRight}>
               <Text style={styles.chartHeader}>Energy Efficient</Text>
               <Text style={styles.chartSub}>Smart Choices, Bright Future</Text>
               <View style={styles.mockChartContainer}>
                 <View style={[styles.mockBar, {height: 80, backgroundColor: '#A8E6CF', opacity: 0.7}]} />
                 <View style={[styles.mockBar, {height: 40, backgroundColor: '#A8E6CF', opacity: 0.7}]} />
                 <View style={[styles.mockBar, {height: 100, backgroundColor: '#A8E6CF', opacity: 0.7}]} />
                 <View style={[styles.mockBar, {height: 60, backgroundColor: '#A8E6CF', opacity: 0.7}]} />
                 <View style={[styles.mockBar, {height: 90, backgroundColor: '#A8E6CF', opacity: 0.7}]} />
               </View>
            </View>
          </View>

        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: '#161722' },
  
  // Sidebar
  sidebar: { width: 220, backgroundColor: '#1E1F2E', padding: 20, paddingTop: 40 },
  logoContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 40 },
  logoIcon: { fontSize: 24, marginRight: 10 },
  logoText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  navItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 15, borderRadius: 10, marginBottom: 5 },
  navItemActive: { backgroundColor: '#4A55A2' },
  navIcon: { fontSize: 18, marginRight: 15, color: '#A0A3BD' },
  navText: { color: '#A0A3BD', fontSize: 16 },
  navTextActive: { color: 'white', fontSize: 16, fontWeight: 'bold' },

  // Main Content
  mainWrapper: { flex: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 30 },
  pageTitle: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', backgroundColor: '#1E1F2E', borderRadius: 20, paddingHorizontal: 15, alignItems: 'center', width: 400, height: 40 },
  searchIcon: { marginRight: 10 },
  searchInput: { color: 'white', flex: 1, outlineStyle: 'none' },
  profileContainer: { flexDirection: 'row', alignItems: 'center' },
  profileName: { color: 'white', fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 30, paddingBottom: 50 },

  // Room Pills
  roomPillsContainer: { flexDirection: 'row', marginBottom: 30 },
  roomPill: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, borderWidth: 1, borderColor: '#3D4159', marginRight: 15 },
  roomPillActive: { backgroundColor: '#4A55A2', borderColor: '#4A55A2' },
  roomPillText: { color: '#A0A3BD' },
  roomPillTextActive: { color: 'white', fontWeight: 'bold' },

  // Top Grid
  gridContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  column1: { flex: 1, marginRight: 15 },
  column2: { flex: 1.5, marginRight: 15 },
  column3: { flex: 1 },
  sectionTitle: { color: 'white', fontSize: 16, marginBottom: 15 },
  
  statCard: { padding: 25, borderRadius: 15, marginBottom: 15, alignItems: 'center' },
  statNumber: { color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  statLabel: { color: '#A0A3BD', fontSize: 12 },
  togglesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  hubCard: { backgroundColor: '#1E1F2E', padding: 25, borderRadius: 15, marginBottom: 15, alignItems: 'center', minHeight: 120 },
  hubTitle: { color: 'white', marginTop: 10 },

  // Bottom Row (Charts)
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between' },
  bottomCardLeft: { flex: 1.5, backgroundColor: '#1E1F2E', borderRadius: 15, padding: 20, marginRight: 15, minHeight: 200 },
  bottomCardRight: { flex: 1, backgroundColor: '#1E1F2E', borderRadius: 15, padding: 20, minHeight: 200 },
  chartHeader: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  chartSub: { color: '#A0A3BD', fontSize: 12, marginBottom: 20 },
  
  mockChartContainer: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 120, borderBottomWidth: 1, borderBottomColor: '#3D4159', paddingBottom: 10 },
  mockBar: { width: 15, borderRadius: 5 }
});