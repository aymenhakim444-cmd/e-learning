import React, { useState } from 'react';
import { PlayCircle, PauseCircle, Volume2 } from 'lucide-react';
import './VideoPlayer.css';

const VideoPlayer = ({ url, poster }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // In a real app, this would wrap an HTML5 <video> or an iframe (YouTube/Vimeo)
  return (
    <div className="video-player-container">
      <div 
        className={`video-placeholder ${isPlaying ? 'playing' : ''}`}
        style={{ backgroundImage: `url(${poster})` }}
      >
        {!isPlaying ? (
          <button className="play-btn-huge" onClick={() => setIsPlaying(true)}>
            <PlayCircle size={80} />
          </button>
        ) : (
          <div className="mock-video-playing">
            <h3>Playing: {url}</h3>
            <div className="video-controls">
              <button className="ctrl-btn" onClick={() => setIsPlaying(false)}><PauseCircle size={24} /></button>
              <div className="progress-track"><div className="progress-fill" style={{ width: '45%' }}></div></div>
              <button className="ctrl-btn"><Volume2 size={24} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
