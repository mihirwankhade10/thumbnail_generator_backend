const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

// Connect to Mongo Database
connectDB();

// Middlewares
app.use(cors()); // to allow cros origin
app.use(express.json()); // to parse proper json in req.body
app.use('/uploads', express.static('uploads')); // serving the video file
app.use('/thumbnails', express.static('thumbnails')); // serving the thumbnails images

// Routes
app.use('/api/videos', require('./routes/videos'));

// testing route
app.get('/', (req, res) => {
    res.send('Server is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});