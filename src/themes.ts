import type { ThemeConfig, ThemeId } from './types';

const baseArticle =
  'box-sizing:border-box;max-width:677px;margin:0 auto;padding:0 4px;color:#1f2937;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;';
const baseText = 'margin:var(--paragraph-gap) 0;font-size:var(--font-size);line-height:var(--line-height);';
const baseList = 'margin:14px 0;padding-left:1.35em;';
const baseCode = 'font-family:"SFMono-Regular",Consolas,"Liberation Mono",monospace;font-size:.92em;';
const baseTable = 'width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;line-height:1.6;';

function createTheme(config: Omit<ThemeConfig, 'styles'> & { styles: Partial<ThemeConfig['styles']> }): ThemeConfig {
  const defaults: ThemeConfig['styles'] = {
    article: baseArticle,
    h1: 'margin:28px 0 18px;padding:0 0 12px;border-bottom:2px solid var(--accent);font-size:24px;line-height:1.35;font-weight:var(--heading-weight);color:#111827;',
    h2: 'margin:26px 0 14px;padding:0 0 0 12px;border-left:4px solid var(--accent);font-size:20px;line-height:1.45;font-weight:var(--heading-weight);color:#111827;',
    h3: 'margin:22px 0 12px;font-size:17px;line-height:1.5;font-weight:var(--heading-weight);color:var(--accent);',
    paragraph: `${baseText}color:#374151;`,
    strong: 'font-weight:var(--heading-weight);color:var(--accent);',
    em: 'font-style:normal;color:var(--accent);',
    blockquote: `${baseText}padding:12px 16px;border-left:4px solid var(--accent);background:#f8fafc;color:#475569;`,
    ul: `${baseList}color:#374151;`,
    ol: `${baseList}color:#374151;`,
    li: `margin:8px 0;font-size:var(--font-size);line-height:var(--line-height);`,
    hr: 'margin:28px auto;border:0;border-top:2px solid var(--accent);opacity:.28;width:72%;',
    code: `padding:2px 6px;border-radius:var(--radius);background:#f1f5f9;color:var(--accent);${baseCode}`,
    pre: 'margin:18px 0;padding:14px 16px;border-radius:var(--radius);background:#111827;color:#e5e7eb;overflow:auto;font-size:13px;line-height:1.7;',
    link: 'color:var(--accent);text-decoration:none;border-bottom:1px solid var(--accent);',
    image: 'display:block;max-width:100%;margin:18px auto;border-radius:var(--radius);',
    table: baseTable,
    th: 'padding:10px;border:1px solid #e2e8f0;background:#f8fafc;color:var(--accent);font-weight:var(--heading-weight);',
    td: 'padding:10px;border:1px solid #e2e8f0;color:#374151;'
  };

  return { ...config, styles: { ...defaults, ...config.styles } };
}

