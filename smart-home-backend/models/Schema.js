const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true }
});

const DeviceSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "Light 1"
  type: { type: String, required: true }, // e.g., "light"
  status: { type: String, default: "off" },
  room: { type: String, required: true }  // e.g., "Living Room"
});

const SensorDataSchema = new mongoose.Schema({
  device_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Device' },
  temperature: { type: Number },
  humidity: { type: Number },
  timestamp: { type: Date, default: Date.now }
});

module.exports = {
  User: mongoose.model('User', UserSchema),
  Device: mongoose.model('Device', DeviceSchema),
  SensorData: mongoose.model('SensorData', SensorDataSchema)
};