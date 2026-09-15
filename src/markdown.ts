import MarkdownIt from 'markdown-it';
import { getTheme } from './themes';
import type { EditorSettings, HeadingStyle, ThemeConfig } from './types';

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

function buildHeadingStyle(tag: 'h1' | 'h2' | 'h3', _baseStyle: string, headingStyle: HeadingStyle, settings: EditorSettings, _counter: number): string {
  const accent = settings.accentColor;
  const weight = settings.titleWeight;
  const radius = settings.radius;

  switch (headingStyle) {
    case 'underline':
      if (tag === 'h1') return `margin:28px 0 18px;padding:0 0 12px;border-bottom:2px solid ${accent};font-size:24px;line-height:1.35;font-weight:${weight};color:#111827;`;
      if (tag === 'h2') return `margin:26px 0 14px;padding:0 0 0 12px;border-left:4px solid ${accent};font-size:20px;line-height:1.45;font-weight:${weight};color:#111827;`;
      return `margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:${weight};color:${accent};`;

    case 'leftbar':
      if (tag === 'h1') return `margin:28px 0 18px;padding:10px 14px;border-left:5px solid ${accent};background:${accent}11;font-size:24px;line-height:1.35;font-weight:${weight};color:#111827;`;
      return `margin:26px 0 14px;padding:8px 12px;border-left:5px solid ${accent};font-size:20px;line-height:1.45;font-weight:${weight};color:#111827;`;

    case 'badge':
      if (tag === 'h1') return `margin:30px 0 20px;padding:14px 16px;border-radius:${radius}px;background:${accent};color:#ffffff;font-size:24px;line-height:1.35;font-weight:${weight};`;
      if (tag === 'h2') return `margin:28px 0 15px;font-size:20px;line-height:1.45;font-weight:${weight};color:#111827;`;
      return `margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:${weight};color:${accent};`;

    case 'centered':
      if (tag === 'h1') return `margin:30px 0 18px;text-align:center;font-size:25px;line-height:1.36;font-weight:${weight};color:#111827;`;
      if (tag === 'h2') return `margin:28px 0 15px;text-align:center;font-size:20px;line-height:1.45;font-weight:${weight};color:#111827;`;
      return `margin:22px 0 12px;text-align:center;font-size:17px;line-height:1.5;font-weight:${weight};color:${accent};`;

    case 'boxed':
      if (tag === 'h1') return `margin:28px 0 18px;padding:16px;border-radius:${radius}px;background:${accent}18;color:${accent};font-size:24px;line-height:1.35;font-weight:${weight};`;
      if (tag === 'h2') return `margin:26px 0 14px;padding:10px 14px;border-radius:${radius}px;background:${accent}0d;border:1px solid ${accent}33;font-size:20px;line-height:1.45;font-weight:${weight};color:#111827;`;
      return `margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:${weight};color:${accent};`;

    case 'minimal':
    default:
      if (tag === 'h1') return `margin:28px 0 20px;font-size:25px;line-height:1.32;font-weight:${weight};color:#020617;`;
      if (tag === 'h2') return `margin:26px 0 14px;font-size:20px;line-height:1.45;font-weight:${weight};color:#0f172a;`;
      return `margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:${weight};color:${accent};`;
  }
}

function buildBadgePrefix(counter: number, accent: string): string {
  const num = String(counter).padStart(2, '0');
  return `<span style="display:inline-block;background:${accent};color:#fff;font-size:19px;font-weight:bold;padding:3px 15px;border-radius:8px;margin-bottom:6px;">${num}</span><br/>`;
}

function buildCenteredPrefix(counter: number, accent: string): string {
  const num = String(counter).padStart(2, '0');
  return `<span style="font-size:13px;letter-spacing:5px;color:${accent};">—&nbsp;&nbsp;${num}&nbsp;&nbsp;—</span><br/>`;
}

function buildHighlightStrong(settings: EditorSettings): string {
  switch (settings.highlightStyle) {
    case 'underline':
      return `font-weight:var(--heading-weight);color:var(--accent);border-bottom:2px solid var(--accent);padding-bottom:1px;`;
    case 'background':
      return `font-weight:var(--heading-weight);color:var(--accent);background:rgba(0,0,0,0);padding:2px 6px;border-radius:3px;background:${settings.accentColor}1a;`;
    case 'none':
      return `font-weight:var(--heading-weight);`;
    case 'bold-color':
    default:
      return `font-weight:var(--heading-weight);color:var(--accent);`;
  }
}

function buildHighlightEm(settings: EditorSettings): string {
  switch (settings.highlightStyle) {
    case 'underline':
      return `font-style:normal;border-bottom:1px solid var(--accent);color:var(--accent);`;
    case 'background':
      return `font-style:normal;padding:1px 5px;border-radius:3px;background:${settings.accentColor}10;color:var(--accent);`;
    case 'none':
      return `font-style:normal;`;
    case 'bold-color':
    default:
      return `font-style:normal;color:var(--accent);`;
  }
}

