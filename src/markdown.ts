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
    .replaceAll('var(--paragraph-gap)', `${settings.paragraphGap}px`);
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
  md.renderer.rules.blockquote_open = () => `<blockquote${s(styles.blockquote)}>`;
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
    return `<pre${s(styles.pre)}>${language}<code style="font-family:inherit;color:inherit;">${escapeHtml(token.content)}</code></pre>`;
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
