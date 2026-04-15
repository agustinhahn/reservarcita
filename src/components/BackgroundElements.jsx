import React, { useState } from 'react';
import './BackgroundElements.css';

const DraggablePhoto = ({ src, index }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(null);

  const handlePointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    e.target.setPointerCapture(e.pointerId);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !dragStart) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.target.releasePointerCapture(e.pointerId);
  };

  return (
    <img 
      src={src} 
      className={`floating-photo photo-${index + 1} ${isDragging ? 'dragging' : ''}`} 
      alt="Floating creator"
      onError={(e) => { e.target.style.display = 'none'; }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        marginLeft: `${offset.x}px`,
        marginTop: `${offset.y}px`,
        touchAction: 'none',
        animationPlayState: isDragging ? 'paused' : 'running'
      }}
    />
  );
};

const BackgroundElements = () => {
  // We specify multiple photos, the user should put them in the public folder.
  // For example: /foto1.png, /foto2.png, /foto3.png
  const photos = ['/fotoaspi3.webp', '/fotoaspi1.webp', '/foto2.webp', '/foto4.webp'];

  return (
    <>
      {/* Stars layer - Behind everything */}
      <div className="stars-container">
        <div className="stars" />
      </div>
      
      {/* Floating photos - In front of everything */}
      <div className="photos-container">
        {photos.map((photo, index) => (
          <DraggablePhoto key={index} src={photo} index={index} />
        ))}
      </div>
    </>
  );
};

export default BackgroundElements;
