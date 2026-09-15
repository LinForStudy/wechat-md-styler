import { defineStore } from 'pinia';
import type { EditorSettings, LocalDraft, ThemeId } from '../types';
import { sampleMarkdown } from '../sample';

const settingsKey = 'wechat-md-styler:settings';
const draftKey = 'wechat-md-styler:draft';
const draftsKey = 'wechat-md-styler:drafts';
const maxDrafts = 10;

const defaultSettings: EditorSettings = {
  themeId: 'wechat-clean',
  fontSize: 16,
  lineHeight: 1.85,
  paragraphGap: 14,
  accentColor: '#16a34a',
  autoSave: true,
  titleWeight: 800,
  radius: 8,
  quoteStyle: 'bar',
  codeStyle: 'dark',
  firstLineIndent: false,
  highlightStyle: 'bold-color',
  listStyle: 'default',
  tableStyle: 'basic',
  codeLineNumber: false,
  imageStyle: 'default'
};

function nowLabel() {
  return new Date().toLocaleString('zh-CN', { hour12: false });
}

function extractTitle(markdown: string): string {
  const heading = markdown.split('\n').find((line) => /^#\s+/.test(line.trim()));
  const title = heading?.replace(/^#\s+/, '').trim() || markdown.trim().split('\n')[0]?.trim() || '未命名草稿';
  return title.slice(0, 28);
}

function loadSettings(): EditorSettings {
  const raw = localStorage.getItem(settingsKey);
  if (!raw) return defaultSettings;

  try {
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

function loadDrafts(): LocalDraft[] {
  const raw = localStorage.getItem(draftsKey);
  if (!raw) return [];

  try {
    const drafts = JSON.parse(raw) as LocalDraft[];
    return Array.isArray(drafts) ? drafts.slice(0, maxDrafts) : [];
  } catch {
    return [];
  }
}

function persistDrafts(drafts: LocalDraft[]) {
  localStorage.setItem(draftsKey, JSON.stringify(drafts.slice(0, maxDrafts)));
}

export const useEditorStore = defineStore('editor', {
  state: () => ({
    markdown: localStorage.getItem(draftKey) || sampleMarkdown,
    settings: loadSettings(),
    drafts: loadDrafts(),
    lastSavedAt: localStorage.getItem(draftKey) ? Date.now() : 0
  }),
  actions: {
    setMarkdown(value: string) {
      this.markdown = value;
      if (this.settings.autoSave) {
        this.persistCurrentDraft();
      }
    },
    loadSample() {
      this.setMarkdown(sampleMarkdown);
    },
    clearMarkdown() {
      this.markdown = '';
      localStorage.removeItem(draftKey);
      this.lastSavedAt = 0;
    },
    setTheme(themeId: ThemeId, accentColor: string) {
      this.settings.themeId = themeId;
      this.settings.accentColor = accentColor;
      this.persistSettings();
      if (this.settings.autoSave) this.persistCurrentDraft();
    },
    updateSettings(patch: Partial<EditorSettings>) {
      this.settings = { ...this.settings, ...patch };
      this.persistSettings();
      if (this.settings.autoSave) this.persistCurrentDraft();
    },
    persistSettings() {
      localStorage.setItem(settingsKey, JSON.stringify(this.settings));
    },
    persistCurrentDraft() {
      localStorage.setItem(draftKey, this.markdown);
      this.lastSavedAt = Date.now();
    },
    saveDraft() {
      const draft: LocalDraft = {
        id: `${Date.now()}`,
        title: extractTitle(this.markdown),
        markdown: this.markdown,
        settings: this.settings,
        updatedAt: Date.now()
      };
      this.drafts = [draft, ...this.drafts.filter((item) => item.markdown !== draft.markdown)].slice(0, maxDrafts);
      persistDrafts(this.drafts);
      this.persistCurrentDraft();
      return `${draft.title} · ${nowLabel()}`;
    },
    loadDraft(id: string) {
      const draft = this.drafts.find((item) => item.id === id);
      if (!draft) return;
      this.markdown = draft.markdown;
      this.settings = { ...defaultSettings, ...draft.settings };
      this.persistSettings();
      this.persistCurrentDraft();
    },
    removeDraft(id: string) {
      this.drafts = this.drafts.filter((item) => item.id !== id);
      persistDrafts(this.drafts);
    }
  }
});


