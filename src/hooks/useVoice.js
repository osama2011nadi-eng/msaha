import { useState, useEffect, useRef, useCallback } from 'react';

export const useVoice = () => {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [recognitionSupported, setRecognitionSupported] = useState(false);
    const [error, setError] = useState(null);

    // Refs to hold instances
    const recognitionRef = useRef(null);
    const synthesisRef = useRef(window.speechSynthesis);

    useEffect(() => {
        // Initialize Speech Recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            setRecognitionSupported(true);
            const recognition = new SpeechRecognition();
            recognition.continuous = true; // Keep listening until we manually stop
            recognition.interimResults = true; // Enable real-time feedback
            recognition.lang = 'ar-SA'; // Standard Arabic (Saudi) usually has better support

            recognition.onstart = () => {
                setIsListening(true);
                setError(null);
            };

            recognition.onend = () => {
                // Only update state if we are truly done
                // In continuous mode, it might stop on error or timeout
                setIsListening(false);
            };

            recognition.onresult = (event) => {
                let finalTranscript = '';
                let interimTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                // For continuous, we might want to accumulate final results
                // But for this simple chat, just showing what's being said now is enough
                if (finalTranscript || interimTranscript) {
                    setTranscript(prev => {
                        // If we have a new final segment, append it? 
                        // Actually, simplified approach: just show current capture
                        return finalTranscript + interimTranscript;
                    });
                }
            };

            recognition.onerror = (event) => {
                // Ignore "no-speech" and "aborted" noise
                if (event.error !== 'no-speech' && event.error !== 'aborted') {
                    console.error("Speech recognition error", event.error);
                    setError(event.error);
                }
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }
    }, []);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            setTranscript(''); // Clear previous
            setError(null);
            try {
                recognitionRef.current.start();
            } catch (e) {
                console.error("Failed to start recognition", e);
            }
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    }, [isListening]);

    const speak = useCallback((text) => {
        if (!synthesisRef.current) return;

        // Cancel previous
        synthesisRef.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ar-SA'; // Arabic
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1;

        // Try to find a good Arabic voice
        const voices = synthesisRef.current.getVoices();
        const arabicVoice = voices.find(v => v.lang.includes('ar'));
        if (arabicVoice) utterance.voice = arabicVoice;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synthesisRef.current.speak(utterance);
    }, []);

    const stopSpeaking = useCallback(() => {
        if (synthesisRef.current) {
            synthesisRef.current.cancel();
            setIsSpeaking(false);
        }
    }, []);

    return {
        isListening,
        isSpeaking,
        transcript,
        recognitionSupported,
        error,
        startListening,
        stopListening,
        speak,
        stopSpeaking
    };
};
