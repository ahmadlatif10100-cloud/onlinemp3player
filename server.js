// Server untuk meng-handle YouTube MP3 download (opsional)
// Gunakan ini jika ingin integrasi dengan YouTube API

const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');
const ytSearch = require('yt-search');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint untuk mencari video YouTube
app.post('/api/search', async (req, res) => {
    try {
        const { query } = req.body;
        const results = await ytSearch(query);
        const videos = results.videos.slice(0, 10).map(video => ({
            id: video.videoId,
            title: video.title,
            artist: video.author.name,
            thumbnail: video.thumbnail,
            duration: video.duration.timestamp
        }));
        res.json({ success: true, results: videos });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Endpoint untuk mendapatkan URL MP3
app.post('/api/get-mp3', async (req, res) => {
    try {
        const { url } = req.body;
        const info = await ytdl.getInfo(url);
        const format = ytdl.chooseFormat(info.formats, { 
            quality: '140' // Audio only
        });
        
        res.json({
            success: true,
            title: info.videoDetails.title,
            artist: info.videoDetails.author.name,
            thumbnail: info.videoDetails.thumbnails[info.videoDetails.thumbnails.length - 1].url,
            url: format.url,
            duration: info.videoDetails.lengthSeconds
        });
    } catch (error) {
        console.error('MP3 extraction error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});