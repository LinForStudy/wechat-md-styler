import MarkdownIt from 'markdown-it';
import { getTheme } from './themes';
import type { EditorSettings, ThemeConfig } from './types';

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  breaks: false
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function styleAttr(style: string): string {
  return ` style="${escapeHtml(style)}"`;
}

function replaceAccent(style: string, accentColor: string): string {
  return style.replaceAll('var(--accent)', accentColor);
}

function resolveStyle(style: string, settings: EditorSettings): string {
  return replaceAccent(style, settings.accentColor)
    .replaceAll('var(--font-size)', `${settings.fontSize}px`)
    .replaceAll('var(--line-height)', `${settings.lineHeight}`)
    .replaceAll('var(--paragraph-gap)', `${settings.paragraphGap}px`)
    .replaceAll('var(--heading-weight)', `${settings.titleWeight}`)
    .replaceAll('var(--radius)', `${settings.radius}px`);
}

function enhanceBlockquote(style: string, settings: EditorSettings): string {
  if (settings.quoteStyle === 'card') {
    return `${style}border-left:0;border:1px solid var(--accent);border-radius:var(--radius);box-shadow:0 8px 24px rgba(15,23,42,.06);`;
  }

  if (settings.quoteStyle === 'soft') {
    return `${style}border-left:0;border-radius:var(--radius);background:#f8fafc;`;
  }

  return style;
}

function enhancePre(style: string, settings: EditorSettings): string {
  if (settings.codeStyle === 'light') {
    return `${style}background:#f8fafc;color:#334155;border:1px solid #e2e8f0;`;
  }

  if (settings.codeStyle === 'compact') {
    return `${style}padding:10px 12px;font-size:12px;line-height:1.55;`;
  }

  return style;
}

function setRenderer(settings: EditorSettings, theme: ThemeConfig) {
  const styles = theme.styles;
  const s = (style: string) => styleAttr(resolveStyle(style, settings));

  md.renderer.rules.heading_open = (tokens, idx) => {
    const tag = tokens[idx].tag as 'h1' | 'h2' | 'h3';
    const headingStyle = tag === 'h1' ? styles.h1 : tag === 'h2' ? styles.h2 : styles.h3;
    return `<${tag}${s(headingStyle)}>`;
  };

  md.renderer.rules.paragraph_open = () => `<p${s(styles.paragraph)}>`;
  md.renderer.rules.strong_open = () => `<strong${s(styles.strong)}>`;
  md.renderer.rules.em_open = () => `<em${s(styles.em)}>`;
  md.renderer.rules.blockquote_open = () => `<blockquote${s(enhanceBlockquote(styles.blockquote, settings))}>`;
  md.renderer.rules.bullet_list_open = () => `<ul${s(styles.ul)}>`;
  md.renderer.rules.ordered_list_open = () => `<ol${s(styles.ol)}>`;
  md.renderer.rules.list_item_open = () => `<li${s(styles.li)}>`;
  md.renderer.rules.hr = () => `<hr${s(styles.hr)}>`;
  md.renderer.rules.table_open = () => `<table${s(styles.table)}>`;
  md.renderer.rules.th_open = () => `<th${s(styles.th)}>`;
  md.renderer.rules.td_open = () => `<td${s(styles.td)}>`;

  md.renderer.rules.code_inline = (tokens, idx) => {
    return `<code${s(styles.code)}>${escapeHtml(tokens[idx].content)}</code>`;
  };

  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx];
    const language = token.info ? `<div style="margin:0 0 8px;color:#94a3b8;font-size:12px;">${escapeHtml(token.info)}</div>` : '';
    return `<pre${s(enhancePre(styles.pre, settings))}>${language}<code style="font-family:inherit;color:inherit;">${escapeHtml(token.content)}</code></pre>`;
  };

  md.renderer.rules.link_open = (tokens, idx, options, _env, self) => {
    const token = tokens[idx];
    token.attrSet('style', resolveStyle(styles.link, settings));
    token.attrSet('target', '_blank');
    token.attrSet('rel', 'noopener noreferrer');
    return self.renderToken(tokens, idx, options);
  };

  md.renderer.rules.image = (tokens, idx, options, _env, self) => {
    const token = tokens[idx];
    token.attrSet('style', resolveStyle(styles.image, settings));
    token.attrSet('alt', token.content || token.attrGet('alt') || '文章图片');
    return self.renderToken(tokens, idx, options);
  };
}

export function renderMarkdown(markdown: string, settings: EditorSettings): string {
  const theme = getTheme(settings.themeId);
  setRenderer(settings, theme);
  const body = md.render(markdown.trim());
  const articleStyle = `${resolveStyle(theme.styles.article, settings)}--accent:${settings.accentColor};`;

  if (!body.trim()) {
    return `<section${styleAttr(articleStyle)}><p${styleAttr(resolveStyle(theme.styles.paragraph, settings))}>粘贴 Markdown 后，这里会实时生成公众号预览。</p></section>`;
  }

  return `<section${styleAttr(articleStyle)}>${body}</section>`;
}

export function htmlToPlainText(html: string): string {
  const element = document.createElement('div');
  element.innerHTML = html;
  return element.innerText.replace(/\n{3,}/g, '\n\n').trim();
}

export function normalizeEditedHtml(element: HTMLElement | null, fallback: string): string {
  if (!element) return fallback;
  const section = element.querySelector('section');
  return section ? section.outerHTML : element.innerHTML;
}
