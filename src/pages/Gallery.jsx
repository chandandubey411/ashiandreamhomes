import React, { useState, useRef, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import {
  FiX, FiZoomIn, FiPlay, FiPause, FiVolume2, FiVolumeX,
  FiMaximize, FiMinimize
} from 'react-icons/fi';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  // ── Video state ────────────────────────────────────────────────
  const videoRef = useRef(null);
  const videoWrapperRef = useRef(null);
  const hideControlsTimer = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const images = [
    { id: 1, src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Modern Villa Exterior" },
    { id: 2, src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Living Room Design" },
    { id: 3, src: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Spacious Kitchen" },
    { id: 4, src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Luxury Bedroom" },
    { id: 5, src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Garden View" },
    { id: 6, src: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Luxury Interior" },
    { id: 7, src: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", alt: "Designer Kitchen" },
  ];

  // ── Video helpers ──────────────────────────────────────────────
  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const resetHideTimer = () => {
    clearTimeout(hideControlsTimer.current);
    setShowControls(true);
    hideControlsTimer.current = setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setShowControls(false);
    }, 2500);
  };

  useEffect(() => () => clearTimeout(hideControlsTimer.current), []);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) { videoRef.current.pause(); setShowControls(true); }
    else { videoRef.current.play(); resetHideTimer(); }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) videoRef.current.volume = val;
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    setIsMuted(next);
    videoRef.current.muted = next;
  };

  const handleProgressChange = (e) => {
    const val = parseFloat(e.target.value);
    setProgress(val);
    if (videoRef.current) videoRef.current.currentTime = (val / 100) * duration;
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    setCurrentTime(curr);
    setProgress(duration ? (curr / duration) * 100 : 0);
  };

  const handleLoadedMetadata = () => setDuration(videoRef.current?.duration || 0);
  const handleVideoEnded = () => { setIsPlaying(false); setShowControls(true); };

  const toggleFullscreen = () => {
    if (!videoWrapperRef.current) return;
    if (!document.fullscreenElement) {
      videoWrapperRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // ── Lightbox ───────────────────────────────────────────────────
  const openLightbox = (img) => {
    setCurrentImage(img.src);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Project Gallery"
          subtitle="Visual Tour"
          description="Take a visual tour of our premium properties and projects in Raj Nagar Extension."
        />

        {/*
          Unified grid — video is first item, spans 2 rows in the top-left.
          On mobile: single column, video shows at natural 9:16 ratio.
          On sm (2 col): video spans 2 rows on the left.
          On lg (3 col): video spans 2 rows on the left.
        */}
        <div
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ gridAutoRows: 'auto' }}
        >
          {/* ── Video card — top-left, portrait, 2-row span ── */}
          <div
            ref={videoWrapperRef}
            className="relative rounded-2xl overflow-hidden shadow-md group
                       sm:row-span-2 lg:row-span-2
                       aspect-[9/16] sm:aspect-auto"
            onMouseEnter={() => { setShowControls(true); clearTimeout(hideControlsTimer.current); }}
            onMouseLeave={() => { if (isPlaying) hideControlsTimer.current = setTimeout(() => setShowControls(false), 1500); }}
            onMouseMove={resetHideTimer}
          >
            {/* Video — fills the portrait card fully */}
            <video
              ref={videoRef}
              src="https://0lhw85i87r.ufs.sh/f/HMiUwEFgMn3UEpmcCleSMC5hK8xqVpmUIt4woad92cLZNW0v"
              className="w-full h-full object-cover"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleVideoEnded}
              onClick={handlePlayPause}
              style={{ cursor: 'pointer', display: 'block' }}
            />

            {/* Center play button when paused */}
            {!isPlaying && (
              <button
                onClick={handlePlayPause}
                className="absolute inset-0 flex items-center justify-center z-10"
                aria-label="Play video"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/70
                                flex items-center justify-center hover:bg-white/35 hover:scale-110
                                transition-all duration-300 shadow-2xl">
                  <FiPlay size={28} className="text-white ml-1" />
                </div>
              </button>
            )}

            {/* Gradient control bar — slides up on hover */}
            <div
              className={`absolute bottom-0 left-0 right-0 z-20 transition-all duration-300
                          ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, transparent 100%)' }}
            >
              {/* Seek bar */}
              <div className="px-3 pt-5 pb-1">
                <input
                  type="range" min="0" max="100" step="0.1"
                  value={progress}
                  onChange={handleProgressChange}
                  className="w-full h-1 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 ${progress}%, rgba(255,255,255,0.3) ${progress}%)`
                  }}
                />
              </div>

              {/* Controls row */}
              <div className="flex items-center gap-2 px-3 pb-3 pt-0.5">
                {/* Play/Pause */}
                <button
                  onClick={handlePlayPause}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-blue-600 flex items-center justify-center text-white transition-colors shrink-0"
                >
                  {isPlaying ? <FiPause size={15} /> : <FiPlay size={15} className="ml-0.5" />}
                </button>

                {/* Time */}
                <span className="text-white/80 text-xs font-mono whitespace-nowrap shrink-0">
                  {formatTime(currentTime)}/{formatTime(duration)}
                </span>

                <div className="flex-1" />

                {/* Mute */}
                <button
                  onClick={toggleMute}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors shrink-0"
                >
                  {isMuted || volume === 0 ? <FiVolumeX size={15} /> : <FiVolume2 size={15} />}
                </button>

                {/* Volume slider */}
                <input
                  type="range" min="0" max="1" step="0.02"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 h-1 rounded-full appearance-none cursor-pointer shrink-0"
                  style={{
                    background: `linear-gradient(to right, #ffffff ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.25) ${(isMuted ? 0 : volume) * 100}%)`
                  }}
                />

                {/* Fullscreen */}
                <button
                  onClick={toggleFullscreen}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors shrink-0"
                >
                  {isFullscreen ? <FiMinimize size={15} /> : <FiMaximize size={15} />}
                </button>
              </div>
            </div>
          </div>

          {/* ── Image cards ── */}
          {images.map(img => (
            <div
              key={img.id}
              className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[4/3]"
              onClick={() => openLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center mb-3 group-hover:scale-100 scale-50 transition-transform duration-500">
                  <FiZoomIn size={22} />
                </div>
                <span className="font-medium text-base tracking-wide">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-gray-900/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors border border-white/20 z-10"
          >
            <FiX size={26} />
          </button>
          <div
            className="max-w-6xl w-full max-h-[90vh] relative"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={currentImage}
              alt="Gallery Preview"
              className="w-full h-full object-contain max-h-[85vh] rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Range thumb styles */}
      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px; height: 12px;
          border-radius: 50%;
          background: #fff;
          cursor: pointer;
          box-shadow: 0 0 3px rgba(0,0,0,0.5);
        }
        input[type='range']::-moz-range-thumb {
          width: 12px; height: 12px;
          border-radius: 50%;
          background: #fff;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 3px rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
};

export default Gallery;
