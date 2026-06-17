import type { ThemeConfig, ThemeId } from './types';

const baseArticle =
  'box-sizing:border-box;max-width:677px;margin:0 auto;padding:0 4px;color:#1f2937;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;';

const baseText = 'margin:var(--paragraph-gap) 0;font-size:var(--font-size);line-height:var(--line-height);';
const baseList = 'margin:14px 0;padding-left:1.35em;';
const baseCode =
  'font-family:"SFMono-Regular",Consolas,"Liberation Mono",monospace;font-size:.92em;';
const baseTable = 'width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;line-height:1.6;';

export const themes: ThemeConfig[] = [
  {
    id: 'wechat-clean',
    name: '微信清爽风',
    description: '留白清楚，绿色点缀，适合大多数公众号文章。',
    accent: '#16a34a',
    background: '#f6fbf8',
    styles: {
      article: baseArticle,
      h1: 'margin:28px 0 18px;padding:0 0 12px;border-bottom:2px solid var(--accent);font-size:24px;line-height:1.35;font-weight:800;color:#111827;',
      h2: 'margin:26px 0 14px;padding:0 0 0 12px;border-left:4px solid var(--accent);font-size:20px;line-height:1.45;font-weight:800;color:#111827;',
      h3: 'margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:800;color:var(--accent);',
      paragraph: `${baseText}color:#374151;`,
      strong: 'font-weight:800;color:var(--accent);',
      em: 'font-style:normal;color:var(--accent);',
      blockquote: `${baseText}padding:12px 16px;border-left:4px solid var(--accent);background:#f0fdf4;color:#365943;`,
      ul: `${baseList}color:#374151;`,
      ol: `${baseList}color:#374151;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:28px auto;border:0;border-top:2px solid var(--accent);opacity:.28;width:72%;',
      code: `padding:2px 6px;border-radius:4px;background:#ecfdf5;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:14px 16px;border-radius:8px;background:#10231a;color:#dcfce7;overflow:auto;font-size:13px;line-height:1.7;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:18px auto;border-radius:8px;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #bbf7d0;background:#f0fdf4;color:var(--accent);font-weight:800;',
      td: 'padding:10px;border:1px solid #dcfce7;color:#374151;'
    }
  },
  {
    id: 'tech-minimal',
    name: '技术极简风',
    description: '黑白灰结构，代码块更稳，适合技术复盘和教程。',
    accent: '#2563eb',
    background: '#f8fafc',
    styles: {
      article: `${baseArticle}color:#0f172a;`,
      h1: 'margin:28px 0 20px;font-size:25px;line-height:1.32;font-weight:900;color:#020617;',
      h2: 'margin:26px 0 14px;padding:8px 0;border-top:1px solid var(--accent);border-bottom:1px solid var(--accent);font-size:19px;line-height:1.45;font-weight:850;color:#0f172a;',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:800;color:var(--accent);',
      paragraph: `${baseText}color:#334155;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;color:var(--accent);',
      blockquote: `${baseText}padding:12px 16px;border-left:3px solid var(--accent);background:#f1f5f9;color:#475569;`,
      ul: `${baseList}color:#334155;`,
      ol: `${baseList}color:#334155;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:30px 0;border:0;border-top:1px dashed var(--accent);opacity:.55;',
      code: `padding:2px 6px;border-radius:4px;background:#e2e8f0;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:6px;background:#0f172a;color:#e2e8f0;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:18px auto;border:1px solid #e2e8f0;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #cbd5e1;background:#f1f5f9;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #e2e8f0;color:#334155;'
    }
  },
  {
    id: 'magazine-card',
    name: '杂志卡片风',
    description: '标题更有版面感，适合观点文、故事文和活动稿。',
    accent: '#d97706',
    background: '#fffaf3',
    styles: {
      article: `${baseArticle}color:#2f2a24;`,
      h1: 'margin:30px 0 20px;padding:18px 18px;border-radius:8px;background:#fff7ed;border:1px solid var(--accent);font-size:24px;line-height:1.35;font-weight:900;color:var(--accent);',
      h2: 'margin:28px 0 15px;padding:10px 14px;border-radius:6px;background:#fffbeb;border-left:5px solid var(--accent);font-size:19px;line-height:1.45;font-weight:850;color:var(--accent);',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:850;color:var(--accent);',
      paragraph: `${baseText}color:#44403c;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;color:var(--accent);background:#fef3c7;',
      blockquote: `${baseText}padding:14px 16px;border-radius:8px;background:#fff7ed;border:1px solid var(--accent);color:#57534e;`,
      ul: `${baseList}color:#44403c;`,
      ol: `${baseList}color:#44403c;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:30px auto;border:0;height:2px;background:var(--accent);opacity:.35;width:86%;',
      code: `padding:2px 6px;border-radius:4px;background:#ffedd5;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:8px;background:#2f2418;color:#fff7ed;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:20px auto;border-radius:10px;',
      table: 'width:100%;border-collapse:separate;border-spacing:0;margin:18px 0;font-size:14px;line-height:1.6;',
      th: 'padding:10px;border:1px solid #fed7aa;background:#fff7ed;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #ffedd5;color:#44403c;'
    }
  },
  {
    id: 'ink-note',
    name: '墨色札记风',
    description: '克制、耐读，适合生活随笔、复盘和长文。',
    accent: '#334155',
    background: '#f7f5ef',
    styles: {
      article: `${baseArticle}color:#292524;`,
      h1: 'margin:30px 0 18px;font-size:25px;line-height:1.36;font-weight:900;color:#1c1917;',
      h2: 'margin:28px 0 15px;padding:0 0 8px;border-bottom:1px solid var(--accent);font-size:19px;line-height:1.5;font-weight:850;color:var(--accent);',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.55;font-weight:800;color:var(--accent);',
      paragraph: `${baseText}color:#44403c;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;color:#57534e;background:#ece8dc;',
      blockquote: `${baseText}padding:12px 16px;background:#f2eee4;border-left:4px solid var(--accent);color:#57534e;`,
      ul: `${baseList}color:#44403c;`,
      ol: `${baseList}color:#44403c;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:30px auto;border:0;border-top:1px solid var(--accent);opacity:.45;width:64%;',
      code: `padding:2px 6px;border-radius:4px;background:#e7e5e4;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:6px;background:#292524;color:#fafaf9;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:20px auto;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #d6d3d1;background:#f5f5f4;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #e7e5e4;color:#44403c;'
    }
  },
  {
    id: 'blueprint',
    name: '蓝图说明风',
    description: '模块边界清楚，适合教程、方案、产品说明。',
    accent: '#0284c7',
    background: '#f0f9ff',
    styles: {
      article: `${baseArticle}color:#0f172a;`,
      h1: 'margin:28px 0 18px;padding:14px 16px;border:1px solid var(--accent);background:#e0f2fe;font-size:24px;line-height:1.35;font-weight:900;color:var(--accent);',
      h2: 'margin:26px 0 14px;padding:9px 12px;background:#f0f9ff;border-left:5px solid var(--accent);font-size:19px;line-height:1.45;font-weight:850;color:#0f172a;',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:850;color:var(--accent);',
      paragraph: `${baseText}color:#334155;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;color:var(--accent);',
      blockquote: `${baseText}padding:12px 16px;border:1px dashed var(--accent);background:#f0f9ff;color:#334155;`,
      ul: `${baseList}color:#334155;`,
      ol: `${baseList}color:#334155;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:28px 0;border:0;border-top:2px dotted var(--accent);opacity:.45;',
      code: `padding:2px 6px;border-radius:4px;background:#e0f2fe;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:6px;background:#082f49;color:#e0f2fe;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:18px auto;border-radius:6px;border:1px solid #bae6fd;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #bae6fd;background:#e0f2fe;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #e0f2fe;color:#334155;'
    }
  },
  {
    id: 'warm-column',
    name: '暖色专栏风',
    description: '柔和、亲近，适合个人成长、职场故事和日常观察。',
    accent: '#dc2626',
    background: '#fff7f3',
    styles: {
      article: `${baseArticle}color:#3f2a24;`,
      h1: 'margin:30px 0 18px;font-size:24px;line-height:1.38;font-weight:900;color:#3f2a24;',
      h2: 'margin:26px 0 14px;padding:0 0 0 12px;border-left:5px solid var(--accent);font-size:19px;line-height:1.48;font-weight:850;color:var(--accent);',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:850;color:var(--accent);',
      paragraph: `${baseText}color:#51413b;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;background:#fee2e2;color:var(--accent);',
      blockquote: `${baseText}padding:14px 16px;border-radius:6px;background:#fff1f2;color:#51413b;border-left:4px solid var(--accent);`,
      ul: `${baseList}color:#51413b;`,
      ol: `${baseList}color:#51413b;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:30px auto;border:0;border-top:2px solid var(--accent);opacity:.28;width:70%;',
      code: `padding:2px 6px;border-radius:4px;background:#fee2e2;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:8px;background:#451a1a;color:#fee2e2;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:20px auto;border-radius:8px;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #fecaca;background:#fff1f2;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #fee2e2;color:#51413b;'
    }
  },
  {
    id: 'bold-card',
    name: '重点卡片风',
    description: '强调观点和金句，适合清单文、方法论和观点稿。',
    accent: '#7c3aed',
    background: '#faf7ff',
    styles: {
      article: `${baseArticle}color:#312e36;`,
      h1: 'margin:30px 0 20px;padding:18px 16px;border-radius:10px;background:var(--accent);font-size:24px;line-height:1.36;font-weight:900;color:#ffffff;',
      h2: 'margin:28px 0 15px;padding:10px 14px;border-radius:8px;background:#f5f3ff;border:1px solid var(--accent);font-size:19px;line-height:1.45;font-weight:850;color:var(--accent);',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:850;color:var(--accent);',
      paragraph: `${baseText}color:#4b4654;`,
      strong: 'font-weight:850;color:var(--accent);',
      em: 'font-style:normal;color:var(--accent);',
      blockquote: `${baseText}padding:14px 16px;border-radius:8px;background:#f5f3ff;border:1px solid var(--accent);color:#4b4654;`,
      ul: `${baseList}color:#4b4654;`,
      ol: `${baseList}color:#4b4654;`,
      li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
      hr: 'margin:30px auto;border:0;height:6px;border-radius:999px;background:var(--accent);opacity:.22;width:56%;',
      code: `padding:2px 6px;border-radius:4px;background:#ede9fe;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:8px;background:#2e1065;color:#ede9fe;overflow:auto;font-size:13px;line-height:1.75;',
      link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
      image: 'display:block;max-width:100%;margin:20px auto;border-radius:10px;',
      table: baseTable,
      th: 'padding:10px;border:1px solid #ddd6fe;background:#f5f3ff;color:var(--accent);font-weight:850;',
      td: 'padding:10px;border:1px solid #ede9fe;color:#4b4654;'
    }
  }
];

export function getTheme(themeId: ThemeId): ThemeConfig {
  return themes.find((theme) => theme.id === themeId) ?? themes[0];
}
