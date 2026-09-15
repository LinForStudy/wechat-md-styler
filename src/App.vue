<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { copyRichHtml, downloadHtml } from './clipboard';
import { normalizeEditedHtml, renderMarkdown } from './markdown';
import { useEditorStore } from './stores/editor';
import { getTheme, themes } from './themes';
import type { ThemeId } from './types';

const store = useEditorStore();
const { markdown, settings, drafts, lastSavedAt } = storeToRefs(store);
const fileInput = ref<HTMLInputElement | null>(null);
const markdownInput = ref<HTMLTextAreaElement | null>(null);
const preview = ref<HTMLElement | null>(null);
const editedHtml = ref('');
const copyStatus = ref('');
const errorMessage = ref('');

const renderedHtml = computed(() => renderMarkdown(markdown.value, settings.value));
const activeTheme = computed(() => getTheme(settings.value.themeId));

const outputHtml = computed(() => editedHtml.value || renderedHtml.value);
const previewKey = computed(
  () => `${settings.value.themeId}-${settings.value.accentColor}-${settings.value.fontSize}-${settings.value.lineHeight}-${settings.value.paragraphGap}-${settings.value.highlightStyle}-${settings.value.listStyle}-${settings.value.tableStyle}-${settings.value.imageStyle}-${settings.value.firstLineIndent}-${settings.value.codeLineNumber}`
);

