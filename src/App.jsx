import React, { useState } from "react";
import styles from "./App.module.scss";
import Header from "./Components/Header";
import HeroSlider from "./Components/HeroSlider";
import CategoryGrid from "./Components/CategoryGrid";
import Footer from "./Components/Footer";
import GameCardsContainer from "./Components/GameCardsContainer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  //   Setting the Dark/Light class based on darkMode State
  const themeClass = darkMode ? styles.dark : styles.light;

  return (
    <div className={`${styles.app} ${themeClass}`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <HeroSlider />
      <CategoryGrid />
      <GameCardsContainer />
      <Footer />
    </div>
  );
}

export default App;
