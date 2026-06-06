const mqtt = require('mqtt');

// Connect to your Shiftr.io broker
const client = mqtt.connect('mqtt://lunisolar:NCXHYPKhP6cZqH8O@lunisolar.cloud.shiftr.io');

// These match the exact device names we put in your React Native frontend
const devices = [
  'Main Lights', 
  'Air Conditioner', 
  'Projector', 
  'LED Strips', 
  'Chandelier',
  'Board Room Light',
  'Meeting Room Light',
  'Bed Room Light'
];

client.on('connect', () => {
  console.log('🤖 Advanced IoT Simulator Bot Connected!');
  console.log('Simulating full house activity...\n');

  setInterval(() => {
    // 1. Pick ONE random device and flip its status
    const randomDevice = devices[Math.floor(Math.random() * devices.length)];
    
    // Format the name to match the frontend (e.g., "Air Conditioner" -> "airconditioner")
    const formattedName = randomDevice.toLowerCase().replace(/\s/g, ''); 
    const newStatus = Math.random() > 0.5 ? 'on' : 'off';
    
    // Publish to the exact topic the frontend is listening to
    client.publish(`home/${formattedName}/status`, newStatus);
    console.log(`💡 Toggled: ${randomDevice} is now [${newStatus.toUpperCase()}]`);

    // 2. Simulate a temperature reading (Formatted as JSON for your backend DB)
    const randomTemp = (Math.random() * (26 - 20) + 20).toFixed(1);
    client.publish('home/livingroom/temp', JSON.stringify({ value: randomTemp }));
    console.log(`🌡️  Temp Reading: ${randomTemp}°C logged to Database`);

    // 3. Simulate overall power consumption
    const powerUsage = Math.floor(Math.random() * (90 - 40) + 40);
    client.publish('home/power/usage', powerUsage.toString());

    console.log('-----------------------------------');
  }, 4000); // Runs every 4 seconds so the UI doesn't flicker too aggressively
});

client.on('error', (err) => {
  console.error('MQTT Connection Error:', err);
});