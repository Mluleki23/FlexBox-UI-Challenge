import React from 'react'

export default function circle() {
  return (
    <div>
      <div>
        <div
          className="rectangle"
          style={{
            backgroundColor: "yellow",
            width: "70px",
            height: "20vh",
            display: "inline-block",
          }}
        ></div>
        <div
          className="rectangle"
          style={{
            height: "5vh",
            width: "10vh",
            backgroundColor: "green",
            display: "inline-block",
          }}
        ></div>
        <div
          className="Circle"
          style={{
            height: "5vh",
            width: "5vh",
            backgroundColor: "pink",
            borderRadius: "50%",
            display: "inline-block",
          }}
        ></div>
        <div
          className="Circle"
          style={{
            height: "5vh",
            width: "5vh",
            backgroundColor: "green",
            borderRadius: "50%",
            display: "inline-block",
          }}
        ></div>
      </div>
      <div
        className="rectangle"
        style={{
          height: "5vh",
          width: "10vh",
          backgroundColor: "purple",
          display: "inline-block",
        }}
      ></div>
      <div
        className="Circle"
        style={{
          height: "5vh",
          width: "5vh",
          backgroundColor: "green",
          borderRadius: "50%",
          display: "inline-block",
        }}
      ></div>
      <div
        className="rectangle"
        style={{
          height: "5vh",
          width: "10vh",
          backgroundColor: "yellow",
          display: "inline-block",
        }}
      ></div>
    </div>
  );
    
  
  
} 