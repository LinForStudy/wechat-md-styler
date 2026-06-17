<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { copyRichHtml, downloadHtml } from './clipboard';
import { normalizeEditedHtml, renderMarkdown } from './markdown';
import { useEditorStore } from './stores/editor';
import { getTheme, themes } from './themes';
import type { ThemeId } from './types';

const store = useEditorStore();
const { markdown, settings } = storeToRefs(store);
const fileInput = ref<HTMLInputElement | null>(null);
const preview = ref<HTMLElement | null>(null);
const editedHtml = ref('');
const copyStatus = ref('');
const errorMessage = ref('');

const renderedHtml = computed(() => renderMarkdown(markdown.value, settings.value));
const activeTheme = computed(() => getTheme(settings.value.themeId));
const outputHtml = computed(() => editedHtml.value || renderedHtml.value);
const previewKey = computed(
  () =>
    `${settings.value.themeId}-${settings.value.accentColor}-${settings.value.fontSize}-${settings.value.lineHeight}-${settings.value.paragraphGap}`
);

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
}

function selectTheme(themeId: ThemeId) {
  const theme = getTheme(themeId);
  store.setTheme(theme.id, theme.accent);
}

function syncEditedHtml() {
  editedHtml.value = normalizeEditedHtml(preview.value, renderedHtml.value);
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
    copyStatus.value = mode === 'rich' ? '已复制富文本，可粘贴到公众号后台。' : '浏览器不支持富文本复制，已复制纯文本。';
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
        <button class="icon-button ghost" title="清空编辑器" @click="store.clearMarkdown()">清空</button>
        <button class="icon-button secondary" title="导出 HTML 文件" @click="exportHtml">导出 HTML</button>
        <button class="icon-button primary" title="复制富文本到微信公众号后台" @click="copyToWechat">复制到公众号</button>
      </div>
    </header>

    <section class="status-row" aria-live="polite">
      <span class="privacy-dot"></span>
      <span>本地浏览器实时转换，适合开源发布到 GitHub Pages / Gitee Pages。</span>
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
          <span>{{ markdown.length }} 字符</span>
        </div>
        <textarea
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
            :innerHTML="renderedHtml"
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
                <small>{{ theme.description }}</small>
              </span>
            </button>
          </div>

          <div class="setting-group">
            <h3>排版参数</h3>
            <label>
              字号
              <input
                type="range"
                min="14"
                max="20"
                :value="settings.fontSize"
                @input="store.updateSettings({ fontSize: Number(($event.target as HTMLInputElement).value) })"
              />
              <span>{{ settings.fontSize }}px</span>
            </label>
            <label>
              行距
              <input
                type="range"
                min="1.5"
                max="2.2"
                step="0.05"
                :value="settings.lineHeight"
                @input="store.updateSettings({ lineHeight: Number(($event.target as HTMLInputElement).value) })"
              />
              <span>{{ settings.lineHeight.toFixed(2) }}</span>
            </label>
            <label>
              段间距
              <input
                type="range"
                min="8"
                max="24"
                :value="settings.paragraphGap"
                @input="store.updateSettings({ paragraphGap: Number(($event.target as HTMLInputElement).value) })"
              />
              <span>{{ settings.paragraphGap }}px</span>
            </label>
            <label class="color-row">
              强调色
              <input
                type="color"
                :value="settings.accentColor"
                @input="store.updateSettings({ accentColor: ($event.target as HTMLInputElement).value })"
              />
            </label>
          </div>

          <div class="setting-group">
            <h3>本地设置</h3>
            <label class="toggle-row">
              <input
                type="checkbox"
                :checked="settings.autoSave"
                @change="store.updateSettings({ autoSave: ($event.target as HTMLInputElement).checked })"
              />
              <span>自动暂存当前文章到本机浏览器</span>
            </label>
            <p class="hint">关闭后，文章内容只保留在当前页面内存中；主题和排版参数会本地保存。</p>
          </div>
        </div>
      </aside>
    </section>
  </main>
</template>
