import React from "react";
import { FiHeart, FiMessageCircle, FiSend } from "react-icons/fi";

function Post({ username, profile, image, caption }) {
  return (
    <div className="post">
      <div className="post-header">
        <img src={profile} alt={username} />
        <strong>{username}</strong>
      </div>
      <img src={image} alt="post" />
      <div className="post-actions">
        <FiHeart size={22} />
        <FiMessageCircle size={22} />
        <FiSend size={22} />
      </div>
      <p>
        <strong>{username}</strong> {caption}
      </p>
    </div>
  );
}

export default Post;
