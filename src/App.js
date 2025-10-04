import React from "react";
import NavBarComponent from "./components/NavBarComponent";
import StoryBar from "./components/StoryBar";
import Feed from "./components/Feed";
import "./App.css";

function App() {
  return (
    <div className="App">
      <NavBarComponent />
      <div className="main-content">
        <StoryBar />
        <Feed />
      </div>
    </div>
  );
}

export default App;


