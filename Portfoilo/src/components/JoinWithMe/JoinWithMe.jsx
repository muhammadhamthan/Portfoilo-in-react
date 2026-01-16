import React, { useState } from 'react';
import './JoinWithMe.css';

const JoinWithMe = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Send data to backend
    try {
      const response = await fetch('http://localhost:3001/api/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (response.ok && result.success) {
        alert(result.message);
        onClose();
      } else {
        alert(result.message || 'Failed to submit form.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form.');
    }
  };

  return (
    <div className="join-modal-overlay">
        <div className="join-modal">
            <button className="join-close-btn" onClick={onClose}>×</button>
            <h2>Join with Me</h2>
            <form onSubmit={handleSubmit}>
            <div className="join-form-group">
                <label htmlFor="name">Name</label>
                <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                />
            </div>
            <div className="join-form-group">
                <label htmlFor="email">Email</label>
                <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                />
            </div>
            <div className="join-form-group">
                <label htmlFor="contact">Contact Number</label>
                <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit" className="join-submit-btn">Send</button>
            </form>
        </div>
    </div>
    );
};

export default JoinWithMe;