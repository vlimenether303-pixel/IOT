import React, { useEffect, useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import mqtt from 'mqtt';

const DeviceToggle = ({ deviceName, initialStatus }) => {
  const [isOn, setIsOn] = useState(initialStatus === 'on');
  const [client, setClient] = useState(null);

  useEffect(() => {
    const mqttClient = mqtt.connect('wss://lunisolar:NCXHYPKhP6cZqH8O@lunisolar.cloud.shiftr.io');

    mqttClient.on('connect', () => {
      mqttClient.subscribe(`home/${deviceName.toLowerCase().replace(/\s/g, '')}/status`);
    });

    mqttClient.on('message', (topic, message) => {
      setIsOn(message.toString() === 'on');
    });

    setClient(mqttClient);

    return () => {
      mqttClient.end();
    };
  }, [deviceName]);

  const toggleSwitch = () => {
    const newState = !isOn;
    setIsOn(newState);
    if (client) {
      client.publish(`home/${deviceName.toLowerCase().replace(/\s/g, '')}/command`, newState ? 'on' : 'off');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.text}>{deviceName}</Text>
      <Switch 
        trackColor={{ false: "#767577", true: "#81b0ff" }}
        thumbColor={isOn ? "#f5dd4b" : "#f4f3f4"}
        onValueChange={toggleSwitch}
        value={isOn}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#2A2D3E', padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 },
  text: { color: 'white', fontSize: 16 }
});

export default DeviceToggle;