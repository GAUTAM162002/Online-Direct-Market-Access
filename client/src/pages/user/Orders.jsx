import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Badge } from 'react-bootstrap';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Fetch orders on component mount
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const buyerId = localStorage.getItem('userId'); // Assuming userId is stored in localStorage
        if (!buyerId) {
          alert('You must be logged in to view orders.');
          return;
        }

        const response = await axios.get(`http://localhost:5000/api/orders/${buyerId}`); // Fetch orders for logged-in user
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        alert('Failed to fetch orders. Please try again later.');
      }
    };

    fetchOrders();
  }, []);

  const handleView = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updatedOrder = { status: newStatus };
      const response = await axios.put(`http://localhost:5000/api/orders/${id}`, updatedOrder);

      if (response.status === 200) {
        const updatedOrders = orders.map((order) =>
          order.id === id ? { ...order, status: newStatus } : order
        );
        setOrders(updatedOrders);
        setShowModal(false);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status. Please try again later.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        const response = await axios.delete(`http://localhost:5000/api/orders/${id}`);
        if (response.status === 200) {
          setOrders(orders.filter(order => order.id !== id));
        }
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Failed to delete order. Please try again later.');
      }
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Approved': return 'info';
      case 'Delivered': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="text-success mb-3">Order Management</h3>

      <Table striped bordered hover>
        <thead className="table-success">
          <tr>
            <th>Order ID</th>
            <th>Buyer</th>
            <th>Product</th>
            <th>Quantity (kg)</th>
            <th>Amount (₹)</th>
            <th>Status</th>
            <th>Date</th>
          
          </tr>
        </thead>
        <tbody>
  {orders.map(order => (
    <tr key={order._id}>
      <td>#ORD{order._id}</td>
      <td>{order.buyer.name} ({order.buyer.email})</td>
      <td>{order.product}</td>
      <td>{order.quantity}</td>
      <td>{order.total}</td>
      <td>{order.status}</td>
      <td>{order.createdAt}</td>
      
    </tr>
  ))}
</tbody>

      </Table>

      
    </div>
  );
};

export default Orders;
