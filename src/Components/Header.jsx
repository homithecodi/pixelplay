import React from "react";
import DarkMode from "../Components/Darkmode";
import styles from "./Header.module.scss";

function Header({ darkMode, setDarkMode }) {
  return (
    <div className={styles.header}>
      <div className="">PixelPlay</div>
      <div className="">Search</div>
      <DarkMode darkMode={darkMode} setDarkMode={setDarkMode} />
      <div className="">Categories</div>
      <div className="">About</div>
    </div>
  );
}

export default Header;
