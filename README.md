# 🎵 MoodTune - AI Music Recommender

An AI-powered music recommendation system that detects your emotions through facial recognition and recommends personalized Spotify playlists based on your mood.

## ✨ Features

- 🎭 **Real-time Emotion Detection** - Uses face-api.js to detect 7 different emotions
- 🎵 **Spotify Integration** - Curated playlists for every mood
- 🎨 **Premium Dark UI** - Beautiful glassmorphism design with smooth animations
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🎮 **Interactive Controls** - Easy-to-use scan button and embedded Spotify players

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- A modern web browser with camera access
- Internet connection for Spotify embeds

### Installation

1. Navigate to the project directory:
```bash
cd mood-music-app
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

5. **Grant camera permissions** when prompted

## 🎮 How to Use

1. Click the **"Scan My Mood"** button
2. Allow camera access when prompted
3. Face the camera and let the AI detect your emotion
4. Browse your personalized music recommendations
5. Click on any playlist to play it in the embedded Spotify player
6. Click **"Open in Spotify"** to view the full playlist

## 🎭 Supported Emotions

- 😊 **Happy** - Upbeat pop, dance, and party music
- 😢 **Sad** - Acoustic, indie, and melancholic tracks
- 😠 **Angry** - Rock, metal, and high-energy workout music
- 😐 **Neutral** - Chill, ambient, and focus music
- 😲 **Surprised** - Electronic, EDM, and energetic beats
- 🤢 **Disgusted** - Alternative, grunge, and indie rock
- 😨 **Fearful** - Calming piano, classical, and sleep music

## 🛠️ Technology Stack

- **Frontend**: React + Vite
- **AI/ML**: face-api.js (TensorFlow.js)
- **Music**: Spotify Web API & Embeds
- **Styling**: Vanilla CSS with modern design patterns
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
mood-music-app/
├── public/
│   └── models/              # face-api.js AI models
├── src/
│   ├── components/
│   │   ├── VideoFaceDetection.jsx    # Camera & emotion detection
│   │   ├── VideoFaceDetection.css
│   │   ├── MusicRecommendations.jsx  # Spotify playlist cards
│   │   └── MusicRecommendations.css
│   ├── App.jsx              # Main application
│   ├── App.css
│   ├── index.css            # Global styles & design system
│   └── main.jsx
├── index.html
└── package.json
```

## 🎨 Design Features

- **Glassmorphism** - Modern frosted glass effect on cards
- **Gradient Accents** - Beautiful purple-indigo color scheme
- **Smooth Animations** - Fade-ins, pulses, and hover effects
- **Dark Theme** - Easy on the eyes with premium aesthetics
- **Responsive Grid** - Adapts to any screen size

## 🔒 Privacy

- All face detection happens **locally in your browser**
- No images or video are sent to any server
- No personal data is collected or stored
- Camera access is only used when you click "Scan My Mood"

## 🐛 Troubleshooting

### Camera not working?
- Make sure you've granted camera permissions
- Check if another app is using the camera
- Try refreshing the page

### Models not loading?
- Check your internet connection
- Clear browser cache and reload
- Make sure the `/public/models` folder contains all required files

### Spotify embeds not showing?
- Check your internet connection
- Some ad blockers may interfere with Spotify embeds
- Try disabling browser extensions temporarily

## 📝 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- [face-api.js](https://github.com/justadudewhohacks/face-api.js) for emotion detection
- [Spotify](https://www.spotify.com) for music streaming
- [Inter Font](https://fonts.google.com/specimen/Inter) by Google Fonts

---

**Enjoy your personalized music experience! 🎵✨**
