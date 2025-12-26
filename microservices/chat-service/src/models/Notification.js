import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
    userId: {
        type: Number,
        required: true,
        index: true
    },
    type: {
        type: String,
        enum: ['MESSAGE', 'SESSION', 'FEEDBACK', 'REWARD'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    link: String,
    read: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
