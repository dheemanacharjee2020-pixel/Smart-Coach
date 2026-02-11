import { useState, useRef, useEffect } from 'react';

interface VideoRecorderProps {
    onRecordingComplete: (videoBlob: Blob) => void;
    onCancel: () => void;
}

export default function VideoRecorder({ onRecordingComplete, onCancel }: VideoRecorderProps) {
    const [isRecording, setIsRecording] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
    const [recordingTime, setRecordingTime] = useState(0);
    const [hasPermission, setHasPermission] = useState(false);
    const [permissionError, setPermissionError] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Request webcam permission
    useEffect(() => {
        const requestPermission = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: 1280, height: 720 },
                    audio: true
                });

                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                setHasPermission(true);
            } catch (error) {
                console.error('Error accessing webcam:', error);
                setPermissionError('Unable to access webcam. Please grant permission and try again.');
            }
        };

        requestPermission();

        return () => {
            // Cleanup
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    const startRecording = () => {
        if (!streamRef.current) return;

        chunksRef.current = [];
        const mediaRecorder = new MediaRecorder(streamRef.current, {
            mimeType: 'video/webm;codecs=vp8,opus'
        });

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                chunksRef.current.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: 'video/webm' });
            setRecordedBlob(blob);

            // Show preview
            if (videoRef.current) {
                videoRef.current.srcObject = null;
                videoRef.current.src = URL.createObjectURL(blob);
            }
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start();
        setIsRecording(true);

        // Start timer
        timerRef.current = setInterval(() => {
            setRecordingTime(prev => prev + 1);
        }, 1000);
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            setIsPaused(false);

            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        }
    };

    const pauseRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            if (isPaused) {
                mediaRecorderRef.current.resume();
                setIsPaused(false);
            } else {
                mediaRecorderRef.current.pause();
                setIsPaused(true);
            }
        }
    };

    const handleReRecord = () => {
        setRecordedBlob(null);
        setRecordingTime(0);

        // Restart stream
        if (videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.src = '';
        }
    };

    const handleSubmit = () => {
        if (recordedBlob) {
            onRecordingComplete(recordedBlob);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (permissionError) {
        return (
            <div className="bg-red-900/30 border border-red-700 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">🚫</div>
                <h3 className="text-lg font-semibold text-red-300 mb-2">Camera Access Denied</h3>
                <p className="text-sm text-gray-300 mb-4">{permissionError}</p>
                <button
                    onClick={onCancel}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                    Use Text-Only Mode
                </button>
            </div>
        );
    }

    if (!hasPermission) {
        return (
            <div className="bg-gray-800/50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">📹</div>
                <p className="text-gray-300">Requesting camera permission...</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Video Preview */}
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                <video
                    ref={videoRef}
                    autoPlay
                    muted={!recordedBlob}
                    playsInline
                    className="w-full h-full object-cover"
                />

                {/* Recording Indicator */}
                {isRecording && !isPaused && (
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                        <span className="text-white font-semibold text-sm">REC</span>
                    </div>
                )}

                {/* Timer */}
                {(isRecording || recordedBlob) && (
                    <div className="absolute top-4 right-4 bg-gray-900/80 px-3 py-1 rounded-lg">
                        <span className="text-white font-mono text-sm">{formatTime(recordingTime)}</span>
                    </div>
                )}

                {/* Paused Indicator */}
                {isPaused && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <div className="text-white text-2xl font-bold">⏸ PAUSED</div>
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-3">
                {!recordedBlob ? (
                    <>
                        {!isRecording ? (
                            <button
                                onClick={startRecording}
                                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center gap-2"
                            >
                                <span className="text-xl">●</span>
                                Start Recording
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={pauseRecording}
                                    className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                                >
                                    {isPaused ? '▶ Resume' : '⏸ Pause'}
                                </button>
                                <button
                                    onClick={stopRecording}
                                    className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                                >
                                    ■ Stop
                                </button>
                            </>
                        )}
                        <button
                            onClick={onCancel}
                            className="bg-gray-600 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={handleReRecord}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                        >
                            🔄 Re-record
                        </button>
                        <button
                            onClick={handleSubmit}
                            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                        >
                            ✓ Use This Recording
                        </button>
                    </>
                )}
            </div>

            {/* Instructions */}
            <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
                <p className="text-sm text-gray-300 text-center">
                    {!recordedBlob
                        ? 'Click "Start Recording" when you\'re ready to answer. Max 2 minutes per answer.'
                        : 'Review your recording. Click "Use This Recording" to submit or "Re-record" to try again.'}
                </p>
            </div>
        </div>
    );
}
