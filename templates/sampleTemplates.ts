import { VideoTemplate } from '../types/types';

export const motivationalTemplate: VideoTemplate = {
    id: 'motivational',
    duration: 8,
    dimensions: { width: 720, height: 1280 },
    components: [
        {
            id: 'background',
            type: 'image',
            src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
            style: {
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                filter: 'blur(4px) brightness(0.7)'
            }
        },
        {
            id: 'title',
            type: 'text',
            content: 'Unlock Your Potential',
            style: {
                top: '15%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 48,
                fontWeight: 'bold',
                color: '#FFFFFF',
                textAlign: 'center',
                textShadow: '0 2px 10px rgba(0,0,0,0.5)'
            }
        },
        {
            id: 'quote',
            type: 'text',
            content: 'The only limit is the one you set yourself',
            style: {
                top: '35%',
                left: '10%',
                width: '80%',
                fontSize: 32,
                color: '#FFFFFF',
                textAlign: 'center',
                fontStyle: 'italic'
            },
            tts: {
                startTime: 1.0,
                endTime: 4.0,
                voice: 'Google UK English Female'
            }
        },
        {
            id: 'subtitle-track',
            type: 'subtitle',
            style: {
                bottom: '20%',
                fontSize: 28,
                color: '#FFFFFF',
            }
        },
        {
            id: 'cta',
            type: 'text',
            content: 'Start Your Journey Today →',
            style: {
                bottom: '15%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 32,
                color: '#FFD700',
                fontWeight: 'bold',
                opacity: 0,
                animation: 'fadeIn 1s forwards',
                animationDelay: '5s'
            }
        }
    ]
};

export const techProductTemplate: VideoTemplate = {
    id: 'tech-product',
    duration: 10,
    dimensions: { width: 1080, height: 1920 },
    components: [
        {
            id: 'bg-gradient',
            type: 'text',
            content: '',
            style: {
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }
        },
        {
            id: 'product-image',
            type: 'image',
            src: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03',
            style: {
                top: '15%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60%',
                height: '40%',
                borderRadius: 16,
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }
        },
        {
            id: 'product-name',
            type: 'text',
            content: 'NEXUS PRO',
            style: {
                top: '58%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 56,
                fontWeight: 'bold',
                color: '#FFFFFF',
                letterSpacing: 4
            }
        },
        {
            id: 'product-desc',
            type: 'text',
            content: 'Experience the future of technology',
            style: {
                top: '67%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 32,
                color: '#FFFFFF',
                opacity: 0.9
            },
            tts: {
                startTime: 0.5,
                endTime: 3.0
            }
        },
        {
            id: 'features',
            type: 'text',
            content: '• AI-Powered\n• 24hr Battery\n• Seamless Sync',
            style: {
                top: '75%',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 28,
                color: '#FFFFFF',
                lineHeight: 1.8,
                textAlign: 'center'
            },
            tts: {
                startTime: 3.5,
                endTime: 7.0
            }
        },
        {
            id: 'subtitle-track',
            type: 'subtitle',
            style: {
                bottom: '15%',
                fontSize: 26,
                color: '#FFFFFF',
                backgroundColor: 'rgba(0,0,0,0.4)',
                padding: '10px 20px',
                borderRadius: 8
            }
        }
    ]
};
