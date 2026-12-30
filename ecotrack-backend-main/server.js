require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
app.use(express.json());

app.use('/api/projects', require('./routes/projectRoutes'));

const Message = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, maxlength: 80 },
  email: { type: String, required: true, match: /^\S+@\S+\.\S+$/ },
  message: { type: String, required: true, maxlength: 2000 }
}, { timestamps: true }));

app.post('/api/messages', async (req, res) => {
  try {
    await Message.create(req.body);
    res.status(201).json({ success: true });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
});

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecotrack';
const port = process.env.PORT || 5000;
mongoose.connect(uri)
  .then(() => app.listen(port, () => console.log(`API ready at http://localhost:${port}`)))
  .catch(e => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
