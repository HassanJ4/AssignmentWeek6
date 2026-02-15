import { useState, useEffect } from "react";
import Gallery from "./components/Gallery.jsx";

export default function App() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    async function fetchImages() {
      const res = await fetch("https://week-6-api.vercel.app/api/images");
      const data = await res.json();
      setImages(data);
    }
    fetchImages();
  }, []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "ArrowLeft") {
        setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setCurrentIndex(prev => (prev + 1) % images.length);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images]);

  function handlePrev() {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  }

  function handleNext() {
    setCurrentIndex(prev => (prev + 1) % images.length);
  }

  if (images.length === 0) return null;

  return (
    <div id="gallery-container">
      
      <img
        id="main-image"
        src={images[currentIndex].url}
        alt={images[currentIndex].title}
      />

      <button id="prev" className="nav-button" onClick={handlePrev} aria-label="Previous Image">
        &#10094;
      </button>
      <button id="next" className="nav-button" onClick={handleNext} aria-label="Next Image">
        &#10095;
      </button>

     <Gallery 
     images={images} currentIndex={currentIndex} setCurrentIndex={setCurrentIndex}/>
    </div>
  );
}
