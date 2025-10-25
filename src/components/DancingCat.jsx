import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>
      <div className={`cat-wrapper ${isPlaying ? 'dancing' : ''}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>
      <button className="control-button" onClick={handleToggle}>
        {isPlaying ? '⏸ Stop Dancing' : '▶ Start Dancing'}
      </button>
    </div>
  );
}

export default DancingCat;
