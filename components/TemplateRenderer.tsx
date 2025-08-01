import React, { useState, useEffect, useRef } from 'react';
import { css } from '@emotion/react';
import { VideoTemplate, TemplateComponent, SubtitleComponent } from '../types';
import ComponentRenderer from './ComponentRenderer';

const TemplateRenderer: React.FC<{ template: VideoTemplate }> = ({ template }) => {
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeSubtitles, setActiveSubtitles] = useState<string>('');
    const speechSynth = useRef(window.speechSynthesis);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const frameRef = useRef<number>(0);
    const startTimeRef = useRef<number>(0);

    // TTS and subtitle management
    useEffect(() => {
        if (!isPlaying) return;

        const activeTextComponent = template.components.find(comp =>
            comp.tts && currentTime >= comp.tts.startTime && currentTime <= comp.tts.endTime
        ) as TextComponent | undefined;

        setActiveSubtitles(activeTextComponent?.content || '');

        // Start new TTS if needed
        if (activeTextComponent && !utteranceRef.current) {
            const utterance = new SpeechSynthesisUtterance(activeTextComponent.content);

            if (activeTextComponent.tts?.voice) {
                const voice = speechSynth.current.getVoices().find(v => v.name === activeTextComponent.tts?.voice);
                if (voice) utterance.voice = voice;
            }

            utteranceRef.current = utterance;
            utterance.onend = () => {
                utteranceRef.current = null;
            };

            speechSynth.current.speak(utterance);
        }

        // Clean up TTS when segment ends
        if (!activeTextComponent && utteranceRef.current) {
            speechSynth.current.cancel();
            utteranceRef.current = null;
        }
    }, [currentTime, isPlaying, template]);

    // Animation loop
    useEffect(() => {
        if (!isPlaying) {
            cancelAnimationFrame(frameRef.current);
            return;
        }

        const animate = (timestamp: number) => {
            if (!startTimeRef.current) startTimeRef.current = timestamp;
            const elapsed = (timestamp - startTimeRef.current) / 1000;

            setCurrentTime(prev => {
                const newTime = Math.min(prev + elapsed, template.duration);
                if (newTime >= template.duration) handlePlaybackEnd();
                return newTime;
            });

            startTimeRef.current = timestamp;
            frameRef.current = requestAnimationFrame(animate);
        };

        frameRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameRef.current);
    }, [isPlaying, template.duration]);

    const handlePlaybackEnd = () => {
        setIsPlaying(false);
        setCurrentTime(0);
        speechSynth.current.cancel();
        utteranceRef.current = null;
    };

    const togglePlayback = () => {
        if (isPlaying) {
            speechSynth.current.cancel();
        } else {
            startTimeRef.current = 0;
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div css={containerStyle(template.dimensions)}>
            {template.components.map(component => (
                <ComponentRenderer
                    key={component.id}
                    component={component}
                    activeContent={component.type === 'subtitle' ? activeSubtitles : undefined}
                />
            ))}

            <div css={controlsContainer}>
                <button onClick={togglePlayback} css={controlButton}>
                    {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                </button>
                <progress
                    value={currentTime}
                    max={template.duration}
                    css={progressBar}
                />
                <div css={timeDisplay}>
                    {currentTime.toFixed(1)}s / {template.duration.toFixed(1)}s
                </div>
            </div>
        </div>
    );
};

// Emotion styles
const containerStyle = (dimensions: Dimensions) => css`
  position: relative;
  width: ${dimensions.width}px;
  height: ${dimensions.height}px;
  background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  border-radius: 8px;
`;

const controlsContainer = css`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 15px;
`;

const controlButton = css`
  background: #4CAF50;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s;

  &:hover {
    background: #45a049;
    transform: scale(1.05);
  }
`;

const progressBar = css`
  flex: 1;
  height: 8px;
  border-radius: 4px;
`;

const timeDisplay = css`
  color: white;
  font-family: monospace;
  min-width: 120px;
  text-align: right;
`;

export default TemplateRenderer;
