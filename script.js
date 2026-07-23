// Konfigurasi API (gunakan API key Anda sendiri atau layanan proxy)
// Catatan: Untuk demo, kita akan menggunakan mock data
// Dalam production, gunakan YouTube API v3 atau layanan seperti yt-dlp

class MP3Player {
    constructor() {
        this.playlist = [];
        this.currentIndex = -1;
        this.isPlaying = false;
        this.isShuffled = false;
        this.isRepeated = false;
        this.volume = 70;
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        
        this.audio = document.getElementById('audioPlayer');
        this.initElements();
        this.initEventListeners();
        this.loadPlaylist();
        this.updateUI();
    }
    
    initElements() {
        this.elements = {
            searchInput: document.getElementById('searchInput'),
            searchBtn: document.getElementById('searchBtn'),
            resultsSection: document.getElementById('resultsSection'),
            resultsGrid: document.getElementById('resultsGrid'),
            resultCount: document.getElementById('resultCount'),
            playlistContainer: document.getElementById('playlistContainer'),
            songTitle: document.getElementById('songTitle'),
            songArtist: document.getElementById('songArtist'),
            albumArt: document.getElementById('albumArt'),
            playBtn: document.getElementById('playBtn'),
            prevBtn: document.getElementById('prevBtn'),
            nextBtn: document.getElementById('nextBtn'),
            shuffleBtn: document.getElementById('shuffleBtn'),
            repeatBtn: document.getElementById('repeatBtn'),
            favoriteBtn: document.getElementById('favoriteBtn'),
            progressFill: document.getElementById('progressFill'),
            currentTime: document.getElementById('currentTime'),
            durationTime: document.getElementById('durationTime'),
            volumeSlider: document.getElementById('volumeSlider'),
            clearPlaylist: document.getElementById('clearPlaylist'),
            savePlaylist: document.getElementById('savePlaylist')
        };
    }
    
