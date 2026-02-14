import { useState, useEffect } from 'react';
import './App.css';
import VideoFaceDetection from './components/VideoFaceDetection';
import MusicRecommendations from './components/MusicRecommendations';

function App() {
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleEmotionDetected = async (emotion) => {
    setDetectedEmotion(emotion);
    setIsLoading(true);
    setError(null);
    
    try {
      // Get music recommendations based on emotion
      const tracks = await getMusicRecommendations(emotion);
      setRecommendations(tracks);
    } catch (err) {
      setError('Failed to load music recommendations. Please try again.');
      console.error('Error fetching recommendations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getMusicRecommendations = async (emotion) => {
    // Emotion to Spotify genre/mood mapping
    const emotionToGenres = {
      happy: ['pop', 'dance', 'party', 'summer'],
      sad: ['acoustic', 'sad', 'rainy-day', 'sleep'],
      angry: ['rock', 'metal', 'punk', 'work-out'],
      neutral: ['chill', 'study', 'ambient', 'indie'],
      surprised: ['electronic', 'edm', 'dubstep', 'party'],
      disgusted: ['alternative', 'grunge', 'indie-rock'],
      fearful: ['ambient', 'classical', 'piano', 'sleep']
    };

    const genres = emotionToGenres[emotion.toLowerCase()] || emotionToGenres.neutral;
    const randomGenre = genres[Math.floor(Math.random() * genres.length)];

    // Curated Spotify playlists for different moods
    const moodPlaylists = {
      happy: [
        { id: '37i9dQZF1DXdPec7aLTmlC', name: 'Happy Hits!', uri: 'spotify:playlist:37i9dQZF1DXdPec7aLTmlC' },
        { id: '37i9dQZF1DX3rxVfibe1L0', name: 'Mood Booster', uri: 'spotify:playlist:37i9dQZF1DX3rxVfibe1L0' },
        { id: '37i9dQZF1DXdxcBWuJkbcy', name: 'Feel Good Friday', uri: 'spotify:playlist:37i9dQZF1DXdxcBWuJkbcy' },
      ],
      sad: [
        { id: '37i9dQZF1DX7qK8ma5wgG1', name: 'Sad Songs', uri: 'spotify:playlist:37i9dQZF1DX7qK8ma5wgG1' },
        { id: '37i9dQZF1DWSqBruwoIXkA', name: 'Life Sucks', uri: 'spotify:playlist:37i9dQZF1DWSqBruwoIXkA' },
        { id: '37i9dQZF1DX3YSRoSdA634', name: 'Sad Indie', uri: 'spotify:playlist:37i9dQZF1DX3YSRoSdA634' },
      ],
      angry: [
        { id: '37i9dQZF1DX1tyCD9QhIWF', name: 'Rage Beats', uri: 'spotify:playlist:37i9dQZF1DX1tyCD9QhIWF' },
        { id: '37i9dQZF1DWWOaP4H0w5b0', name: 'Rock Hard', uri: 'spotify:playlist:37i9dQZF1DWWOaP4H0w5b0' },
        { id: '37i9dQZF1DX9wa6XirBPv8', name: 'Beast Mode', uri: 'spotify:playlist:37i9dQZF1DX9wa6XirBPv8' },
      ],
      neutral: [
        { id: '37i9dQZF1DX4sWSpwq3LiO', name: 'Peaceful Piano', uri: 'spotify:playlist:37i9dQZF1DX4sWSpwq3LiO' },
        { id: '37i9dQZF1DWZeKCadgRdKQ', name: 'Deep Focus', uri: 'spotify:playlist:37i9dQZF1DWZeKCadgRdKQ' },
        { id: '37i9dQZF1DX0SM0LYsmbMT', name: 'Chill Vibes', uri: 'spotify:playlist:37i9dQZF1DX0SM0LYsmbMT' },
      ],
      surprised: [
        { id: '37i9dQZF1DX4dyzvuaRJ0n', name: 'mint', uri: 'spotify:playlist:37i9dQZF1DX4dyzvuaRJ0n' },
        { id: '37i9dQZF1DX0BcQWzuB7XE', name: 'Dance Party', uri: 'spotify:playlist:37i9dQZF1DX0BcQWzuB7XE' },
        { id: '37i9dQZF1DX8tZsk68tuDw', name: 'Electronic Rising', uri: 'spotify:playlist:37i9dQZF1DX8tZsk68tuDw' },
      ],
      disgusted: [
        { id: '37i9dQZF1DX2RxBh64BHjQ', name: 'Alternative 10s', uri: 'spotify:playlist:37i9dQZF1DX2RxBh64BHjQ' },
        { id: '37i9dQZF1DX9GRpeH4CL0S', name: 'Indie Rock Road Trip', uri: 'spotify:playlist:37i9dQZF1DX9GRpeH4CL0S' },
        { id: '37i9dQZF1DXcF6B6QPhFDv', name: 'Rock Classics', uri: 'spotify:playlist:37i9dQZF1DXcF6B6QPhFDv' },
      ],
      fearful: [
        { id: '37i9dQZF1DX4sWSpwq3LiO', name: 'Peaceful Piano', uri: 'spotify:playlist:37i9dQZF1DX4sWSpwq3LiO' },
        { id: '37i9dQZF1DWV7EzJMK2FUI', name: 'Jazz Vibes', uri: 'spotify:playlist:37i9dQZF1DWV7EzJMK2FUI' },
        { id: '37i9dQZF1DWZqd5JICZI0u', name: 'Sleep', uri: 'spotify:playlist:37i9dQZF1DWZqd5JICZI0u' },
      ]
    };

    const playlists = moodPlaylists[emotion.toLowerCase()] || moodPlaylists.neutral;
    
    // Return playlist data
    return playlists.map(playlist => ({
      name: playlist.name,
      uri: playlist.uri,
      id: playlist.id,
      emotion: emotion
    }));
  };

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <h1 className="title">
              🎵 MoodTune
            </h1>
            <p className="subtitle">
              AI-powered music recommendations based on your emotions
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {/* Face Detection Section */}
          <section className="detection-section">
            <VideoFaceDetection onEmotionDetected={handleEmotionDetected} />
            
            {detectedEmotion && (
              <div className="emotion-display fade-in">
                <div className="emotion-card glass-card">
                  <span className="emotion-label">Detected Mood</span>
                  <span className="emotion-value">{detectedEmotion}</span>
                  <span className="emotion-icon">
                    {getEmotionEmoji(detectedEmotion)}
                  </span>
                </div>
              </div>
            )}
          </section>

          {/* Recommendations Section */}
          {error && (
            <div className="error-message fade-in">
              <p>{error}</p>
            </div>
          )}

          {isLoading && (
            <div className="loading-section fade-in">
              <div className="loading-spinner"></div>
              <p>Finding perfect tracks for your mood...</p>
            </div>
          )}

          {!isLoading && recommendations.length > 0 && (
            <section className="recommendations-section fade-in">
              <h2 className="section-title">Your Personalized Playlist</h2>
              <MusicRecommendations tracks={recommendations} />
            </section>
          )}

          {!detectedEmotion && !isLoading && (
            <div className="empty-state">
              <div className="empty-icon">🎭</div>
              <h3>Ready to discover your perfect soundtrack?</h3>
              <p>Click "Scan My Mood" to get started!</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>Powered by face-api.js & Spotify</p>
        </footer>
      </div>
    </div>
  );
}

function getEmotionEmoji(emotion) {
  const emojis = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    neutral: '😐',
    surprised: '😲',
    disgusted: '🤢',
    fearful: '😨'
  };
  return emojis[emotion.toLowerCase()] || '😐';
}

export default App;
