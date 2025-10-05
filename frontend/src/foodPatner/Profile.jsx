import React, { useState, useEffect, useRef } from 'react';
import '../styles/Profile.css';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/food/foodPatner/${id}`,
          { withCredentials: true }
        );
        setProfile(response.data.foodPatner);
        const safeVideos = (response.data.foodPatner.foodItems || []).map((item) => ({
          ...item,
          likeCount: Number.isFinite(item.likeCount) ? item.likeCount : 0,
          bookmarkCount: Number.isFinite(item.bookmarkCount) ? item.bookmarkCount : 0,
        }));
        setVideos(safeVideos);
        setLoading(false);
      } catch (err) {
        console.error('There was an error fetching the profile data!', err);
        setError('Failed to load profile data.');
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  // Play all grid videos together when available
  useEffect(() => {
    if (videos.length === 0) return;

    // ensure attributes and attempt to play all videos
    videoRefs.current.forEach((video) => {
      if (!video) return;
      try {
        video.muted = true;
        video.playsInline = true;
        video.loop = true;
        // set autoplay attribute for good measure
        video.autoplay = true;
        video.play().catch(() => {});
      } catch (e) {
        // ignore play errors (browser policies)
      }
    });

    // cleanup: pause all on unmount or when videos change
    return () => {
      videoRefs.current.forEach((video) => {
        if (video) {
          try {
            video.pause();
            video.currentTime = 0;
          } catch (e) {}
        }
      });
    };
  }, [videos]);

  if (loading) {
    return <div className="loading-message">Loading profile...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar" />
        <div className="profile-details">
          <button className="profile-business-name">
            {profile?.fullName || profile?.name || 'Unknown Name'}
          </button>
        </div>
      </div>
      <div className="profile-stats">
        <div>
          <p>Total Videos</p>
          <span>{videos.length}</span>
        </div>
      </div>

      <section className="profile-videos-section">
        <div className="profile-videos-grid">
          {videos.length === 0 ? (
            <p className="empty-message">No videos available</p>
          ) : (
            videos.map((video, index) => (
              <div key={video._id || index} className="profile-grid-item">
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  className="profile-thumbnail-video"
                  src={video.videoUrl || video.video || video.src}
                  preload="metadata"
                  muted
                  playsInline
                  loop
                  onLoadedMetadata={(e) => {
                    // try to play as soon as metadata is available
                    try {
                      e.target.play().catch(() => {});
                    } catch (err) {}
                  }}
                />
                <div className="thumbnail-overlay">
                  <span className="play-icon">&#9654;</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Profile;