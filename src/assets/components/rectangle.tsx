import React from "react";

export default function rectangle() {
  return (
    <div>
      
        
      <div
        className="circle"
        style={{
          height: "10vh",
          width: "10VH",
          backgroundColor: "blue",
          borderRadius: "50%",
          display: "inline-block",
        }}
      ></div>
      <div
        className="rectangle"
        style={{
          height: "10vh",
          width: "20vh",
          backgroundColor: "red",
          display: "inline-block",
        }}
      ></div>
      <div
        className="circle"
        style={{
          height: "10vh",
          width: "10VH",
          backgroundColor: "blue",
          borderRadius: "50%",
          display: "inline-block",
        }}
      ></div>
    </div>
  );
}
