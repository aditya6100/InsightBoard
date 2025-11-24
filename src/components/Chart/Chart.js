import React from 'react';
import styles from './Chart.module.css';

const Chart = ({ title, type }) => {
  // This is a dummy chart component.
  // In a real application, you would use a charting library like Chart.js or D3.
  const ChartContent = () => {
    if (type === 'line') {
      return <div className={styles.lineChart}>Line Chart Placeholder</div>;
    }
    if (type === 'bar') {
      return <div className={styles.barChart}>Bar Chart Placeholder</div>;
    }
    return null;
  };

  return (
    <div className={styles.chart}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.chartContainer}>
        <ChartContent />
      </div>
    </div>
  );
};

export default Chart;
