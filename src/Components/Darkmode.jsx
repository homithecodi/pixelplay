import React from "react";

function DarkMode({ darkMode, setDarkMode }) {
  return (
    <button onClick={() => setDarkMode(!darkMode)}>
      {`${darkMode ? "DARK" : "LIGHT"}`}
    </button>
  );
}

export default DarkMode;
