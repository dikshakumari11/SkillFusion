import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import socketService from '../services/socketService';

const Chat = () => {
    const { user } = useAuth();
    const [rooms, setRooms] = useState([]);
    const [activeRoom, setActiveRoom] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (user?.userId) {
            socketService.connect(user.userId);

            // Listen for new messages
            socketService.onMessage((message) => {
                setMessages(prev => [...prev, message]);
            });

            // Mock rooms for demo
            setRooms([
                { id: 'room1', name: 'Alice Johnson', lastMessage: 'See you tomorrow!' },
                { id: 'room2', name: 'Bob Smith', lastMessage: 'Thanks for the session' },
                { id: 'room3', name: 'Carol Davis', lastMessage: 'Looking forward to learning Python' }
            ]);
        }

        return () => {
            socketService.disconnect();
        };
    }, [user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const selectRoom = (room) => {
        if (activeRoom) {
            socketService.leaveRoom(activeRoom.id);
        }
        setActiveRoom(room);
        socketService.joinRoom(room.id);

        // Mock messages for demo
        setMessages([
            { id: 1, senderId: room.id, text: 'Hey! Ready for our session?', timestamp: new Date() },
            { id: 2, senderId: user.userId, text: 'Yes, looking forward to it!', timestamp: new Date() }
        ]);
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeRoom) return;

        const message = {
            id: Date.now(),
            senderId: user.userId,
            text: newMessage,
            timestamp: new Date()
        };

        socketService.sendMessage(activeRoom.id, message);
        setMessages(prev => [...prev, message]);
        setNewMessage('');
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="glass-card mb-6">
                    <h1 className="text-4xl font-bold gradient-text">Messages</h1>
                </div>

                <div className="card h-[600px] flex overflow-hidden">
                    {/* Rooms List */}
                    <div className="w-1/3 border-r border-gray-200 overflow-y-auto">
                        <div className="p-4 border-b border-gray-200">
                            <h3 className="font-bold text-lg">Conversations</h3>
                        </div>
                        <div>
                            {rooms.map(room => (
                                <div
                                    key={room.id}
                                    onClick={() => selectRoom(room)}
                                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition ${activeRoom?.id === room.id ? 'bg-blue-50' : ''
                                        }`}
                                >
                                    <div className="font-semibold">{room.name}</div>
                                    <div className="text-sm text-gray-600 truncate">{room.lastMessage}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 flex flex-col">
                        {activeRoom ? (
                            <>
                                {/* Chat Header */}
                                <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                                    <h3 className="font-bold text-lg">{activeRoom.name}</h3>
                                    <p className="text-sm text-gray-600">Online</p>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {messages.map(msg => (
                                        <div
                                            key={msg.id}
                                            className={`flex ${msg.senderId === user.userId ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-xs px-4 py-2 rounded-2xl ${msg.senderId === user.userId
                                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                                        : 'bg-gray-200 text-gray-800'
                                                    }`}
                                            >
                                                <p>{msg.text}</p>
                                                <p className="text-xs mt-1 opacity-70">
                                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Message Input */}
                                <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            className="input-field flex-1"
                                            placeholder="Type a message..."
                                        />
                                        <button type="submit" className="btn-primary">
                                            Send
                                        </button>
                                    </div>
                                </form>
                            </>
                        ) : (
                            <div className="flex-1 flex items-center justify-center text-gray-400">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">💬</div>
                                    <p className="text-xl">Select a conversation to start chatting</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
