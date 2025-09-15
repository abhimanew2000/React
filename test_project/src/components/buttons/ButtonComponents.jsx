import React, { useState } from "react";

// Simple hover button
const HoverButton = ({ onClick, children, className = "" }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 transition-all duration-300 ${className}`}
  >
    {children}
  </button>
);

// Button that changes color and shows true/false
const ColorButton = ({ onClick, children, className = "" }) => {
  const [clicked, setClicked] = useState(false);
  const [result, setResult] = useState(null);

  const handleClick = () => {
    const randomResult = Math.random() > 0.5;
    setClicked(true);
    setResult(randomResult);
    console.log(`Random result: ${randomResult}`);
    
    if (onClick) onClick(randomResult);
    
    setTimeout(() => setClicked(false), 2000);
  };

  const buttonColor = clicked ? (result ? "bg-green-500" : "bg-red-500") : "bg-gray-500";

  return (
    <button
      onClick={handleClick}
      className={`px-4 py-2 text-white rounded transition-all duration-300 ${buttonColor} hover:opacity-80 ${className}`}
    >
      {children}
    </button>
  );
};

// Button with animation effect
const AnimatedButton = ({ onClick, children, className = "" }) => {
  const [animating, setAnimating] = useState(false);

  const handleClick = () => {
    setAnimating(true);
    if (onClick) onClick();
    setTimeout(() => setAnimating(false), 1000);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-4 py-2 bg-green-500 text-white rounded hover:bg-green-700 transition-all duration-300 ${
        animating ? "animate-pulse scale-95" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
};

// Gradient styled button
const GradientButton = ({ onClick, children, className = "" }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-white rounded bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-700 hover:to-yellow-700 transition-all duration-300 ${className}`}
  >
    {children}
  </button>
);

export { HoverButton, ColorButton, AnimatedButton, GradientButton };