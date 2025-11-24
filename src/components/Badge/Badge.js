import React from 'react';
import styles from './Badge.module.css';

const Badge = ({ text, type }) => {
  const badgeStyle = styles[type] || styles.default;
  return <span className={`${styles.badge} ${badgeStyle}`}>{text}</span>;
};

export default Badge;
