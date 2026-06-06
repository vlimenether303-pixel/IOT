import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TemperatureGauge = ({ currentTemp }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temperature Control</Text>
      <View style={styles.gaugeOuter}>
        <View style={styles.gaugeInner}>
          <Text style={styles.tempValue}>{currentTemp}°</Text>
          <Text style={styles.tempLabel}>Celsius</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#2A2D3E', padding: 20, borderRadius: 15, alignItems: 'center', marginBottom: 20 },
  title: { color: '#FFFFFF', fontSize: 16, fontWeight: '600', marginBottom: 15, alignSelf: 'flex-start' },
  gaugeOuter: { width: 140, height: 140, borderRadius: 70, borderWidth: 8, borderColor: '#4A55A2', alignItems: 'center', justifyContent: 'center' },
  gaugeInner: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#1A1C29', alignItems: 'center', justifyContent: 'center' },
  tempValue: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  tempLabel: { color: '#A0A3BD', fontSize: 12, marginTop: 5 }
});

export default TemperatureGauge;