const stats = computed(() => {
  const text = markdown.value.trim();
  const compact = text.replace(/\s/g, '');
  const paragraphs = text ? text.split(/\n\s*\n/).filter((part) => part.trim()).length : 0;
  const headings = markdown.value.split('\n').filter((line) => /^#{1,6}\s+/.test(line.trim())).length;
  const readingMinutes = Math.max(1, Math.ceil(compact.length / 450));
  return { chars: compact.length, paragraphs, headings, readingMinutes };
});

const autoSaveText = computed(() => {
  if (!settings.value.autoSave) return '自动保存已关闭';
  if (!lastSavedAt.value) return '等待保存';
  return `已自动保存 ${new Date(lastSavedAt.value).toLocaleTimeString('zh-CN', { hour12: false })}`;
});

watch(
  renderedHtml,
  async (value) => {
    editedHtml.value = value;
    await nextTick();
  },
  { immediate: true }
);

function updateMarkdown(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  store.setMarkdown(target.value);
}

function openFilePicker() {
  fileInput.value?.click();
}

async function importMarkdown(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const text = await file.text();
  store.setMarkdown(text);
  input.value = '';
  copyStatus.value = '已导入 Markdown 文件。';
}

function selectTheme(themeId: ThemeId) {
  const theme = getTheme(themeId);
  store.setTheme(theme.id, theme.accent);
}

function syncEditedHtml() {
  editedHtml.value = normalizeEditedHtml(preview.value, renderedHtml.value);
}

function saveDraft() {
  const label = store.saveDraft();
  copyStatus.value = `草稿已保存：${label}`;
  errorMessage.value = '';
}


function deleteDraft(id: string, title: string) {
  if (!window.confirm('确定删除草稿：' + title + '？')) return;
  store.removeDraft(id);
  copyStatus.value = '草稿已删除。';
  errorMessage.value = '';
}
function clearWithConfirm() {
  if (!markdown.value.trim()) return;
  if (window.confirm('确定清空当前内容吗？已保存的历史草稿不会删除。')) {
    store.clearMarkdown();
    copyStatus.value = '当前编辑区已清空。';
    errorMessage.value = '';
  }
}

async function copyToWechat() {
  errorMessage.value = '';
  copyStatus.value = '';
  syncEditedHtml();
  if (!markdown.value.trim() && !preview.value?.innerText.trim()) {
    errorMessage.value = '内容为空，先粘贴 Markdown 或载入示例。';
    return;
  }
  try {
    const mode = await copyRichHtml(outputHtml.value);
    copyStatus.value = mode === 'rich' ? '已复制富文本，可粘贴到公众号后台。' : '已复制纯文本。';
  } catch {
    errorMessage.value = '复制失败，请在预览区全选后手动复制。';
  }
}

function exportHtml() {
  syncEditedHtml();
  downloadHtml(outputHtml.value);
}

function resetStatus() {
  copyStatus.value = '';
  errorMessage.value = '';
}

function formatDraftTime(value: number) {
  return new Date(value).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
}
</script>

<template>
  <main class="app-shell" :style="{ '--active-accent': settings.accentColor }">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">轻排</span>
        <div>
          <h1>轻松排</h1>
          <p>免费的公众号排版小工具，纯前端开源，不登录，不上传，不需要 token。</p>
        </div>
      </div>

      <div class="actions">
        <input ref="fileInput" class="sr-only" type="file" accept=".md,.markdown,.txt" @change="importMarkdown" />
        <button class="icon-button ghost" title="导入 Markdown 文件" @click="openFilePicker">导入</button>
        <button class="icon-button ghost" title="载入示例内容" @click="store.loadSample()">示例</button>
        <button class="icon-button ghost" title="保存草稿" @click="saveDraft">保存草稿</button>
        <button class="icon-button ghost danger" title="清空编辑器" @click="clearWithConfirm">清空</button>
        <button class="icon-button secondary" title="导出 HTML 文件" @click="exportHtml">导出 HTML</button>
        <button class="icon-button primary" title="复制富文本到微信公众号后台" @click="copyToWechat">复制到公众号</button>
      </div>
    </header>

    <section class="status-row" aria-live="polite">
      <span class="privacy-dot"></span>
      <span>本地浏览器实时转换，适合开源发布到 GitHub Pages / Gitee Pages，也可作为 Chrome 插件使用。</span>
      <span class="auto-save-text">{{ autoSaveText }}</span>
      <strong v-if="copyStatus" class="success">{{ copyStatus }}</strong>
      <strong v-if="errorMessage" class="error">{{ errorMessage }}</strong>
    </section>

    <section class="workspace">
      <aside class="editor-pane pane">
        <div class="pane-header">
          <div>
            <h2>Markdown 输入</h2>
            <p>粘贴整篇文章，支持标题、引用、列表、代码块和表格。</p>
          </div>
          <span>{{ stats.chars }} 字符</span>
        </div>
        <textarea
          ref="markdownInput"
          class="markdown-input"
          spellcheck="false"
          :value="markdown"
          placeholder="把 Markdown 粘贴到这里..."
          @input="updateMarkdown"
          @focus="resetStatus"
        ></textarea>
      </aside>

      <section class="preview-pane pane">
        <div class="pane-header">
          <div>
            <h2>公众号预览</h2>
            <p>预览区可直接微调文字，复制时会使用调整后的内容。</p>
          </div>
          <span :style="{ color: settings.accentColor }">{{ activeTheme.name }}</span>
        </div>
        <div class="phone-frame" :style="{ background: activeTheme.background }">
          <article
            :key="previewKey"
            ref="preview"
            class="wechat-preview"
            contenteditable="true"
            :innerHTML="outputHtml"
            @input="syncEditedHtml"
            @focus="resetStatus"
          ></article>
        </div>
      </section>

      <aside class="settings-pane pane">
        <div class="pane-header compact">
          <div>
            <h2>样式面板</h2>
            <p>多主题模板和公众号复制参数。</p>
          </div>
        </div>

        <div class="settings-content">
          <div class="setting-group">
            <h3>主题模板</h3>
            <button
              v-for="theme in themes"
              :key="theme.id"
              class="theme-card"
              :class="{ active: settings.themeId === theme.id }"
              :style="{ '--active-accent': theme.accent }"
              type="button"
              @click="selectTheme(theme.id)"
            >
              <span class="theme-swatch" :style="{ background: theme.accent }"></span>
              <span>
                <strong>{{ theme.name }}</strong>
                <small>{{ theme.description }} {{ theme.scene }}</small>
              </span>
            </button>
          </div>

          <div class="setting-group">
            <h3>排版参数</h3>
            <label>
              字号
              <input type="range" min="14" max="20" :value="settings.fontSize" @input="store.updateSettings({ fontSize: Number(($event.target as HTMLInputElement).value) })" />
              <span>{{ settings.fontSize }}px</span>
            </label>
            <label>
              行距
              <input type="range" min="1.5" max="2.2" step="0.05" :value="settings.lineHeight" @input="store.updateSettings({ lineHeight: Number(($event.target as HTMLInputElement).value) })" />
              <span>{{ settings.lineHeight.toFixed(2) }}</span>
            </label>
            <label>
              段间距
              <input type="range" min="8" max="26" :value="settings.paragraphGap" @input="store.updateSettings({ paragraphGap: Number(($event.target as HTMLInputElement).value) })" />
              <span>{{ settings.paragraphGap }}px</span>
            </label>
            <label class="color-row">
              主色调
              <input type="color" :value="settings.accentColor" @input="store.updateSettings({ accentColor: ($event.target as HTMLInputElement).value })" />
            </label>
          </div>

          <div class="setting-group">
            <h3>样式增强</h3>
            <label class="select-row">
              强调样式
              <select :value="settings.highlightStyle" @change="store.updateSettings({ highlightStyle: ($event.target as HTMLSelectElement).value as any })">
                <option value="bold-color">加粗变色</option>
                <option value="underline">下划线</option>
                <option value="background">底色高亮</option>
                <option value="none">仅加粗</option>
              </select>
            </label>
            <label class="select-row">
              列表样式
              <select :value="settings.listStyle" @change="store.updateSettings({ listStyle: ($event.target as HTMLSelectElement).value as any })">
                <option value="default">默认</option>
                <option value="dot">圆点</option>
                <option value="dash">短横线</option>
                <option value="number-circle">圆圈编号</option>
                <option value="check">勾选</option>
              </select>
            </label>
            <label class="select-row">
              表格样式
              <select :value="settings.tableStyle" @change="store.updateSettings({ tableStyle: ($event.target as HTMLSelectElement).value as any })">
                <option value="basic">基础边框</option>
                <option value="striped">斑马纹</option>
                <option value="rounded">圆角无边框</option>
                <option value="minimal">极简线条</option>
              </select>
            </label>
            <label class="select-row">
              图片样式
              <select :value="settings.imageStyle" @change="store.updateSettings({ imageStyle: ($event.target as HTMLSelectElement).value as any })">
                <option value="default">默认</option>
                <option value="shadow">阴影</option>
                <option value="border">边框</option>
                <option value="rounded">大圆角</option>
              </select>
            </label>
            <label class="toggle-row">
              <span>首行缩进</span>
              <input type="checkbox" :checked="settings.firstLineIndent" @change="store.updateSettings({ firstLineIndent: ($event.target as HTMLInputElement).checked })" />
            </label>
            <label class="toggle-row">
              <span>代码行号</span>
              <input type="checkbox" :checked="settings.codeLineNumber" @change="store.updateSettings({ codeLineNumber: ($event.target as HTMLInputElement).checked })" />
            </label>
          </div>

          <div class="setting-group">
            <h3>本地草稿</h3>
            <div v-for="draft in drafts" :key="draft.id" class="draft-item">
              <button class="draft-load" type="button" @click="store.loadDraft(draft.id)">
                <strong>{{ draft.title }}</strong>
                <small>{{ formatDraftTime(draft.updatedAt) }}</small>
              </button>
              <button class="draft-delete" type="button" title="删除草稿" @click="deleteDraft(draft.id, draft.title)">删除</button>
            </div>
            <p v-if="drafts.length === 0" class="hint">点击"保存草稿"后，最近 10 篇会保存在本机。</p>
          </div>
        </div>
      </aside>
    </section>
  </main>
</template>
