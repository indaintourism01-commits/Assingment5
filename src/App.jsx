import React from 'react';
import PhotosGallery from './components/PhotosGallery';
import './styles/global.css';

const App = () => {
  // API 
  const API_URL = 'https://api.escuelajs.co/api/v1/products';
  return (
    <div className="app">
      <header className="app-header">
      </header>
      <PhotosGallery url={API_URL} />
    </div>
  );
};

export default App;
