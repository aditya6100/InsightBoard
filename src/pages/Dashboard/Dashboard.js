import React from 'react';
import Card from '../../components/Card/Card';
import Chart from '../../components/Chart/Chart';
import Table from '../../components/Table/Table';
import kpiData from '../../data/kpis.json';
import ordersData from '../../data/orders.json';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const recentOrders = ordersData.slice(0, 5);
  const columns = [
    { header: 'Order ID', key: 'orderId' },
    { header: 'Customer', key: 'customer' },
    { header: 'Date', key: 'date' },
    { header: 'Total', key: 'total' },
    { header: 'Status', key: 'status' },
  ];

  const renderRow = (row) => (
    <>
      <td>{row.orderId}</td>
      <td>{row.customer}</td>
      <td>{new Date(row.date).toLocaleDateString()}</td>
      <td>${row.total.toFixed(2)}</td>
      <td>{row.status}</td>
    </>
  );

  return (
    <div>
      <h1>Dashboard</h1>
      <div className={styles.kpiGrid}>
        {kpiData.map((kpi, index) => (
          <Card key={index} title={kpi.title} value={kpi.value} change={kpi.change} />
        ))}
      </div>
      <div className={styles.chartsContainer}>
        <Chart title="Revenue Over Time" type="line" />
        <Chart title="Sales by Category" type="bar" />
      </div>
      <div>
        <h2>Recent Activity</h2>
        <Table columns={columns} data={recentOrders} renderRow={renderRow} />
      </div>
    </div>
  );
};

export default Dashboard;
