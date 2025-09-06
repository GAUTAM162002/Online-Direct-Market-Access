import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Form } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus, FaBan, FaCheck } from 'react-icons/fa';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    description: '',
    unit: 'Kg',
    status: 'Active',
  });

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openModal = (product = null) => {
    if (product) {
      setForm(product);
      setEditId(product._id);
    } else {
      setForm({
        name: '',
        category: '',
        price: '',
        quantity: '',
        description: '',
        unit: 'Kg',
        status: 'Active',
      });
      setEditId(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm({
      name: '',
      category: '',
      price: '',
      quantity: '',
      description: '',
      addedBy:'user',
      unit: 'Kg',
      status: 'Active',
    });
    setEditId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/products/${editId}`, form);
      } else {
        await axios.post('http://localhost:5000/api/products', form);
      }
      fetchProducts();
      closeModal();
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const toggleBlock = async (product) => {
    try {
      const updated = { ...product, status: product.status === 'Active' ? 'Blocked' : 'Active' };
      await axios.put(`http://localhost:5000/api/products/${product._id}`, updated);
      fetchProducts();
    } catch (err) {
      console.error('Error toggling status:', err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-success mb-4">Product Management</h2>
      {/* <Button variant="success" onClick={() => openModal()} className="mb-3">
        <FaPlus className="me-2" /> Add Product
      </Button> */}

      <Table bordered hover responsive>
        <thead className="table-success">
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price (₹)</th>
            <th>Quantity</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>{product.quantity}</td>
              <td>{product.description}</td>
              <td>{product.status}</td>
              <td>
                <Button variant="info" size="sm" className="me-2" onClick={() => openModal(product)}>
                  <FaEdit />
                </Button>
                {/* <Button variant="danger" size="sm" className="me-2" onClick={() => handleDelete(product._id)}>
                  <FaTrash />
                </Button> */}
                <Button
                  variant={product.status === 'Blocked' ? 'secondary' : 'warning'}
                  size="sm"
                  onClick={() => toggleBlock(product)}
                >
                  {product.status === 'Blocked' ? <FaCheck /> : <FaBan />}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={closeModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? 'Edit Product' : 'Add Product'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control name="name" value={form.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control name="category" value={form.category} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" name="price" value={form.price} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Quantity</Form.Label>
              <Form.Control type="number" name="quantity" value={form.quantity} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" name="description" value={form.description} onChange={handleChange} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmit}>
            {editId ? 'Update' : 'Add'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ProductManagement;
