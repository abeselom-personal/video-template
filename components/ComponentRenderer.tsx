import React from 'react';
import { css } from '@emotion/react';
import { TemplateComponent, SubtitleComponent } from '../types';

const ComponentRenderer: React.FC<{
    component: TemplateComponent;
    activeContent?: string;
}> = ({ component, activeContent }) => {
    // Apply Emotion styles
    const style = css({
        ...component.style,
        position: 'absolute',
        transition: 'all 0.2s ease-out'
    });

    // Handle different component types
    switch (component.type) {
        case 'text':
            return <div css={style}>{component.content}</div>;

        case 'subtitle':
            return (
                <div css={[style, subtitleStyle]}>
                    {activeContent || ''}
                </div>
            );

        case 'image':
            return (
                <div css={style}>
                    <img
                        src={component.src}
                        alt="Template visual"
                        css={imageStyle}
                    />
                </div>
            );

        default:
            return null;
    }
};

// Additional styles
const subtitleStyle = css`
  background: rgba(0, 0, 0, 0.7);
  padding: 12px 24px;
  border-radius: 30px;
  text-align: center;
  backdrop-filter: blur(4px);
  max-width: 80%;
  left: 10% !important;
`;

const imageStyle = css`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

export default ComponentRenderer;
