const mongoose = require('mongoose');

// Video Details Schema
const VideoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    tags: [String],
    videoUrl: {
        type: String,
        required: true
    },
    primaryThumbnail: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Video', VideoSchema);
