import React from 'react';
import useFetch from '../hooks/useFetch';
import './PhotosGallery.css';

// Colors 
const PhotosGallery = ({ url }) => {
  const { data, loading, error, refetch } = useFetch(url);
  const items = Array.isArray(data) ? data : [];

  const COLOR_COUNT = 48;
  const colorFor = (seed, variant) => {
    const hue = (seed * 360 / COLOR_COUNT + variant * (360 / COLOR_COUNT)) % 360;
    const lightOptions = [40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86];
    const light = lightOptions[variant % lightOptions.length];
    return `hsl(${hue}, 70%, ${light}%)`;
  };

  const TILE_COUNT = 48;

  // Loading Effect
  if (loading) {
    return (
      <section className="photos-gallery">
        <div className="centered-status">
          <div className="spinner-large" />
          <span>Loading...</span>
        </div>
      </section>
    );
  }

  // When Network Off
  if (error) {
    return (
      <section className="photos-gallery">
        <div className="centered-status error-status">
          <div className="error-icon">⚠️</div>
          <div className="error-message">Error: failed to fetch data</div>
          <div className="error-submessage">Please check your network connection</div>
          <button onClick={() => refetch()} className="btn-retry">
            Retry
          </button>
        </div>
      </section>
    );
  }

  // Show colored tiles only when data is successfully loaded
  return (
    <section className="photos-gallery">
      <h1 className="title">Colors Photos</h1>
      <div className="grid-4perrow">
        {Array.from({ length: TILE_COUNT }, (_, i) => {
          const color = colorFor(i, i);
          const title = i < items.length ? (items[i].title ?? 'Product') : 'Placeholder';
          return (
            <div className="tile" key={`tile-${i}`}>
              <div className="tile-inner" style={{ backgroundColor: color }}>
                <div className="size-label">600 x 600</div>
              </div>
              <div className="caption">{title.slice(0, 40)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PhotosGallery;
