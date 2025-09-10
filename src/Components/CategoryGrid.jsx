import React from "react";
import styles from "./CategoryGrid.module.scss";

function CategoryGrid() {
  return (
    <div className={styles.category_grid}>
      <div className="">RPG</div>
      <div className="">FPS</div>
      <div className="">Action</div>
      <div className="">Strategy</div>
    </div>
  );
}

export default CategoryGrid;
