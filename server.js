// server.js (Node.js + MongoDB Example)
// Note: This requires 'express' and 'mongoose' to be installed (`npm install express mongoose`)

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// 1. Database Connection to MongoDB
const MONGO_URI = 'mongodb://localhost:27017/support_tickets';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('Successfully connected to MongoDB.'))
    .catch(err => console.error('MongoDB connection error:', err));

// 2. Define a Mongoose Schema and Model for Tickets
const ticketSchema = new mongoose.Schema({
    ticketId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, default: 'Open' }
}, { timestamps: true });

const Ticket = mongoose.model('Ticket', ticketSchema);

// 3. Simple API Routes

// Create a new ticket
app.post('/api/tickets', async (req, res) => {
    try {
        const newTicket = new Ticket({
            ticketId: 'TKT-' + Math.floor(Math.random() * 1000000),
            name: req.body.name,
            email: req.body.email,
            title: req.body.title,
            description: req.body.description
        });
        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all tickets
app.get('/api/tickets', async (req, res) => {
    try {
        const tickets = await Ticket.find().sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update ticket status to Resolved
app.put('/api/tickets/:id/resolve', async (req, res) => {
    try {
        const updatedTicket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { status: 'Resolved' },
            { new: true }
        );
        res.json(updatedTicket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a ticket
app.delete('/api/tickets/:id', async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ticket deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
