import React, { useState, useEffect } from 'react';
import { Button, Table, Modal, Form, Badge } from 'react-bootstrap';
import { FaPlus, FaEdit, FaTrash, FaBan, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  // Fetch announcements from the backend on component mount
  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/announcements');
        setAnnouncements(response.data);
      } catch (error) {
        console.error('Error fetching announcements:', error);
        alert('Failed to fetch announcements. Please try again later.');
      }
    };

    fetchAnnouncements();
  }, []);

  const openModal = (announcement = null) => {
    setEditing(announcement);
    setNewTitle(announcement?.title || '');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!newTitle.trim()) return;

    if (editing) {
      // Update existing announcement
      try {
        const updatedAnnouncement = await axios.put(`http://localhost:5000/api/announcements/${editing.id}`, {
          title: newTitle,
        });
        setAnnouncements(announcements.map(a => a.id === editing.id ? updatedAnnouncement.data : a));
      } catch (error) {
        console.error('Error updating announcement:', error);
        alert('Failed to update announcement.');
      }
    } else {
      // Add new announcement
      try {
        const response = await axios.post('http://localhost:5000/api/announcements', { title: newTitle });
        setAnnouncements([response.data, ...announcements]);
      } catch (error) {
        console.error('Error creating announcement:', error);
        alert('Failed to create announcement.');
      }
    }

    setShowModal(false);
    setEditing(null);
    setNewTitle('');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      try {
        await axios.delete(`http://localhost:5000/api/announcements/${id}`);
        setAnnouncements(announcements.filter(a => a.id !== id));
      } catch (error) {
        console.error('Error deleting announcement:', error);
        alert('Failed to delete announcement.');
      }
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      const updatedAnnouncement = announcements.find(a => a.id === id);
      const newStatus = updatedAnnouncement.status === 'active' ? 'blocked' : 'active';
      await axios.put(`http://localhost:5000/api/announcements/${id}`, { status: newStatus });
      setAnnouncements(announcements.map(a =>
        a.id === id ? { ...a, status: newStatus } : a
      ));
    } catch (error) {
      console.error('Error updating announcement status:', error);
      alert('Failed to update status.');
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-success">Announcements</h4>
        
      </div>

      <Table striped bordered hover responsive>
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {announcements.map((ann, index) => (
            <tr key={ann.id}>
              <td>{index + 1}</td>
              <td>{ann.title}</td>
              <td>
                <Badge bg={ann.status === 'active' ? 'success' : 'secondary'}>
                  {ann.status}
                </Badge>
              </td>
              {/* <td>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => openModal(ann)}
                  className="me-2"
                >
                  <FaEdit />
                </Button>
                <Button
                  variant={ann.status === 'active' ? 'outline-warning' : 'outline-success'}
                  size="sm"
                  onClick={() => handleToggleStatus(ann.id)}
                  className="me-2"
                >
                  {ann.status === 'active' ? <FaBan /> : <FaCheckCircle />}
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(ann.id)}
                >
                  <FaTrash />
                </Button>
              </td> */}
              <td>{new Date(ann.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal for add/edit */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Announcement' : 'Add Announcement'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Announcement Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter announcement title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleSave}>
            {editing ? 'Update' : 'Add'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Announcement;
