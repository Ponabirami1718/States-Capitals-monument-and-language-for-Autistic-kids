import React from "react";
import { Link } from "react-router-dom";
import "../index.css"; 

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">
          Welcome to <span className="accent">Learn India</span>
        </h1>

        <p className="hero-subtitle">
          🌍 Explore Indian states, capitals, languages, and iconic monuments in a fun and interactive way!
        </p>

        <div className="cta">
          <Link to="/learn" className="btn btn-blue">🚀 Start Learning</Link>
          <Link to="/about" className="btn btn-pink">📘 About App</Link>
          <Link to="/quiz"  className="btn btn-yellow">🧠 Take a Quiz</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
