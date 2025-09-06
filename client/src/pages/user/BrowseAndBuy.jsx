import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Row, Col, Form, Modal } from 'react-bootstrap';

const BrowseAndBuy = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [category, setCategory] = useState('All');
  const [orderQty, setOrderQty] = useState(1);
  const [address, setAddress] = useState('');

  // Replace this with real logged-in user ID (e.g., from auth context or localStorage)
  const buyerId = localStorage.getItem('userId') // e.g., localStorage.getItem("userId")

  // Fetch products dynamically from the API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products'); // Adjust the URL as per your API
        if (response.status === 200) {
          setProducts(response.data); // Store fetched products in state
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
        alert('Failed to fetch products. Please try again.');
      }
    };
    fetchProducts();
  }, []);

  const handleBuyClick = (product) => {
    setSelectedProduct(product);
    setOrderQty(1);
    setAddress('');
    setShowModal(true);
  };

  const handlePlaceOrder = async () => {
    if (!buyerId) {
      alert('You must be logged in to place an order.');
      return;
    }

    if (orderQty < 1 || orderQty > selectedProduct.availableQty) {
      alert('Invalid quantity');
      return;
    }

    if (!address.trim()) {
      alert('Please enter a delivery address.');
      return;
    }

    try {
      const orderData = {
        buyerId,
        product: selectedProduct.name,
        quantity: orderQty,
        total: orderQty * selectedProduct.price,
        address,
      };

      const response = await axios.post('http://localhost:5000/api/orders/add', orderData);

      if (response.status === 201) {
        alert(`Order placed for ${orderQty} kg of ${selectedProduct.name} successfully!`);
        setShowModal(false);
      }
    } catch (error) {
      console.error('Order placement failed:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  const filteredProducts =
    category === 'All' ? products : products.filter((p) => p.category === category);

  return (
    <div className="container mt-4">
      <h3 className="text-success mb-3">Browse & Buy Products</h3>

      <Form.Select
        className="mb-4 w-25"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Grains">Grains</option>
        <option value="Fruits">Fruits</option>
        <option value="Vegetables">Vegetables</option>
      </Form.Select>

      <Row>
        {filteredProducts.map((product) => (
          <Col md={4} key={product._id} className="mb-4">
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  Category: {product.category}
                </Card.Subtitle>
                <Card.Text>
                  <strong>Price:</strong> ₹{product.price}/kg<br />
                  <strong>Available:</strong> {product.availableQty} kg<br />
                  <strong>Farmer:</strong> {product.farmer}
                </Card.Text>
                <Button variant="success" onClick={() => handleBuyClick(product)}>
                  Buy Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Buy Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Buy {selectedProduct?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Price:</strong> ₹{selectedProduct?.price}/kg</p>
          <p><strong>Available:</strong> {selectedProduct?.availableQty} kg</p>
          <Form.Group>
            <Form.Label>Enter quantity to order (kg)</Form.Label>
            <Form.Control
              type="number"
              min={1}
              max={selectedProduct?.availableQty}
              value={orderQty}
              onChange={(e) => setOrderQty(Number(e.target.value))}
            />
          </Form.Group>
          <Form.Group className="mt-3">
            <Form.Label>Delivery Address</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handlePlaceOrder}>
            Place Order
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default BrowseAndBuy;
