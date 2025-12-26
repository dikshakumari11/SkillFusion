import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import webrtcService from '../services/webrtcService';

const VideoCall = () => {
    const { sessionId } = useParams();
    const [localStream, setLocalStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const [isVideoOn, setIsVideoOn] = useState(true);
    const [isAudioOn, setIsAudioOn] = useState(true);
    const [callActive, setCallActive] = useState(false);

    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);

    useEffect(() => {
        initializeMedia();
        return () => {
            webrtcService.endCall();
        };
    }, []);

    const initializeMedia = async () => {
        try {
            const stream = await webrtcService.initializeMedia();
            setLocalStream(stream);
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = stream;
            }
        } catch (error) {
            console.error('Error initializing media:', error);
            alert('Could not access camera/microphone. Please check permissions.');
        }
    };

    const startCall = () => {
        if (!localStream) return;

        webrtcService.createPeer(
            true,
            localStream,
            (signal) => {
                // In production, send signal to other peer via Socket.io
                console.log('Signal data:', signal);
            },
            (stream) => {
                setRemoteStream(stream);
                if (remoteVideoRef.current) {
                    remoteVideoRef.current.srcObject = stream;
                }
            },
            () => {
                setCallActive(false);
                setRemoteStream(null);
            }
        );

        setCallActive(true);
    };

    const endCall = () => {
        webrtcService.endCall();
        setCallActive(false);
        setRemoteStream(null);
    };

    const toggleVideo = () => {
        const newState = webrtcService.toggleVideo();
        setIsVideoOn(newState);
    };

    const toggleAudio = () => {
        const newState = webrtcService.toggleAudio();
        setIsAudioOn(newState);
    };

    return (
        <div className="min-h-screen bg-gray-900">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <div className="text-center mb-6">
                    <h1 className="text-3xl font-bold text-white mb-2">Video Session</h1>
                    <p className="text-gray-400">Session ID: {sessionId}</p>
                </div>

                {/* Video Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Remote Video (larger) */}
                    <div className="relative bg-gray-800 rounded-2xl overflow-hidden aspect-video">
                        {remoteStream ? (
                            <video
                                ref={remoteVideoRef}
                                autoPlay
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-gray-400">
                                    <div className="text-6xl mb-4">👤</div>
                                    <p className="text-xl">Waiting for peer...</p>
                                </div>
                            </div>
                        )}
                        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg">
                            Remote
                        </div>
                    </div>

                    {/* Local Video */}
                    <div className="relative bg-gray-800 rounded-2xl overflow-hidden aspect-video">
                        <video
                            ref={localVideoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg">
                            You
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-4">
                    {!callActive ? (
                        <button
                            onClick={startCall}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg"
                        >
                            Start Call
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={toggleVideo}
                                className={`${isVideoOn ? 'bg-blue-600' : 'bg-red-600'} hover:opacity-90 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-2xl`}
                            >
                                {isVideoOn ? '📹' : '📹❌'}
                            </button>
                            <button
                                onClick={toggleAudio}
                                className={`${isAudioOn ? 'bg-blue-600' : 'bg-red-600'} hover:opacity-90 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center text-2xl`}
                            >
                                {isAudioOn ? '🎤' : '🎤❌'}
                            </button>
                            <button
                                onClick={endCall}
                                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold shadow-lg"
                            >
                                End Call
                            </button>
                        </>
                    )}
                </div>

                {/* Instructions */}
                <div className="mt-8 max-w-2xl mx-auto card">
                    <h3 className="text-lg font-bold mb-3">Session Information</h3>
                    <ul className="space-y-2 text-gray-600">
                        <li>✅ Your camera and microphone are {localStream ? 'ready' : 'initializing...'}</li>
                        <li>✅ Click "Start Call" to begin the video session</li>
                        <li>✅ Use controls to toggle video and audio</li>
                        <li>✅ Share the session link with your peer</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default VideoCall;
