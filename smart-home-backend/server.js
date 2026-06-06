const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const mqtt = require('mqtt');
const { User, Device, SensorData } = require('./models/Schema');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1. MongoDB Connection (Updated for Mongoose v8+)
mongoose.connect('mongodb://localhost:27017/smart_home')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// 2. REST API Endpoints
// POST /login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  user ? res.json({ success: true, user }) : res.status(401).json({ error: 'Invalid credentials' });
});

// GET /devices
app.get('/devices', async (req, res) => {
  const devices = await Device.find();
  res.json(devices);
});

// POST /devices
app.post('/devices', async (req, res) => {
  const newDevice = new Device(req.body);
  await newDevice.save();
  res.json(newDevice);
});

// PUT /devices/:id
app.put('/devices/:id', async (req, res) => {
  const updatedDevice = await Device.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedDevice);
});

// GET /sensor-data
app.get('/sensor-data', async (req, res) => {
  const data = await SensorData.find().sort({ timestamp: -1 }).limit(50);
  res.json(data);
});

// 3. MQTT Integration (Backend)
const mqttClient = mqtt.connect('mqtt://lunisolar:NCXHYPKhP6cZqH8O@lunisolar.cloud.shiftr.io');

mqttClient.on('connect', () => {
  console.log('Backend connected to MQTT broker');
  mqttClient.subscribe('home/#'); // Subscribe to all home topics
});

mqttClient.on('message', async (topic, message) => {
  console.log(`Topic: ${topic}, Message: ${message.toString()}`);
  
  // Save simulated temperature data to DB
  if (topic.includes('temp')) {
    try {
      const payload = JSON.parse(message.toString());
      const newData = new SensorData({
        temperature: payload.value,
        timestamp: new Date()
      });
      await newData.save();
    } catch (error) {
      console.error('Error parsing MQTT message', error);
    }
  }
});

// 4. Start the Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));