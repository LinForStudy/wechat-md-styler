import { defineStore } from 'pinia';
import type { EditorSettings, ThemeId } from '../types';
import { sampleMarkdown } from '../sample';

const settingsKey = 'wechat-md-styler:settings';
const draftKey = 'wechat-md-styler:draft';

const defaultSettings: EditorSettings = {
  themeId: 'wechat-clean',
  fontSize: 16,
  lineHeight: 1.85,
  paragraphGap: 14,
  accentColor: '#16a34a',
  autoSave: false
};

function loadSettings(): EditorSettings {
  const raw = localStorage.getItem(settingsKey);
  if (!raw) return defaultSettings;

  try {
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

export const useEditorStore = defineStore('editor', {
  state: () => ({
    markdown: localStorage.getItem(draftKey) || sampleMarkdown,
    settings: loadSettings()
  }),
  actions: {
    setMarkdown(value: string) {
      this.markdown = value;
      if (this.settings.autoSave) {
        localStorage.setItem(draftKey, value);
      }
    },
    loadSample() {
      this.setMarkdown(sampleMarkdown);
    },
    clearMarkdown() {
      this.setMarkdown('');
      localStorage.removeItem(draftKey);
    },
    setTheme(themeId: ThemeId, accentColor: string) {
      this.settings.themeId = themeId;
      this.settings.accentColor = accentColor;
      this.persistSettings();
    },
    updateSettings(patch: Partial<EditorSettings>) {
      this.settings = { ...this.settings, ...patch };
      this.persistSettings();
      if (this.settings.autoSave) {
        localStorage.setItem(draftKey, this.markdown);
      }
    },
    persistSettings() {
      localStorage.setItem(settingsKey, JSON.stringify(this.settings));
    }
  }
});
