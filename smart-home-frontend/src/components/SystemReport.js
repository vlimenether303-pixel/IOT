import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SystemReport = () => {
  const powerUsage = 73;

  return (
    <View style={styles.card}>
      <Text style={styles.header}>Power Consumed</Text>
      <View style={styles.statsRow}>
        <Text style={styles.label}>Electricity Consumed</Text>
        <Text style={styles.value}>{powerUsage}% Spending</Text>
      </View>
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${powerUsage}%` }]} />
      </View>
      <Text style={styles.footerText}>+10% from yesterday</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#2A2D3E', padding: 20, borderRadius: 15, marginTop: 10 },
  header: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { color: '#A0A3BD', fontSize: 14 },
  value: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  progressBarBackground: { height: 8, backgroundColor: '#1A1C29', borderRadius: 4, overflow: 'hidden', marginBottom: 10 },
  progressBarFill: { height: '100%', backgroundColor: '#FF8A65', borderRadius: 4 },
  footerText: { color: '#4CAF50', fontSize: 12, alignSelf: 'flex-end' }
});

export default SystemReport;