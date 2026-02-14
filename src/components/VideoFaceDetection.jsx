import { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import './VideoFaceDetection.css';

const VideoFaceDetection = ({ onEmotionDetected }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const [isDetecting, setIsDetecting] = useState(false);
    const [status, setStatus] = useState('Initializing...');
    const [cameraError, setCameraError] = useState(null);
    const detectionIntervalRef = useRef(null);

    useEffect(() => {
        loadModels();
        return () => {
            stopDetection();
            stopCamera();
        };
    }, []);

    const loadModels = async () => {
        try {
            setStatus('Loading AI models...');
            const MODEL_URL = '/models';

            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
            ]);

            setIsModelLoaded(true);
            setStatus('Models loaded! Ready to scan.');
        } catch (error) {
            console.error('Error loading models:', error);
            setStatus('Error loading models. Please refresh the page.');
        }
    };

    const startCamera = async () => {
        try {
            setStatus('Requesting camera access...');
            setCameraError(null);

            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: 'user'
                }
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.onloadedmetadata = () => {
                    videoRef.current.play();
                    setStatus('Camera ready!');
                };
            }
        } catch (error) {
            console.error('Error accessing camera:', error);
            setCameraError('Unable to access camera. Please grant camera permissions.');
            setStatus('Camera access denied');
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    };

    const startDetection = async () => {
        if (!isModelLoaded) {
            setStatus('Models not loaded yet. Please wait...');
            return;
        }

        await startCamera();
        setIsDetecting(true);
        setStatus('Scanning your mood...');

        // Run detection every 2 seconds
        detectionIntervalRef.current = setInterval(async () => {
            await detectEmotion();
        }, 2000);
    };

    const stopDetection = () => {
        setIsDetecting(false);
        if (detectionIntervalRef.current) {
            clearInterval(detectionIntervalRef.current);
            detectionIntervalRef.current = null;
        }
        setStatus('Detection stopped');
    };

    const detectEmotion = async () => {
        if (!videoRef.current || !canvasRef.current) return;

        try {
            const detections = await faceapi
                .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
                .withFaceExpressions();

            if (detections) {
                // Draw detection on canvas
                const displaySize = {
                    width: videoRef.current.videoWidth,
                    height: videoRef.current.videoHeight
                };

                faceapi.matchDimensions(canvasRef.current, displaySize);
                const resizedDetections = faceapi.resizeResults(detections, displaySize);

                // Clear previous drawings
                const ctx = canvasRef.current.getContext('2d');
                ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

                // Draw face detection box
                faceapi.draw.drawDetections(canvasRef.current, resizedDetections);

                // Get dominant emotion
                const expressions = detections.expressions;
                const dominantEmotion = Object.keys(expressions).reduce((a, b) =>
                    expressions[a] > expressions[b] ? a : b
                );

                const confidence = (expressions[dominantEmotion] * 100).toFixed(1);
                setStatus(`Detected: ${dominantEmotion} (${confidence}% confidence)`);

                // Notify parent component
                if (onEmotionDetected) {
                    onEmotionDetected(dominantEmotion);
                }
            } else {
                setStatus('No face detected. Please face the camera.');
            }
        } catch (error) {
            console.error('Detection error:', error);
        }
    };

    const handleScanClick = () => {
        if (isDetecting) {
            stopDetection();
            stopCamera();
        } else {
            startDetection();
        }
    };

    return (
        <div className="video-detection-container">
            <div className="video-wrapper glass-card">
                <div className="video-container">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        className="video-feed"
                    />
                    <canvas ref={canvasRef} className="detection-canvas" />

                    {!isDetecting && (
                        <div className="video-overlay">
                            <div className="overlay-icon">📸</div>
                            <p>Click "Scan My Mood" to start</p>
                        </div>
                    )}
                </div>

                <div className="status-bar">
                    <div className={`status-indicator ${isDetecting ? 'active' : ''}`}></div>
                    <span className="status-text">{status}</span>
                </div>

                {cameraError && (
                    <div className="error-banner">
                        <span>⚠️</span>
                        <p>{cameraError}</p>
                    </div>
                )}
            </div>

            <button
                className="btn-gradient scan-button"
                onClick={handleScanClick}
                disabled={!isModelLoaded}
            >
                {isDetecting ? '⏹️ Stop Scanning' : '🎭 Scan My Mood'}
            </button>

            {!isModelLoaded && (
                <p className="loading-text">Loading AI models, please wait...</p>
            )}
        </div>
    );
};

export default VideoFaceDetection;
