"use client";

import { useState } from "react";

export default function Home() {
  const [color, setColor] = useState("white");

  const changeColor = () => {
    const colors = ["red", "green", "blue", "yellow", "pink"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setColor(random);
  };

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        textAlign: "center",
        paddingTop: "40px",
      }}
    >
      <h1>🎨 Color Changer</h1>

      <button onClick={changeColor} style={{ padding: "10px" }}>
        Change Color
      </button>
    </div>
  );
}