function buildListStyle(settings: EditorSettings, isOrdered: boolean): string {
  switch (settings.listStyle) {
    case 'dot':
      return isOrdered
        ? `margin:14px 0;padding-left:1.35em;list-style-type:decimal;color:#374151;`
        : `margin:14px 0;padding-left:1.35em;list-style-type:disc;color:#374151;`;
    case 'dash':
      return isOrdered
        ? `margin:14px 0;padding-left:1.35em;list-style-type:decimal;color:#374151;`
        : `margin:14px 0;padding-left:1.35em;list-style-type:none;color:#374151;`;
    case 'number-circle':
      return isOrdered
        ? `margin:14px 0;padding-left:0;list-style-type:none;color:#374151;`
        : `margin:14px 0;padding-left:0;list-style-type:none;color:#374151;`;
    case 'check':
      return `margin:14px 0;padding-left:0;list-style-type:none;color:#374151;`;
    case 'default':
    default:
      return `margin:14px 0;padding-left:1.35em;color:#374151;`;
  }
}

function buildListItemPrefix(settings: EditorSettings, index: number, isOrdered: boolean): string {
  const accent = settings.accentColor;
  switch (settings.listStyle) {
    case 'dash':
      if (!isOrdered) return `<span style="color:${accent};margin-right:6px;">—</span>`;
      return '';
    case 'number-circle': {
      const circles = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩','⑪','⑫','⑬','⑭','⑮','⑯','⑰','⑱','⑲','⑳'];
      const symbol = isOrdered ? (circles[index] || `${index + 1}.`) : (circles[index] || '•');
      return `<span style="display:inline-block;min-width:22px;color:${accent};font-weight:bold;margin-right:4px;">${symbol}</span>`;
    }
    case 'check':
      return `<span style="display:inline-block;color:${accent};margin-right:6px;font-weight:bold;">✓</span>`;
    default:
      return '';
  }
}

function buildTableStyle(settings: EditorSettings): string {
  switch (settings.tableStyle) {
    case 'striped':
      return `width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;line-height:1.6;`;
    case 'rounded':
      return `width:100%;border-collapse:separate;border-spacing:0;margin:18px 0;font-size:14px;line-height:1.6;border-radius:${settings.radius}px;overflow:hidden;border:1px solid #e2e8f0;`;
    case 'minimal':
      return `width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;line-height:1.6;`;
    case 'basic':
    default:
      return `width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;line-height:1.6;`;
  }
}

function buildThStyle(settings: EditorSettings): string {
  const accent = settings.accentColor;
  const weight = settings.titleWeight;
  switch (settings.tableStyle) {
    case 'rounded':
      return `padding:10px 14px;background:${accent}0d;color:${accent};font-weight:${weight};border-bottom:2px solid ${accent}33;text-align:left;`;
    case 'minimal':
      return `padding:10px 14px;border:0;border-bottom:2px solid ${accent};color:${accent};font-weight:${weight};text-align:left;`;
    case 'striped':
      return `padding:10px;border:1px solid #e2e8f0;background:${accent}0d;color:${accent};font-weight:${weight};`;
    case 'basic':
    default:
      return `padding:10px;border:1px solid #e2e8f0;background:#f8fafc;color:${accent};font-weight:${weight};`;
  }
}

function buildTdStyle(settings: EditorSettings, rowIndex: number): string {
  switch (settings.tableStyle) {
    case 'rounded':
      return `padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#374151;`;
    case 'minimal':
      return `padding:10px 14px;border:0;border-bottom:1px solid #e2e8f0;color:#374151;`;
    case 'striped':
      return `padding:10px;border:1px solid #e2e8f0;color:#374151;${rowIndex % 2 === 1 ? 'background:#f8fafc;' : ''}`;
    case 'basic':
    default:
      return `padding:10px;border:1px solid #e2e8f0;color:#374151;`;
  }
}

function buildImageStyle(settings: EditorSettings): string {
  const radius = settings.radius;
  switch (settings.imageStyle) {
    case 'shadow':
      return `display:block;max-width:100%;margin:18px auto;border-radius:${radius}px;box-shadow:0 4px 16px rgba(0,0,0,0.12);`;
    case 'border':
      return `display:block;max-width:100%;margin:18px auto;border-radius:${radius}px;border:1px solid #e2e8f0;`;
    case 'rounded':
      return `display:block;max-width:100%;margin:18px auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,0.08);`;
    case 'default':
    default:
      return `display:block;max-width:100%;margin:18px auto;border-radius:${radius}px;`;
  }
}

