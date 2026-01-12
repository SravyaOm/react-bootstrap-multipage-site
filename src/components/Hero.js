import React from "react";

function Hero() {
  return (
    <header className="bg-primary text-white text-center py-5">
      <div className="container">
        <h1 className="display-4">Welcome to React + Bootstrap</h1>
        <p className="lead">
          This website helps me learn React step by step
        </p>
        <button className="btn btn-light btn-lg">
          Get Started
        </button>
      </div>
    </header>
  );
}

export default Hero;
