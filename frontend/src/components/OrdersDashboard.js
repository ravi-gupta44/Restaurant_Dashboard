import React, { useState, useEffect } from 'react';
import { orderAPI } from '../utils/api';
import Toast from './Toast';

function OrdersDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, currentPage]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
      };
      if (statusFilter) {
        params.status = statusFilter;
      }

      const response = await orderAPI.getAll(params);
      setOrders(response.data.data);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching orders:', error);
      showToast('Error fetching orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      showToast('Order status updated successfully', 'success');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      showToast('Error updating order status', 'error');
    }
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getStatusClass = (status) => {
    const statusMap = {
      Pending: 'status-pending',
      Preparing: 'status-preparing',
      Ready: 'status-ready',
      Delivered: 'status-delivered',
      Cancelled: 'status-cancelled',
    };
    return statusMap[status] || '';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">
          <span>📦</span> Orders Dashboard
        </h2>
        <p className="page-subtitle">Manage and track customer orders</p>
      </div>

      <div className="controls-section">
        <div className="filter-group">
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Preparing">Preparing</option>
            <option value="Ready">Ready</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <p className="empty-state-text">No orders found</p>
        </div>
      ) : (
        <>
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Table</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <React.Fragment key={order._id}>
                    <tr>
                      <td>
                        <strong>{order.orderNumber}</strong>
                      </td>
                      <td>{order.customerName}</td>
                      <td>Table {order.tableNumber}</td>
                      <td>{order.items.length} items</td>
                      <td>
                        <strong>₹{order.totalAmount}</strong>
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{formatDate(order.createdAt)}</td>
                      <td>
                        <select
                          className="filter-select"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          style={{ minWidth: '120px', fontSize: '0.875rem', padding: '0.5rem' }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Ready">Ready</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <button
                          className="btn btn-small btn-secondary"
                          onClick={() => toggleOrderDetails(order._id)}
                          style={{ marginLeft: '0.5rem', padding: '0.5rem 1rem' }}
                        >
                          {expandedOrder === order._id ? '▲ Hide' : '▼ Details'}
                        </button>
                      </td>
                    </tr>
                    {expandedOrder === order._id && (
                      <tr>
                        <td colSpan="8">
                          <div className="order-details">
                            <h3 style={{ marginBottom: '1rem', color: '#2d3748' }}>
                              Order Details
                            </h3>
                            <ul className="order-items-list">
                              {order.items.map((item, index) => (
                                <li key={index} className="order-item">
                                  <div>
                                    <strong>
                                      {item.menuItem?.name || 'Item not found'}
                                    </strong>
                                    <br />
                                    <small style={{ color: '#718096' }}>
                                      {item.menuItem?.category}
                                    </small>
                                  </div>
                                  <div style={{ textAlign: 'right' }}>
                                    <div>Qty: {item.quantity}</div>
                                    <div>
                                      <strong>₹{item.price * item.quantity}</strong>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                            <div className="order-total">Total: ₹{order.totalAmount}</div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        </>
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default OrdersDashboard;