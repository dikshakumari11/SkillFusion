import io from 'socket.io-client';
import { CHAT_SERVICE_URL } from '../utils/constants';

class SocketService {
    constructor() {
        this.socket = null;
    }

    connect(userId) {
        if (!this.socket) {
            this.socket = io(CHAT_SERVICE_URL, {
                query: { userId }
            });

            this.socket.on('connect', () => {
                console.log('✅ Connected to chat service');
            });

            this.socket.on('disconnect', () => {
                console.log('❌ Disconnected from chat service');
            });
        }
        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    joinRoom(roomId) {
        if (this.socket) {
            this.socket.emit('join-room', roomId);
        }
    }

    leaveRoom(roomId) {
        if (this.socket) {
            this.socket.emit('leave-room', roomId);
        }
    }

    sendMessage(roomId, message) {
        if (this.socket) {
            this.socket.emit('send-message', { roomId, message });
        }
    }

    onMessage(callback) {
        if (this.socket) {
            this.socket.on('new-message', callback);
        }
    }

    onNotification(callback) {
        if (this.socket) {
            this.socket.on('notification', callback);
        }
    }
}

export default new SocketService();
