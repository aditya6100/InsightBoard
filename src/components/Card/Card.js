import React from 'react';
import styles from './Card.module.css';

const Card = ({ title, value, change }) => {
  const isPositive = change && change.startsWith('+');
  const changeColor = isPositive ? styles.positive : styles.negative;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.value}>{value}</p>
      {change && <p className={`${styles.change} ${changeColor}`}>{change}</p>}
    </div>
  );
};

export default Card;