function setRenderer(settings: EditorSettings, theme: ThemeConfig) {
  const styles = theme.styles;
  const s = (style: string) => styleAttr(resolveStyle(style, settings));

  let h2Counter = 0;

  md.renderer.rules.heading_open = (tokens, idx) => {
    const tag = tokens[idx].tag as 'h1' | 'h2' | 'h3';
    const headingStyle = theme.defaultHeadingStyle;
    const baseStyle = tag === 'h1' ? styles.h1 : tag === 'h2' ? styles.h2 : styles.h3;

    if (tag === 'h2') {
      h2Counter++;
      const hStyle = buildHeadingStyle(tag, baseStyle, headingStyle, settings, h2Counter);
      let prefix = '';
      if (headingStyle === 'badge') {
        prefix = buildBadgePrefix(h2Counter, settings.accentColor);
      } else if (headingStyle === 'centered') {
        prefix = buildCenteredPrefix(h2Counter, settings.accentColor);
      }
      return `<${tag}${styleAttr(resolveStyle(hStyle, settings))}>${prefix}`;
    }

    const hStyle = buildHeadingStyle(tag, baseStyle, headingStyle, settings, 0);
    return `<${tag}${styleAttr(resolveStyle(hStyle, settings))}>`;
  };

  md.renderer.rules.paragraph_open = () => {
    let pStyle = resolveStyle(styles.paragraph, settings);
    if (settings.firstLineIndent) {
      pStyle += 'text-indent:2em;';
    }
    return `<p${styleAttr(pStyle)}>`;
  };

  md.renderer.rules.strong_open = () => {
    const strongStyle = resolveStyle(buildHighlightStrong(settings), settings);
    return `<strong${styleAttr(strongStyle)}>`;
  };

  md.renderer.rules.em_open = () => {
    const emStyle = resolveStyle(buildHighlightEm(settings), settings);
    return `<em${styleAttr(emStyle)}>`;
  };

  md.renderer.rules.blockquote_open = () => `<blockquote${s(enhanceBlockquote(styles.blockquote, settings))}>`;

  let listItemCounter = 0;

  md.renderer.rules.bullet_list_open = () => {
    listItemCounter = 0;
    return `<ul${styleAttr(resolveStyle(buildListStyle(settings, false), settings))}>`;
  };

  md.renderer.rules.ordered_list_open = () => {
    listItemCounter = 0;
    return `<ol${styleAttr(resolveStyle(buildListStyle(settings, true), settings))}>`;
  };

  md.renderer.rules.list_item_open = () => {
    const prefix = buildListItemPrefix(settings, listItemCounter, false);
    listItemCounter++;
    const liStyle = resolveStyle(styles.li, settings);
    if (prefix) {
      return `<li${styleAttr(liStyle)}>${prefix}`;
    }
    return `<li${styleAttr(liStyle)}>`;
  };

  md.renderer.rules.hr = () => `<hr${s(styles.hr)}>`;

  let tableRowIndex = 0;

  md.renderer.rules.table_open = () => {
    tableRowIndex = 0;
    return `<table${styleAttr(resolveStyle(buildTableStyle(settings), settings))}>`;
  };

  md.renderer.rules.th_open = () => `<th${styleAttr(resolveStyle(buildThStyle(settings), settings))}>`;

  md.renderer.rules.tr_open = () => {
    tableRowIndex++;
    return '<tr>';
  };

  md.renderer.rules.td_open = () => `<td${styleAttr(resolveStyle(buildTdStyle(settings, tableRowIndex), settings))}>`;

  md.renderer.rules.code_inline = (tokens, idx) => {
    return `<code${s(styles.code)}>${escapeHtml(tokens[idx].content)}</code>`;
  };

  md.renderer.rules.fence = (tokens, idx) => {
    const token = tokens[idx];
    const langLabel = token.info ? `<div style="margin:0 0 8px;color:#94a3b8;font-size:12px;text-align:right;">${escapeHtml(token.info)}</div>` : '';
    let codeContent = escapeHtml(token.content);

    if (settings.codeLineNumber) {
      const lines = token.content.split('\n');
      if (lines[lines.length - 1] === '') lines.pop();
      codeContent = lines.map((line, i) => {
        const lineNum = `<span style="display:inline-block;width:30px;color:#6b7280;text-align:right;margin-right:12px;user-select:none;">${i + 1}</span>`;
        return `${lineNum}${escapeHtml(line)}`;
      }).join('\n');
    }

    return `<pre${s(enhancePre(styles.pre, settings))}>${langLabel}<code style="font-family:inherit;color:inherit;">${codeContent}</code></pre>`;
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
    token.attrSet('style', resolveStyle(buildImageStyle(settings), settings));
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
