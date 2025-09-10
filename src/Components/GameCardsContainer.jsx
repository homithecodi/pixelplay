import React from "react";
import styles from "./GameCardsContainer.module.scss";
import GameCard from "./GameCard";

function GameCardsContainer() {
  return (
    <div className={styles.test}>
      <GameCard />
      <GameCard />
      <GameCard />
      <GameCard />
      <GameCard />
      <GameCard />
    </div>
  );
}

export default GameCardsContainer;
