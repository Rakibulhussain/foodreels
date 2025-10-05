import React, { useEffect, useState, useRef } from 'react';
import '../styles/Home.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import {
  FaRegHeart,
  FaRegBookmark,
  FaHome,
  FaTimes,
} from 'react-icons/fa';

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [showSavedModal, setShowSavedModal] = useState(false);

  const videoRefs = useRef(new Map());
  const savedVideoRefs = useRef(new Map());
  const containerRef = useRef(null);
  const savedContainerRef = useRef(null);

  // Fetch all videos
  useEffect(() => {
    axios
      .get('http://localhost:3000/api/food', { withCredentials: true })
      .then((res) => {
        const safeVideos = (res.data.foodItem || []).map((item) => ({
          ...item,
          likeCount: Number.isFinite(item.likeCount) ? item.likeCount : 0,
          bookmarkCount: Number.isFinite(item.bookmarkCount)
            ? item.bookmarkCount
            : 0,
        }));
        setVideos(safeVideos);
      })
      .catch((err) => console.error('Fetch error:', err));
  }, []);

  // Video ref assignment helpers
  const setVideoRef = (id, el) => {
    if (!el) return videoRefs.current.delete(id);
    videoRefs.current.set(id, el);
  };

  const setSavedVideoRef = (id, el) => {
    if (!el) return savedVideoRefs.current.delete(id);
    savedVideoRefs.current.set(id, el);
  };

  // Auto-play visible videos (main feed)
  useEffect(() => {
    const vids = Array.from(videoRefs.current.values()).filter(Boolean);
    if (!vids.length) return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.isIntersecting
            ? entry.target.play().catch(() => {})
            : entry.target.pause()
        ),
      { threshold: 0.75 }
    );

    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [videos]);

  // Auto-play visible videos in saved modal
  useEffect(() => {
    if (!showSavedModal) return;

    const vids = Array.from(savedVideoRefs.current.values()).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          entry.isIntersecting
            ? entry.target.play().catch(() => {})
            : entry.target.pause()
        ),
      { threshold: 0.6 }
    );

    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [showSavedModal]);

  // Like handler
  async function likeVideos(item) {
    if (!item?._id) return;
    try {
      const res = await axios.post(
        'http://localhost:3000/api/food/like',
        { foodId: item._id },
        { withCredentials: true }
      );
      const likeCount = Number.isFinite(res.data.likeCount)
        ? res.data.likeCount
        : 0;

      setVideos((prev) =>
        prev.map((v) => (v._id === item._id ? { ...v, likeCount } : v))
      );
    } catch (err) {
      console.error('Like API error:', err);
    }
  }

  // Bookmark handler
  async function bookmarkVideo(item) {
    if (!item?._id) return;
    try {
      const res = await axios.post(
        'http://localhost:3000/api/food/save',
        { foodId: item._id },
        { withCredentials: true }
      );
      const bookmarkCount = Number.isFinite(res.data.bookmarkCount)
        ? res.data.bookmarkCount
        : 0;

      setVideos((prev) =>
        prev.map((v) => (v._id === item._id ? { ...v, bookmarkCount } : v))
      );
    } catch (err) {
      console.error('Bookmark API error:', err);
    }
  }

  const handleHomeClick = () => window.location.reload();

  // Saved gallery modal controls
  const openSavedGallery = () => {
    document.body.style.overflow = 'hidden';
    setShowSavedModal(true);
    savedContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeSavedGallery = () => {
    document.body.style.overflow = '';
    setShowSavedModal(false);
  };

  const savedVideos = videos.filter((v) => Number(v.bookmarkCount) > 0);

  return (
    <div className="home-root">
      <div className="reels-container" ref={containerRef}>
        {videos.length === 0 && (
          <p className="empty-message">No videos available</p>
        )}

        {videos.map((item) => (
          <section key={item._id} className="reel" role="listitem">
            <video
              ref={(el) => setVideoRef(item._id, el)}
              src={item.video}
              muted
              playsInline
              loop
              preload="metadata"
              className="reel-video"
            />

            <div className="reel-action-icons">
              <button
                className="like-btn"
                onClick={() => likeVideos(item)}
                aria-label="Like"
              >
                <FaRegHeart />
              </button>
              <span className="like-count">{item.likeCount}</span>

              <button
                className="save-btn"
                onClick={() => bookmarkVideo(item)}
                aria-label="Save"
              >
                <FaRegBookmark />
              </button>
              <span className="bookmark-count">{item.bookmarkCount}</span>
            </div>

            <div className="reel-overlay">
              <div className="reel-overlay-gradient">
                <div className="reel-toolbar">
                  <button
                    onClick={handleHomeClick}
                    aria-label="Home"
                    className="home-icon"
                  >
                    <FaHome />
                  </button>

                  <Link
                    to={`/foodPatner/${item.foodPatner}`}
                    className="reel-button"
                  >
                    Visit Store
                  </Link>

                  <button
                    onClick={openSavedGallery}
                    aria-label="Open saved gallery"
                    className="open-gallery-icon"
                  >
                    <FaRegBookmark />
                  </button>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {showSavedModal && (
        <div className="saved-modal" role="dialog" aria-modal="true">
          <div className="saved-modal-header">
            <h3>Saved Videos</h3>
            <button onClick={closeSavedGallery} aria-label="Close">
              <FaTimes />
            </button>
          </div>

          <div className="saved-modal-body" ref={savedContainerRef}>
            {savedVideos.length === 0 && (
              <p className="empty-message">No saved videos</p>
            )}

            {savedVideos.map((item) => (
              <div key={'saved-' + item._id} className="saved-video-item">
                <video
                  ref={(el) => setSavedVideoRef(item._id, el)}
                  src={item.video}
                  muted={false}
                  controls
                  playsInline
                  loop
                  preload="metadata"
                />
                <div className="saved-video-desc">{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}