export const themes: ThemeConfig[] = [
  createTheme({
    id: 'wechat-clean',
    name: '清爽默认',
    description: '留白清楚，绿色点缀，稳妥耐看。',
    scene: '大多数公众号文章',
    accent: '#16a34a',
    background: '#f6fbf8',
    defaultHeadingStyle: 'underline',
    defaultListStyle: 'dot',
    defaultTableStyle: 'basic',
    defaultImageStyle: 'rounded',
    styles: {
      blockquote: `${baseText}padding:12px 16px;border-left:4px solid var(--accent);background:#f0fdf4;color:#365943;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#ecfdf5;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:14px 16px;border-radius:var(--radius);background:#10231a;color:#dcfce7;overflow:auto;font-size:13px;line-height:1.7;',
      th: 'padding:10px;border:1px solid #bbf7d0;background:#f0fdf4;color:var(--accent);font-weight:var(--heading-weight);',
      td: 'padding:10px;border:1px solid #dcfce7;color:#374151;'
    }
  }),
  createTheme({
    id: 'tech-minimal',
    name: '技术极简',
    description: '黑白灰结构，代码块更清晰。',
    scene: '技术教程、代码文章、工具说明',
    accent: '#2563eb',
    background: '#f8fafc',
    defaultHeadingStyle: 'minimal',
    defaultListStyle: 'dash',
    defaultTableStyle: 'minimal',
    defaultImageStyle: 'shadow',
    styles: {
      article: `${baseArticle}color:#0f172a;`,
      h1: 'margin:28px 0 20px;font-size:25px;line-height:1.32;font-weight:var(--heading-weight);color:#020617;',
      h2: 'margin:26px 0 14px;padding:8px 0;border-top:1px solid var(--accent);border-bottom:1px solid var(--accent);font-size:19px;line-height:1.45;font-weight:var(--heading-weight);color:#0f172a;',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.5;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#334155;`,
      blockquote: `${baseText}padding:12px 16px;border-left:3px solid var(--accent);background:#f1f5f9;color:#475569;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#e2e8f0;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#0f172a;color:#e2e8f0;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'magazine-card',
    name: '杂志卡片',
    description: '标题有版面感，段落更像专栏。',
    scene: '观点文、故事文、品牌文章',
    accent: '#d97706',
    background: '#fffaf3',
    defaultHeadingStyle: 'badge',
    defaultListStyle: 'number-circle',
    defaultTableStyle: 'rounded',
    defaultImageStyle: 'shadow',
    styles: {
      article: `${baseArticle}color:#2f2a24;`,
      h1: 'margin:30px 0 20px;padding:18px;border-radius:var(--radius);background:#fff7ed;border:1px solid var(--accent);font-size:24px;line-height:1.35;font-weight:var(--heading-weight);color:var(--accent);',
      h2: 'margin:28px 0 15px;padding:10px 14px;border-radius:var(--radius);background:#fffbeb;border-left:5px solid var(--accent);font-size:19px;line-height:1.45;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#44403c;`,
      blockquote: `${baseText}padding:14px 16px;border-radius:var(--radius);background:#fff7ed;border:1px solid var(--accent);color:#57534e;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#ffedd5;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#2f2418;color:#fff7ed;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'ink-longform',
    name: '墨色长文',
    description: '克制、耐读，适合长时间阅读。',
    scene: '深度文章、复盘、随笔',
    accent: '#334155',
    background: '#f7f5ef',
    defaultHeadingStyle: 'centered',
    defaultListStyle: 'default',
    defaultTableStyle: 'basic',
    defaultImageStyle: 'default',
    styles: {
      article: `${baseArticle}color:#292524;`,
      h1: 'margin:30px 0 18px;font-size:25px;line-height:1.36;font-weight:var(--heading-weight);color:#1c1917;',
      h2: 'margin:28px 0 15px;padding:0 0 8px;border-bottom:1px solid var(--accent);font-size:19px;line-height:1.5;font-weight:var(--heading-weight);color:var(--accent);',
      h3: 'margin:22px 0 12px;font-size:16px;line-height:1.55;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#44403c;`,
      blockquote: `${baseText}padding:12px 16px;background:#f2eee4;border-left:4px solid var(--accent);color:#57534e;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#e7e5e4;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#292524;color:#fafaf9;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'blueprint',
    name: '蓝图说明',
    description: '模块边界清晰，说明感强。',
    scene: '产品说明、方案、教程',
    accent: '#0284c7',
    background: '#f0f9ff',
    defaultHeadingStyle: 'leftbar',
    defaultListStyle: 'check',
    defaultTableStyle: 'striped',
    defaultImageStyle: 'border',
    styles: {
      article: `${baseArticle}color:#0f172a;`,
      h1: 'margin:28px 0 18px;padding:14px 16px;border:1px solid var(--accent);background:#e0f2fe;font-size:24px;line-height:1.35;font-weight:var(--heading-weight);color:var(--accent);',
      h2: 'margin:26px 0 14px;padding:9px 12px;background:#f0f9ff;border-left:5px solid var(--accent);font-size:19px;line-height:1.45;font-weight:var(--heading-weight);color:#0f172a;',
      paragraph: `${baseText}color:#334155;`,
      blockquote: `${baseText}padding:12px 16px;border:1px dashed var(--accent);background:#f0f9ff;color:#334155;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#e0f2fe;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#082f49;color:#e0f2fe;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'warm-column',
    name: '暖色专栏',
    description: '柔和亲近，适合个人表达。',
    scene: '个人成长、职场故事、生活记录',
    accent: '#dc2626',
    background: '#fff7f3',
    defaultHeadingStyle: 'leftbar',
    defaultListStyle: 'dot',
    defaultTableStyle: 'basic',
    defaultImageStyle: 'rounded',
    styles: {
      article: `${baseArticle}color:#3f2a24;`,
      h1: 'margin:30px 0 18px;font-size:24px;line-height:1.38;font-weight:var(--heading-weight);color:#3f2a24;',
      h2: 'margin:26px 0 14px;padding:0 0 0 12px;border-left:5px solid var(--accent);font-size:19px;line-height:1.48;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#51413b;`,
      blockquote: `${baseText}padding:14px 16px;border-radius:var(--radius);background:#fff1f2;color:#51413b;border-left:4px solid var(--accent);`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#fee2e2;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#451a1a;color:#fee2e2;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'bold-card',
    name: '重点卡片',
    description: '重点突出，卡片感更强。',
    scene: '清单文、方法论、知识点总结',
    accent: '#7c3aed',
    background: '#faf7ff',
    defaultHeadingStyle: 'badge',
    defaultListStyle: 'number-circle',
    defaultTableStyle: 'rounded',
    defaultImageStyle: 'shadow',
    styles: {
      article: `${baseArticle}color:#312e36;`,
      h1: 'margin:30px 0 20px;padding:18px 16px;border-radius:var(--radius);background:var(--accent);font-size:24px;line-height:1.36;font-weight:var(--heading-weight);color:#ffffff;',
      h2: 'margin:28px 0 15px;padding:10px 14px;border-radius:var(--radius);background:#f5f3ff;border:1px solid var(--accent);font-size:19px;line-height:1.45;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#4b4654;`,
      blockquote: `${baseText}padding:14px 16px;border-radius:var(--radius);background:#f5f3ff;border:1px solid var(--accent);color:#4b4654;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#ede9fe;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#2e1065;color:#ede9fe;overflow:auto;font-size:13px;line-height:1.75;'
    }
  }),
  createTheme({
    id: 'reportage-record',
    name: '报道纪实',
    description: '新闻感排版，层次克制。',
    scene: '新闻感、访谈、项目纪实',
    accent: '#1d4ed8',
    background: '#f6f8fb',
    defaultHeadingStyle: 'centered',
    defaultListStyle: 'dash',
    defaultTableStyle: 'striped',
    defaultImageStyle: 'border',
    styles: {
      article: `${baseArticle}color:#1f2937;`,
      h1: 'margin:30px 0 18px;padding:0 0 14px;border-bottom:3px double var(--accent);font-size:26px;line-height:1.34;font-weight:var(--heading-weight);color:#111827;',
      h2: 'margin:28px 0 14px;padding:8px 0;border-top:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;font-size:19px;line-height:1.45;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#334155;`,
      blockquote: `${baseText}padding:12px 16px;border-left:4px solid var(--accent);background:#eff6ff;color:#334155;`
    }
  }),
  createTheme({
    id: 'reading-notes',
    name: '读书笔记',
    description: '纸感、摘录感，适合沉淀。',
    scene: '书摘、笔记、学习总结',
    accent: '#8a3f16',
    background: '#fbf7ef',
    defaultHeadingStyle: 'minimal',
    defaultListStyle: 'default',
    defaultTableStyle: 'minimal',
    defaultImageStyle: 'default',
    styles: {
      article: `${baseArticle}color:#3f3328;font-family:"Songti SC","SimSun","PingFang SC",serif;`,
      h1: 'margin:30px 0 18px;font-size:25px;line-height:1.42;font-weight:var(--heading-weight);color:#3f2416;',
      h2: 'margin:26px 0 14px;padding:0 0 8px;border-bottom:1px dashed var(--accent);font-size:19px;line-height:1.5;font-weight:var(--heading-weight);color:var(--accent);',
      paragraph: `${baseText}color:#4b3a2f;`,
      blockquote: `${baseText}padding:14px 16px;background:#f7efe2;border-left:0;border-top:1px solid #d9b99b;border-bottom:1px solid #d9b99b;color:#5b4638;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#efe3d2;color:var(--accent);${baseCode}`
    }
  }),
  createTheme({
    id: 'knowledge-card',
    name: '知识卡片',
    description: '要点块清晰，信息密度更高。',
    scene: '科普、课程笔记、知识拆解',
    accent: '#0ea5e9',
    background: '#f0f9ff',
    defaultHeadingStyle: 'boxed',
    defaultListStyle: 'check',
    defaultTableStyle: 'striped',
    defaultImageStyle: 'rounded',
    styles: {
      article: `${baseArticle}color:#0f172a;`,
      h1: 'margin:28px 0 18px;padding:16px;border-radius:var(--radius);background:#e0f2fe;color:#075985;font-size:24px;line-height:1.35;font-weight:var(--heading-weight);',
      h2: 'margin:26px 0 14px;padding:10px 12px;border-radius:var(--radius);background:#f0f9ff;border:1px solid #bae6fd;color:#0369a1;font-size:19px;line-height:1.45;font-weight:var(--heading-weight);',
      paragraph: `${baseText}color:#334155;`,
      blockquote: `${baseText}padding:14px 16px;border-radius:var(--radius);background:#eff6ff;border-left:4px solid var(--accent);color:#1e3a8a;`,
      code: `padding:2px 6px;border-radius:var(--radius);background:#e0f2fe;color:var(--accent);${baseCode}`,
      pre: 'margin:18px 0;padding:15px 16px;border-radius:var(--radius);background:#082f49;color:#e0f2fe;overflow:auto;font-size:13px;line-height:1.75;'
    }
  })
];

export function getTheme(themeId: ThemeId): ThemeConfig {
  return themes.find((theme) => theme.id === themeId) ?? themes[0];
}
