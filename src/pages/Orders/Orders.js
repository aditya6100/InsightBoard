import React, { useState } from 'react';
import Table from '../../components/Table/Table';
import Badge from '../../components/Badge/Badge';
import ordersData from '../../data/orders.json';
import styles from './Orders.module.css';

const Orders = () => {
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
    setCurrentPage(1);
  };

  const filteredOrders = ordersData.filter((order) =>
    filter ? order.status === filter : true
  );

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ordersPerPage,
    currentPage * ordersPerPage
  );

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
      <td>
        <Badge text={row.status} type={row.status} />
      </td>
    </>
  );

  return (
    <div>
      <h1>Orders</h1>
      <div className={styles.controls}>
        <select value={filter} onChange={handleFilterChange} className={styles.filterSelect}>
          <option value="">All Statuses</option>
          <option value="Shipped">Shipped</option>
          <option value="Pending">Pending</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      <Table columns={columns} data={paginatedOrders} renderRow={renderRow} />
      <div className={styles.pagination}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Orders;
