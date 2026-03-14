const Video = require('../models/Video');
const Thumbnail = require('../models/Thumbnail');
const fs = require('fs-extra');
const axios = require('axios');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // create unique ids

// 1. Upload Video
exports.uploadVideo = async (req, res) => {
    try {
        const { title, description, tags } = req.body;
        const videoFile = req.file;

        // basic validation
        if (!videoFile) {
            return res.status(400).json({ message: 'No video file uploaded' });
        }

        const newVideo = new Video({
            title,
            description,
            tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
            videoUrl: `/uploads/videos/${videoFile.filename}`
        });

        const savedVideo = await newVideo.save();
        res.status(201).json({ videoId: savedVideo._id });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 2. Generate Thumbnails (Mock)
exports.generateThumbnails = async (req, res) => {
    try {
        const videoId = req.params.id;
        const video = await Video.findById(videoId);

        if (!video) {
            return res.status(404).json({ message: 'Video not found' });
        }

        const thumbnailsDir = path.join(__dirname, '../thumbnails');
        await fs.ensureDir(thumbnailsDir);

        const thumbnails = [];
        for (let i = 1; i <= 5; i++) {
            const filename = `thumb-${videoId}-${i}-${Date.now()}.jpg`;
            const filePath = path.join(thumbnailsDir, filename);
            const externalUrl = `https://picsum.photos/300/200?random=${Math.floor(Math.random() * 1000)}`;

            // Download image
            const response = await axios({
                url: externalUrl,
                method: 'GET',
                responseType: 'stream'
            });

            const writer = fs.createWriteStream(filePath);
            response.data.pipe(writer);

            await new Promise((resolve, reject) => {
                writer.on('finish', resolve);
                writer.on('error', reject);
            });

            const localUrl = `/thumbnails/${filename}`;
            const newThumbnail = new Thumbnail({
                videoId,
                thumbnailUrl: localUrl
            });
            const savedThumbnail = await newThumbnail.save();
            
            thumbnails.push({
                id: savedThumbnail._id,
                url: savedThumbnail.thumbnailUrl
            });
        }

        res.status(200).json(thumbnails);
    } catch (err) {
        console.error('Error generating thumbnails:', err);
        res.status(500).json({ message: err.message });
    }
};

// 3. Select Primary Thumbnail
exports.selectThumbnail = async (req, res) => {
    try {
        const videoId = req.params.id;
        const { thumbnailId } = req.body;

        const thumbnail = await Thumbnail.findById(thumbnailId);
        if (!thumbnail) {
            return res.status(404).json({ message: 'Thumbnail not found' });
        }

        await Video.findByIdAndUpdate(videoId, {
            primaryThumbnail: thumbnail.thumbnailUrl
        });

        res.status(200).json({ message: 'Primary thumbnail updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 4. Get All Videos (with Search & Filter)
exports.getVideos = async (req, res) => {
    try {
        const { search, tag } = req.query;
        let query = {};

        console.log('GET /videos called with:', { search, tag });

        if (search && search.trim() !== '') {
            query.title = { $regex: search.trim(), $options: 'i' };
        }

        if (tag && tag.trim() !== '') {
            query.tags = { $regex: `^${tag.trim()}$`, $options: 'i' };
        }

        const videos = await Video.find(query).sort({ createdAt: -1 });
        console.log(`Returning ${videos.length} videos`);
        res.status(200).json(videos);
    } catch (err) {
        console.error('Error in getVideos:', err);
        res.status(500).json({ message: err.message });
    }
};

// 5. Get Video Detail
exports.getVideoDetail = async (req, res) => {
    try {
        const videoId = req.params.id;
        const video = await Video.findById(videoId);
        
        if (!video) {
            return res.status(404).json({ message: 'Video not found' });
        }

        const thumbnails = await Thumbnail.find({ videoId });

        res.status(200).json({
            video,
            thumbnails
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
