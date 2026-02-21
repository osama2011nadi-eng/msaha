import React, { useState, useEffect, useRef } from 'react';
import { useVoice } from '../../hooks/useVoice';
import { chatWithAI } from '../../lib/gemini';
import { Mic, MicOff, X, Volume2, User, Cpu } from 'lucide-react';
import Button from '../ui/Button';

const VoiceCompanion = ({ userState, userProgress, currentTask, onClose }) => {
    const { isListening, isSpeaking, transcript, startListening, stopListening, speak, stopSpeaking, recognitionSupported } = useVoice();
    const [history, setHistory] = useState([]); // { role: 'user'|'ai', text: '' }
    const [status, setStatus] = useState('idle'); // idle, listening, processing, speaking
    const [error, setError] = useState(null);

    // Note: The simple useVoice hook updates transcript continuously. 
    // We need a way to detect "final" result or manual stop.
    // We utilize a silence timer to auto-submit.

    const [lastProcessedTranscript, setLastProcessedTranscript] = useState('');
    const silenceTimer = useRef(null);

    // Auto-stop on silence
    useEffect(() => {
        if (isListening && transcript) {
            // Clear existing timer
            if (silenceTimer.current) clearTimeout(silenceTimer.current);

            // Set new timer to stop listening after 3.5 seconds of silence
            silenceTimer.current = setTimeout(() => {
                if (transcript.trim().length > 0 && transcript !== lastProcessedTranscript) {
                    stopListening();
                    handleUserMessage(transcript);
                }
            }, 3500);
        }

        return () => {
            if (silenceTimer.current) clearTimeout(silenceTimer.current);
        };
    }, [transcript, isListening, lastProcessedTranscript]);

    useEffect(() => {
        if (isListening) setStatus('listening');
        else if (isSpeaking) setStatus('speaking');
        else if (status !== 'processing') setStatus('idle');
    }, [isListening, isSpeaking]);

    const handleUserMessage = async (text) => {
        if (!text || text === lastProcessedTranscript) return;

        // Clear timer
        if (silenceTimer.current) clearTimeout(silenceTimer.current);

        setLastProcessedTranscript(text);
        setStatus('processing');
        setError(null);

        const newHistory = [...history, { role: 'user', text }];
        setHistory(newHistory);

        // Call AI
        try {
            const aiResponse = await chatWithAI(newHistory, userState, text, currentTask);

            if (!aiResponse) throw new Error("Empty response");

            // Update history
            setHistory(prev => [...prev, { role: 'ai', text: aiResponse }]);

            // Speak response
            speak(aiResponse);
            setStatus('speaking');
        } catch (err) {
            console.error("AI Error:", err);
            setError("حدث خطأ في الاتصال. حاول مرة أخرى.");
            setStatus('idle');
            speak("عذراً، حدث خطأ بسيط. ممكن تعيد؟");
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
            // Silence timer or manual stop will handle submission if transcript exists
            if (transcript && transcript !== lastProcessedTranscript) {
                handleUserMessage(transcript);
            }
        } else {
            stopSpeaking();
            setStatus('listening');
            startListening();
        }
    };

    if (!recognitionSupported) {
        return (
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <p>عذراً، المتصفح لا يدعم الأوامر الصوتية.</p>
                    <Button onClick={onClose}>إغلاق</Button>
                </div>
            </div>
        );
    }

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '2rem' }}>
                    <h3 style={{ margin: 0, color: 'var(--color-text-primary)' }}>رفيقك الصوتي</h3>
                    <button onClick={() => { stopSpeaking(); onClose(); }} style={closeBtnStyle}>
                        <X size={24} />
                    </button>
                </div>

                {/* Visualizer Area */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    position: 'relative'
                }}>

                    {/* Visual Circle */}
                    <div style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        backgroundColor: getStatusColor(status),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 ${status === 'listening' || status === 'speaking' ? '30px' : '0'} ${getStatusColor(status)}`,
                        transition: 'all 0.5s ease',
                        animation: (status === 'listening' || status === 'speaking') ? 'pulse 2s infinite' : 'none'
                    }}>
                        {status === 'speaking' ? <Volume2 size={40} color="#fff" /> :
                            status === 'listening' ? <Mic size={40} color="#fff" /> :
                                status === 'processing' ? <Cpu size={40} color="#fff" /> :
                                    <User size={40} color="#fff" />}
                    </div>

                    {/* Status Text */}
                    <p style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--color-text-secondary)' }}>
                        {getStatusText(status)}
                    </p>

                    {/* Transcript / Response Preview */}
                    <div style={{
                        marginTop: '1rem',
                        padding: '1rem',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        borderRadius: '12px',
                        maxWidth: '100%',
                        textAlign: 'center',
                        minHeight: '60px'
                    }}>
                        <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                            {status === 'listening' ? transcript :
                                status === 'speaking' ? history[history.length - 1]?.text :
                                    status === 'processing' ? 'جاري التفكير...' :
                                        'اضغط على الميكروفون للتحدث'}
                        </p>
                    </div>

                </div>

                {/* Controls */}
                <div style={{ marginTop: '2rem' }}>
                    <Button
                        variant={isListening ? "secondary" : "primary"}
                        onClick={toggleListening}
                        style={{ width: '80px', height: '80px', borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        {isListening ? <MicOff size={32} /> : <Mic size={32} />}
                    </Button>
                </div>

                <style>{`
                    @keyframes pulse {
                        0% { transform: scale(1); opacity: 1; }
                        50% { transform: scale(1.1); opacity: 0.8; }
                        100% { transform: scale(1); opacity: 1; }
                    }
                `}</style>
            </div>
        </div>
    );
};

// Styles
const overlayStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
};

const modalStyle = {
    width: '90%',
    maxWidth: '400px',
    height: '80vh',
    maxHeight: '600px',
    backgroundColor: '#1E1E1E', // Dark card
    borderRadius: '24px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    border: '1px solid #333'
};

const closeBtnStyle = {
    background: 'none',
    border: 'none',
    color: '#bbb',
    cursor: 'pointer'
};

const getStatusColor = (status) => {
    switch (status) {
        case 'listening': return '#EF4444'; // Red for recording
        case 'speaking': return '#10B981'; // Green for talking
        case 'processing': return '#8B5CF6'; // Purple for thinking
        default: return '#555';
    }
};

const getStatusText = (status) => {
    switch (status) {
        case 'listening': return 'أستمع إليك...';
        case 'speaking': return 'أتحدث...';
        case 'processing': return 'أفكر...';
        default: return 'أنا هنا معك';
    }
};

export default VoiceCompanion;
