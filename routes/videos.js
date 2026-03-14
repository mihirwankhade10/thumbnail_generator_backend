const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const videoController = require('../controllers/videoController');

// upload video file
router.post('/', upload.single('videoFile'), videoController.uploadVideo);
// generate thumbnails
router.post('/:id/thumbnails/generate', videoController.generateThumbnails);
// select thumbnail image
router.post('/:id/thumbnails/select', videoController.selectThumbnail);
// fetch all videos
router.get('/', videoController.getVideos);
// fetch single video using id and its details
router.get('/:id', videoController.getVideoDetail);

module.exports = router;
