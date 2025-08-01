export interface Dimensions {
    width: number;
    height: number;
}

export interface TTSSegment {
    startTime: number;
    endTime: number;
    voice?: string;
}

export interface BaseComponent {
    id: string;
    type: 'text' | 'subtitle' | 'image';
    style: React.CSSProperties;
    tts?: TTSSegment;
}

export interface TextComponent extends BaseComponent {
    type: 'text';
    content: string;
}

export interface SubtitleComponent extends BaseComponent {
    type: 'subtitle';
}

export interface ImageComponent extends BaseComponent {
    type: 'image';
    src: string;
}

export type TemplateComponent = TextComponent | SubtitleComponent | ImageComponent;

export interface VideoTemplate {
    id: string;
    duration: number;
    dimensions: Dimensions;
    components: TemplateComponent[];
}
