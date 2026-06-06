import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const RoomCard = ({ roomName, temp }) => {
  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.iconPlaceholder}>
        <Text style={styles.iconText}>🏠</Text>
      </View>
      <Text style={styles.roomText}>{roomName}</Text>
      <Text style={styles.tempText}>{temp}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2A2D3E',
    padding: 15,
    borderRadius: 15,
    width: 120,
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  iconPlaceholder: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#3D4159',
    alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  iconText: { fontSize: 20 },
  roomText: { color: '#A0A3BD', fontSize: 14, marginBottom: 5, textAlign: 'center' },
  tempText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }
});

export default RoomCard;