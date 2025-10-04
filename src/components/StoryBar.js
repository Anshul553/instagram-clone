import React from "react";

const stories = [
  { name: "Your Story", img: "https://i.pravatar.cc/60?img=1" },
  { name: "Alex", img: "https://i.pravatar.cc/60?img=2" },
  { name: "Mia", img: "https://i.pravatar.cc/60?img=3" },
  { name: "John", img: "https://i.pravatar.cc/60?img=4" },
  { name: "Sara", img: "https://i.pravatar.cc/60?img=5" },
];

function StoryBar() {
  return (
    <div className="story-bar">
      {stories.map((story, i) => (
        <div key={i} className="story">
          <img src={story.img} alt={story.name} />
          <p>{story.name}</p>
        </div>
      ))}
    </div>
  );
}

export default StoryBar;
