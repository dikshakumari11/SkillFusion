import Peer from 'simple-peer';

class WebRTCService {
    constructor() {
        this.peer = null;
        this.localStream = null;
    }

    async initializeMedia() {
        try {
            this.localStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });
            return this.localStream;
        } catch (error) {
            console.error('Error accessing media devices:', error);
            throw error;
        }
    }

    createPeer(initiator, stream, onSignal, onStream, onClose) {
        this.peer = new Peer({
            initiator,
            trickle: false,
            stream
        });

        this.peer.on('signal', onSignal);
        this.peer.on('stream', onStream);
        this.peer.on('close', onClose);
        this.peer.on('error', (err) => console.error('Peer error:', err));

        return this.peer;
    }

    signal(signalData) {
        if (this.peer) {
            this.peer.signal(signalData);
        }
    }

    toggleVideo() {
        if (this.localStream) {
            const videoTrack = this.localStream.getVideoTracks()[0];
            videoTrack.enabled = !videoTrack.enabled;
            return videoTrack.enabled;
        }
        return false;
    }

    toggleAudio() {
        if (this.localStream) {
            const audioTrack = this.localStream.getAudioTracks()[0];
            audioTrack.enabled = !audioTrack.enabled;
            return audioTrack.enabled;
        }
        return false;
    }

    endCall() {
        if (this.peer) {
            this.peer.destroy();
            this.peer = null;
        }
        if (this.localStream) {
            this.localStream.getTracks().forEach(track => track.stop());
            this.localStream = null;
        }
    }
}

export default new WebRTCService();
