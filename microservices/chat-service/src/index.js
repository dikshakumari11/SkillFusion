import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import Message from './models/Message.js';
import Notification from './models/Notification.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
        methods: ['GET', 'POST']
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// REST API Routes
app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'Chat Microservice' });
});

app.get('/api/messages/:roomId', async (req, res) => {
    try {
        const messages = await Message.find({ roomId: req.params.roomId })
            .sort({ timestamp: 1 })
            .limit(100);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/notifications/:userId', async (req, res) => {
    try {
        const notifications = await Notification.find({ userId: req.params.userId })
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/notifications/:id/read', async (req, res) => {
    try {
        await Notification.findByIdAndUpdate(req.params.id, { read: true });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Socket.IO WebSocket Events
io.on('connection', (socket) => {
    console.log(`✅ Client connected: ${socket.id}`);

    // Join a room
    socket.on('join-room', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);
    });

    // Leave a room
    socket.on('leave-room', (roomId) => {
        socket.leave(roomId);
        console.log(`User ${socket.id} left room ${roomId}`);
    });

    // Send message
    socket.on('send-message', async (data) => {
        try {
            const { roomId, message } = data;

            // Save message to database
            const newMessage = new Message({
                roomId,
                senderId: message.senderId,
                senderName: message.senderName || 'Unknown',
                message: message.text,
                timestamp: new Date()
            });

            await newMessage.save();

            // Broadcast to room
            io.to(roomId).emit('new-message', {
                id: newMessage._id,
                senderId: newMessage.senderId,
                senderName: newMessage.senderName,
                text: newMessage.message,
                timestamp: newMessage.timestamp
            });

            console.log(`Message sent in room ${roomId}`);
        } catch (error) {
            console.error('Error sending message:', error);
            socket.emit('error', { message: 'Failed to send message' });
        }
    });

    // Send notification
    socket.on('send-notification', async (data) => {
        try {
            const notification = new Notification(data);
            await notification.save();

            // Emit to specific user
            io.emit(`notification-${data.userId}`, notification);

            console.log(`Notification sent to user ${data.userId}`);
        } catch (error) {
            console.error('Error sending notification:', error);
        }
    });

    // Typing indicator
    socket.on('typing', (data) => {
        socket.to(data.roomId).emit('user-typing', {
            userId: data.userId,
            userName: data.userName
        });
    });

    // Disconnect
    socket.on('disconnect', () => {
        console.log(`❌ Client disconnected: ${socket.id}`);
    });
});

// Start server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
    console.log(`🚀 Chat Service running on port ${PORT}`);
    console.log(`📡 WebSocket server ready for connections`);
});
