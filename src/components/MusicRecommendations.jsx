import './MusicRecommendations.css';

const MusicRecommendations = ({ tracks }) => {
    if (!tracks || tracks.length === 0) {
        return null;
    }

    return (
        <div className="music-recommendations">
            <div className="tracks-grid">
                {tracks.map((track, index) => (
                    <div
                        key={track.id}
                        className="track-card glass-card fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="track-info">
                            <h3 className="track-name">{track.name}</h3>
                            <p className="track-mood">
                                Perfect for your <span className="mood-tag">{track.emotion}</span> mood
                            </p>
                        </div>

                        <div className="spotify-embed">
                            <iframe
                                src={`https://open.spotify.com/embed/playlist/${track.id}?utm_source=generator&theme=0`}
                                width="100%"
                                height="152"
                                frameBorder="0"
                                allowFullScreen=""
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                                title={track.name}
                            ></iframe>
                        </div>

                        <a
                            href={`https://open.spotify.com/playlist/${track.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="open-spotify-btn"
                        >
                            <span className="spotify-icon">🎵</span>
                            Open in Spotify
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MusicRecommendations;