    initEventListeners() {
        // Search
        this.elements.searchBtn.addEventListener('click', () => this.search());
        this.elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });
        
        // Player controls
        this.elements.playBtn.addEventListener('click', () => this.togglePlay());
        this.elements.prevBtn.addEventListener('click', () => this.previous());
        this.elements.nextBtn.addEventListener('click', () => this.next());
        this.elements.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        this.elements.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        this.elements.favoriteBtn.addEventListener('click', () => this.toggleFavorite());
        this.elements.volumeSlider.addEventListener('input', (e) => {
            this.volume = e.target.value;
            this.audio.volume = this.volume / 100;
        });
        
        // Audio events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.handleEnded());
        this.audio.addEventListener('error', (e) => this.handleError(e));
        
        // Progress bar click
        document.querySelector('.progress-bar').addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const width = rect.width;
            const percentage = x / width;
            this.audio.currentTime = percentage * this.audio.duration;
        });
        
        // Playlist actions
        this.elements.clearPlaylist.addEventListener('click', () => this.clearPlaylist());
        this.elements.savePlaylist.addEventListener('click', () => this.savePlaylist());
        
        // Search options
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
    
    async search() {
        const query = this.elements.searchInput.value.trim();
        if (!query) return;
        
        // Demo: Mock data untuk YouTube search
        // Dalam production, gunakan YouTube API v3
        const mockResults = this.getMockResults(query);
        
        this.displayResults(mockResults);
        this.elements.resultsSection.classList.add('active');
        this.elements.resultCount.textContent = `${mockResults.length} lagu ditemukan`;
    }
    
    getMockResults(query) {
        // Mock data untuk demo
        const songs = [
            {
                id: '1',
                title: 'Blinding Lights',
                artist: 'The Weeknd',
                thumbnail: 'https://picsum.photos/60/60?random=1',
                duration: '3:20'
            },
            {
                id: '2',
                title: 'Levitating',
                artist: 'Dua Lipa',
                thumbnail: 'https://picsum.photos/60/60?random=2',
                duration: '3:23'
            },
            {
                id: '3',
                title: 'Stay',
                artist: 'The Kid LAROI, Justin Bieber',
                thumbnail: 'https://picsum.photos/60/60?random=3',
                duration: '2:21'
            },
            {
                id: '4',
                title: 'Montero (Call Me By Your Name)',
                artist: 'Lil Nas X',
                thumbnail: 'https://picsum.photos/60/60?random=4',
                duration: '2:17'
            },
            {
                id: '5',
                title: 'Good 4 U',
                artist: 'Olivia Rodrigo',
                thumbnail: 'https://picsum.photos/60/60?random=5',
                duration: '2:58'
            }
        ];
        
        // Filter berdasarkan query
        return songs.filter(song => 
            song.title.toLowerCase().includes(query.toLowerCase()) ||
            song.artist.toLowerCase().includes(query.toLowerCase())
        );
    }
    
    displayResults(results) {
        this.elements.resultsGrid.innerHTML = '';
        
        results.forEach(song => {
            const item = document.createElement('div');
            item.className = 'result-item';
            item.innerHTML = `
                <img src="${song.thumbnail}" alt="${song.title}">
                <div class="info">
                    <h4>${song.title}</h4>
                    <p>${song.artist} • ${song.duration}</p>
                </div>
                <div class="actions">
                    <button class="play-now" data-id="${song.id}"><i class="fas fa-play"></i></button>
                    <button class="add-queue" data-id="${song.id}"><i class="fas fa-plus"></i></button>
                </div>
            `;
            
            item.querySelector('.play-now').addEventListener('click', (e) => {
                e.stopPropagation();
                this.playSong(song);
            });
            
            item.querySelector('.add-queue').addEventListener('click', (e) => {
                e.stopPropagation();
                this.addToPlaylist(song);
            });
            
            this.elements.resultsGrid.appendChild(item);
        });
    }
    
    playSong(song) {
        // Simulasi pemutaran dengan audio lokal atau URL
        // Dalam production, download MP3 dari YouTube menggunakan API
        
        // Untuk demo, kita akan menggunakan audio contoh
        const audioUrl = `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${Math.floor(Math.random() * 10) + 1}.mp3`;
        
        this.audio.src = audioUrl;
        this.audio.load();
        this.audio.play();
        
        this.currentSong = song;
        this.isPlaying = true;
        this.updatePlayerUI(song);
        this.updatePlayBtn();
        
        // Update playlist highlight
        this.updatePlaylistHighlight();
    }
    
    updatePlayerUI(song) {
        this.elements.songTitle.textContent = song.title;
        this.elements.songArtist.textContent = song.artist;
        this.elements.albumArt.src = song.thumbnail;
        
        // Check if favorite
        const isFavorite = this.favorites.some(f => f.id === song.id);
        this.elements.favoriteBtn.innerHTML = isFavorite ? 
            '<i class="fas fa-heart"></i>' : 
            '<i class="far fa-heart"></i>';
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
        } else {
            this.audio.play();
            this.isPlaying = true;
        }
        this.updatePlayBtn();
    }
    
    updatePlayBtn() {
        this.elements.playBtn.innerHTML = this.isPlaying ? 
            '<i class="fas fa-pause"></i>' : 
            '<i class="fas fa-play"></i>';
    }
    
    previous() {
        if (this.playlist.length === 0) return;
        
        if (this.isShuffled) {
            this.currentIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
        }
        
        this.playSong(this.playlist[this.currentIndex]);
    }
    
    next() {
        if (this.playlist.length === 0) return;
        
        if (this.isShuffled) {
            this.currentIndex = Math.floor(Math.random() * this.playlist.length);
        } else {
            this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
        }
        
        this.playSong(this.playlist[this.currentIndex]);
    }
    
    toggleShuffle() {
        this.isShuffled = !this.isShuffled;
        this.elements.shuffleBtn.classList.toggle('active');
    }
    
    toggleRepeat() {
        this.isRepeated = !this.isRepeated;
        this.elements.repeatBtn.classList.toggle('active');
    }
    
    toggleFavorite() {
        if (!this.currentSong) return;
        
        const index = this.favorites.findIndex(f => f.id === this.currentSong.id);
        if (index === -1) {
            this.favorites.push(this.currentSong);
            this.elements.favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            this.favorites.splice(index, 1);
            this.elements.favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        }
        
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
    
    addToPlaylist(song) {
        this.playlist.push(song);
        this.renderPlaylist();
        this.savePlaylist();
    }
    
    renderPlaylist() {
        const container = this.elements.playlistContainer;
        
        if (this.playlist.length === 0) {
            container.innerHTML = `
                <div class="empty-playlist">
                    <i class="fas fa-music"></i>
                    <p>Daftar putar masih kosong</p>
                    <p class="empty-sub">Cari lagu dan tambahkan ke daftar putar</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = '';
        this.playlist.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            if (index === this.currentIndex) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <div class="info">
                    <img src="${song.thumbnail}" alt="${song.title}">
                    <div class="details">
                        <h4>${song.title}</h4>
                        <p>${song.artist}</p>
                    </div>
                </div>
                <div class="actions">
                    <button class="play-playlist" data-index="${index}"><i class="fas fa-play"></i></button>
                    <button class="remove-playlist" data-index="${index}"><i class="fas fa-times"></i></button>
                </div>
            `;
            
            item.querySelector('.play-playlist').addEventListener('click', (e) => {
                e.stopPropagation();
                this.currentIndex = index;
                this.playSong(song);
            });
            
            item.querySelector('.remove-playlist').addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFromPlaylist(index);
            });
            
            container.appendChild(item);
        });
    }
    
    removeFromPlaylist(index) {
        this.playlist.splice(index, 1);
        if (this.currentIndex >= this.playlist.length) {
            this.currentIndex = this.playlist.length - 1;
        }
        this.renderPlaylist();
        this.savePlaylist();
    }
    
    clearPlaylist() {
        if (confirm('Hapus semua lagu dari daftar putar?')) {
            this.playlist = [];
            this.currentIndex = -1;
            this.renderPlaylist();
            this.savePlaylist();
            this.audio.pause();
            this.isPlaying = false;
            this.updatePlayBtn();
        }
    }
    
    updatePlaylistHighlight() {
        const items = this.elements.playlistContainer.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    updateProgress() {
        if (this.audio.duration) {
            const percentage = (this.audio.currentTime / this.audio.duration) * 100;
            this.elements.progressFill.style.width = `${percentage}%`;
            this.elements.currentTime.textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    updateDuration() {
        this.elements.durationTime.textContent = this.formatTime(this.audio.duration);
    }
    
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    handleEnded() {
        if (this.isRepeated) {
            this.audio.currentTime = 0;
            this.audio.play();
        } else if (this.playlist.length > 0) {
            this.next();
        } else {
            this.isPlaying = false;
            this.updatePlayBtn();
        }
    }
    
    handleError(e) {
        console.error('Audio error:', e);
        alert('Gagal memutar lagu. Silakan coba lagi.');
    }
    
    savePlaylist() {
        try {
            localStorage.setItem('playlist', JSON.stringify(this.playlist));
            localStorage.setItem('currentIndex', this.currentIndex);
        } catch (e) {
            console.error('Error saving playlist:', e);
        }
    }
    
    loadPlaylist() {
        try {
            const saved = localStorage.getItem('playlist');
            if (saved) {
                this.playlist = JSON.parse(saved);
                this.currentIndex = parseInt(localStorage.getItem('currentIndex') || '-1');
                this.renderPlaylist();
                
                if (this.currentIndex >= 0 && this.currentIndex < this.playlist.length) {
                    this.playSong(this.playlist[this.currentIndex]);
                }
            }
        } catch (e) {
            console.error('Error loading playlist:', e);
        }
    }
    
    updateUI() {
        this.renderPlaylist();
        this.audio.volume = this.volume / 100;
        this.elements.volumeSlider.value = this.volume;
    }
}

// Inisialisasi player
document.addEventListener('DOMContentLoaded', () => {
    const player = new MP3Player();
});