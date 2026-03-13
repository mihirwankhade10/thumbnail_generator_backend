const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

const PORT = 5000;

app.use(cors()) // middleware for allowing other origins also
app.use(express.json()); // middleware to get properly parse the JSON in req.body
app.use('/uploads', express.static('uploads')); // middleware to serve the static fils eg.video file
app.use('/thumbnails', express.static('thumbnails')); //same as above eg. thumbnail image

app.get('/', (req, res) => {
    res.send('server is running');
})