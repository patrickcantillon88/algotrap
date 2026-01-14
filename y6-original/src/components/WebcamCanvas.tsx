import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';

interface WebcamCanvasProps {
    onUpdate: (data: { age: number; gender: string; mood: string; score: number }) => void;
}

const WebcamCanvas: React.FC<WebcamCanvasProps> = ({ onUpdate }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Keep track of the latest callback to avoid stale closures in the async loop
    const onUpdateRef = useRef(onUpdate);
    useEffect(() => {
        onUpdateRef.current = onUpdate;
    }, [onUpdate]);

    // --- SMOOTHING ENGINE ---
    const lastUpdateTimestamp = useRef(0);
    const lastDetectionTimestamp = useRef(0);

    const trackedData = useRef({
        age: 25,
        genderProb: 0.5, // 0 = male, 1 = female
        expressions: {
            neutral: 0.9,
            happy: 0.05,
            sad: 0.02,
            angry: 0.01,
            fearful: 0.01,
            disgusted: 0.01,
            surprised: 0.0
        } as Record<string, number>,
        score: 0.99
    });

    useEffect(() => {
        // 1. Start Camera Immediately
        startVideo();

        // 2. Load Models
        const loadModels = async () => {
            try {
                const MODEL_URL = '/models';
                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
                    faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
                    faceapi.nets.ageGenderNet.loadFromUri(MODEL_URL)
                ]);
                setIsLoaded(true);
            } catch (err) {
                console.error("Model Load Error:", err);
                setError("AI Offline (Video Only)");
            }
        };
        loadModels();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: {} })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch((err) => {
                console.error("Camera Error:", err);
                setError("Camera Denied");
            });
    };

    const handleVideoPlay = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;

        const displaySize = { width: video.videoWidth, height: video.videoHeight };
        canvas.width = displaySize.width;
        canvas.height = displaySize.height;
        faceapi.matchDimensions(canvas, displaySize);

        const detect = async () => {
            if (video.paused || video.ended) return;

            if (!isLoaded) {
                requestAnimationFrame(detect);
                return;
            }

            // Detect faces
            const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceExpressions()
                .withAgeAndGender();

            const resizedDetections = faceapi.resizeResults(detections, displaySize);

            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // --- VISUALIZATION ---
                resizedDetections.forEach((d: any) => {
                    const points = d.landmarks.positions;

                    // Style: "Tech/Scan" Look
                    ctx.fillStyle = 'rgba(0, 242, 234, 0.1)';
                    ctx.strokeStyle = '#00F2EA';
                    ctx.lineWidth = 1;

                    // Draw only key landmarks for performance & "scanner" look
                    // Jaw
                    ctx.beginPath();
                    points.slice(0, 17).forEach((p: any, i: number) => {
                        if (i === 0) ctx.moveTo(p.x, p.y);
                        else ctx.lineTo(p.x, p.y);
                    });
                    ctx.stroke();

                    // Eyes
                    const drawPath = (indices: number[]) => {
                        ctx.beginPath();
                        indices.forEach((idx, i) => {
                            const p = points[idx];
                            if (i === 0) ctx.moveTo(p.x, p.y);
                            else ctx.lineTo(p.x, p.y);
                        });
                        ctx.closePath();
                        ctx.stroke();
                    };
                    drawPath([36, 37, 38, 39, 40, 41]); // Left Eye
                    drawPath([42, 43, 44, 45, 46, 47]); // Right Eye

                    // ID Box
                    const { x, y, width } = d.detection.box;
                    ctx.strokeRect(x, y, width, d.detection.box.height);
                    ctx.fillStyle = '#00F2EA';
                    ctx.fillRect(x, y - 15, width, 15);
                    ctx.font = 'bold 10px monospace';
                    ctx.fillStyle = '#000';
                    ctx.fillText(`ID_SCAN: ${Math.floor(d.detection.score * 10000)}`, x + 5, y - 4);
                });
            }

            // --- SIGNAL PROCESSING ---
            const now = Date.now();

            if (detections.length > 0) {
                lastDetectionTimestamp.current = now;
                processDetections(detections[0]); // Process primary face
            } else {
                // SIGNAL LOSS HANDLING
                // If signal lost for > 2 seconds, gently drift to "Searching" state
                if (now - lastDetectionTimestamp.current > 2000) {
                    // Drift confidence score down
                    trackedData.current.score = Math.max(0, trackedData.current.score - 0.05);
                }
            }

            // --- THROTTLE OUTPUT ---
            // Update parent only every 100ms (10fps) for UI stability
            if (now - lastUpdateTimestamp.current > 100) {
                publishUpdate();
                lastUpdateTimestamp.current = now;
            }

            requestAnimationFrame(detect);
        };
        detect();
    };

    const processDetections = (d: any) => {
        // SMOOTHING FACTORS (Lower = More Smooth/Laggy, Higher = More Responsive/Jittery)
        const ALPHA_AGE = 0.05;    // Very smooth
        const ALPHA_GENDER = 0.05; // Very smooth
        const ALPHA_EXPR = 0.1;   // Medium response for expressions

        // 1. Smooth Age
        trackedData.current.age = (trackedData.current.age * (1 - ALPHA_AGE)) + (d.age * ALPHA_AGE);

        // 2. Smooth Gender
        const isFemale = d.gender === 'female' ? 1 : 0;
        trackedData.current.genderProb = (trackedData.current.genderProb * (1 - ALPHA_GENDER)) + (isFemale * ALPHA_GENDER);

        // 3. Smooth Expressions
        // We smooth EACH expression probability individually
        if (d.expressions) {
            Object.keys(trackedData.current.expressions).forEach(key => {
                const currentVal = trackedData.current.expressions[key] || 0;
                const newVal = (d.expressions[key] || 0);
                trackedData.current.expressions[key] = (currentVal * (1 - ALPHA_EXPR)) + (newVal * ALPHA_EXPR);
            });
        }

        // 4. Update Confidence
        trackedData.current.score = d.detection.score;
    };

    const publishUpdate = () => {
        // Find dominant mood from SMOOTHED values
        let maxVal = 0;
        let dominant = "Neutral";
        for (const [expr, val] of Object.entries(trackedData.current.expressions)) {
            if (val > maxVal) {
                maxVal = val;
                dominant = expr;
            }
        }

        // Use the REF to ensure we call the LATEST parent callback
        if (onUpdateRef.current) {
            onUpdateRef.current({
                age: Math.round(trackedData.current.age),
                gender: trackedData.current.genderProb > 0.5 ? 'Female' : 'Male',
                mood: dominant.charAt(0).toUpperCase() + dominant.slice(1),
                score: trackedData.current.score
            });
        }
    };

    return (
        <div className="relative w-full h-full bg-black/90 overflow-hidden">
            {!isLoaded && !error && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-black/60 text-trust-light text-[10px] font-mono rounded backdrop-blur-sm animate-pulse border border-trust-light/30 z-20">
                    INITIALIZING BIOMETRIC ENGINE...
                </div>
            )}
            {error && <div className="absolute inset-0 flex items-center justify-center text-red-500 font-mono">{error}</div>}

            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                onPlay={handleVideoPlay}
                className="absolute inset-0 w-full h-full object-cover opacity-60" // Dim video slightly for overlay contrast
            />
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
            />

            {/* "Scanner" Overlay Graphic */}
            <div className="absolute inset-0 pointer-events-none border-[1px] border-cyan-900/30">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-500"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-500"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-500"></div>
            </div>
        </div>
    );
};

export default WebcamCanvas;
