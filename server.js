require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB(MONGO_URI);

// Routes
app.use('/api/games', require('./routes/games'));
app.use('/api/reviews', require('./routes/reviews'));

app.get('/', (req, res) => res.send('GameTracker API running'));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
