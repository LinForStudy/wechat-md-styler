export type ThemeId =
  | 'wechat-clean'
  | 'tech-minimal'
  | 'magazine-card'
  | 'ink-note'
  | 'blueprint'
  | 'warm-column'
  | 'bold-card';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  accent: string;
  background: string;
  styles: {
    article: string;
    h1: string;
    h2: string;
    h3: string;
    paragraph: string;
    strong: string;
    em: string;
    blockquote: string;
    ul: string;
    ol: string;
    li: string;
    hr: string;
    code: string;
    pre: string;
    link: string;
    image: string;
    table: string;
    th: string;
    td: string;
  };
}

export interface EditorSettings {
  themeId: ThemeId;
  fontSize: number;
  lineHeight: number;
  paragraphGap: number;
  accentColor: string;
  autoSave: boolean;
}
