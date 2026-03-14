const mongoose = require('mongoose');

// Thumbnail Schema
const ThumbnailSchema = new mongoose.Schema({
    videoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Video',
        required: true
    },
    thumbnailUrl: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Thumbnail', ThumbnailSchema);
