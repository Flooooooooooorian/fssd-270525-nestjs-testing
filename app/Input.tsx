"use client";
import React from "react";

export default function Input() {
  const [value, setValue] = React.useState("");
  return (
    <>
      <input
        type="text"
        data-testid="text-input"
        placeholder="Text Placeholder"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p data-testid="text-output">{value}</p>
    </>
  );
}
