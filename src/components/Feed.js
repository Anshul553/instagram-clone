import React from "react";
import Post from "./Post";

function Feed() {
  const posts = [
    {
      username: "alex",
      profile: "https://i.pravatar.cc/150?img=2",
      image: "https://picsum.photos/600/400?random=1",
      caption: "Enjoying the sunshine 🌞",
    },
    {
      username: "mia",
      profile: "https://i.pravatar.cc/150?img=3",
      image: "https://picsum.photos/600/400?random=2",
      caption: "Weekend vibes ✨",
    },
  ];

  return (
    <div className="feed">
      {posts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}

export default Feed;
