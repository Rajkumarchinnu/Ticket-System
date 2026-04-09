// react.js / TicketSystem.jsx (React Component Example)
// A simple React component demonstrating the equivalent frontend logic using the same CSS

import React, { useState, useEffect } from 'react';
import './style.css'; // Assuming you use the same structure and copy standard CSS

const TicketSystem = () => {
    const [tickets, setTickets] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        title: '',
        description: ''
    });

    // Load from localStorage on mount
    useEffect(() => {
        const savedTickets = JSON.parse(localStorage.getItem('react-tickets')) || [];
        setTickets(savedTickets);
    }, []);

    // Save to localStorage whenever tickets change
    useEffect(() => {
        localStorage.setItem('react-tickets', JSON.stringify(tickets));
    }, [tickets]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newTicket = {
            id: 'TKT-' + Math.floor(Math.random() * 1000000),
            ...formData,
            status: 'Open'
        };
        setTickets([...tickets, newTicket]);
        setFormData({ name: '', email: '', title: '', description: '' }); // Reset form
    };

    const resolveTicket = (id) => {
        setTickets(tickets.map(ticket =>
            ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket
        ));
    };

    const deleteTicket = (id) => {
        setTickets(tickets.filter(ticket => ticket.id !== id));
    };

    return (
        <div className="container">
            <h1>Support Ticket System (React)</h1>

            <div className="form-section">
                <h2>Create a New Ticket</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name:</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email:</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Issue Title:</label>
                        <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
                    </div>
                    <div className="form-group">
                        <label>Issue Description:</label>
                        <textarea name="description" rows="4" value={formData.description} onChange={handleInputChange} required></textarea>
                    </div>
                    <button type="submit" className="btn-submit">Submit Ticket</button>
                </form>
            </div>

            <div className="list-section">
                <h2>Ticket List</h2>
                <div>
                    {tickets.length === 0 ? (
                        <p>No tickets available.</p>
                    ) : (
                        tickets.map(ticket => (
                            <div key={ticket.id} className={`ticket-card ${ticket.status === 'Resolved' ? 'resolved' : ''}`}>
                                <h3>{ticket.title} <span className="status-badge">{ticket.status}</span></h3>
                                <p><strong>Ticket ID:</strong> {ticket.id}</p>
                                <p><strong>Name:</strong> {ticket.name}</p>
                                <p><strong>Email:</strong> {ticket.email}</p>
                                <p><strong>Description:</strong> {ticket.description}</p>
                                <div className="ticket-actions">
                                    {ticket.status === 'Open' && (
                                        <button className="btn-resolve" onClick={() => resolveTicket(ticket.id)}>Mark as Resolved</button>
                                    )}
                                    <button className="btn-delete" onClick={() => deleteTicket(ticket.id)}>Delete Ticket</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default TicketSystem;
