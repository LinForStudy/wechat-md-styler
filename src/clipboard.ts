import { htmlToPlainText } from './markdown';

export async function copyRichHtml(html: string): Promise<'rich' | 'plain'> {
  const plainText = htmlToPlainText(html);

  if ('ClipboardItem' in window && navigator.clipboard?.write) {
    const ClipboardItemCtor = window.ClipboardItem;
    await navigator.clipboard.write([
      new ClipboardItemCtor({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([plainText], { type: 'text/plain' })
      })
    ]);
    return 'rich';
  }

  await navigator.clipboard.writeText(plainText);
  return 'plain';
}

export function downloadHtml(html: string) {
  const documentHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>公众号排版导出</title></head><body>${html}</body></html>`;
  const blob = new Blob([documentHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `wechat-article-${new Date().toISOString().slice(0, 10)}.html`;
  link.click();
  URL.revokeObjectURL(url);
}
