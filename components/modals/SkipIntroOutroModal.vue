<template>
  <modals-modal v-model="show" :width="420" max-width="100%" height="100%">
    <template #outer>
      <div class="absolute top-10 left-5 z-40">
        <p class="text-white font-serif font-semibold text-xl truncate">跳过片头 / 片尾</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full rounded-t-[32px] px-5 pt-3 pb-8 overflow-y-auto" style="max-height: 82%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-4"></div>

        <!-- Scope switcher when opened for a specific book -->
        <div v-if="itemKey" class="flex p-1 rounded-2xl bg-fg/5 border border-border/50 mb-4 text-xs font-medium">
          <button
            type="button"
            class="flex-1 py-2 rounded-xl transition-all"
            :class="scope === 'global' ? 'bg-primary text-terracotta font-semibold shadow-sm' : 'text-fg-muted'"
            @click="switchScope('global')"
          >
            全局默认
          </button>
          <button
            type="button"
            class="flex-1 py-2 rounded-xl transition-all"
            :class="scope === 'item' ? 'bg-primary text-terracotta font-semibold shadow-sm' : 'text-fg-muted'"
            @click="switchScope('item')"
          >
            仅本书生效
          </button>
        </div>

        <!-- Enable toggle -->
        <div class="liquid-glass rounded-2xl px-4 py-3 flex items-center justify-between mb-4">
          <div>
            <p class="text-sm font-semibold text-fg">启用自动跳过</p>
            <p class="text-xs text-fg-muted mt-0.5">{{ scope === 'item' ? '当前书籍使用独立配置' : '应用于未单独设置的所有书籍与播客' }}</p>
          </div>
          <ui-toggle-switch v-model="draft.enabled" />
        </div>

        <!-- Intro section -->
        <div class="mb-5 transition-opacity" :class="draft.enabled ? 'opacity-100' : 'opacity-50'">
          <div class="flex items-center justify-between mb-2 px-1">
            <p class="text-xs font-semibold uppercase tracking-wider text-fg-muted">跳过片头 (秒)</p>
            <span class="font-mono text-sm font-semibold text-terracotta">{{ draft.introSeconds }}s</span>
          </div>
          <div class="flex items-center gap-2 bg-fg/5 rounded-2xl p-2 border border-border/50 mb-2.5">
            <button type="button" class="liquid-press h-10 w-10 rounded-xl bg-primary border border-border flex items-center justify-center text-fg" @click="stepIntro(-5)">
              <span class="material-symbols text-lg">remove</span>
            </button>
            <input
              v-model.number="draft.introSeconds"
              type="number"
              min="0"
              max="600"
              class="flex-1 text-center bg-transparent font-mono text-xl font-semibold text-fg outline-none"
            />
            <button type="button" class="liquid-press h-10 w-10 rounded-xl bg-primary border border-border flex items-center justify-center text-fg" @click="stepIntro(5)">
              <span class="material-symbols text-lg">add</span>
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="sec in presets"
              :key="`intro-${sec}`"
              type="button"
              class="liquid-press px-3 py-1.5 rounded-full font-mono text-xs font-medium transition-colors"
              :class="draft.introSeconds === sec ? 'bg-terracotta text-white' : 'bg-fg/5 text-fg-muted hover:text-fg'"
              @click="draft.introSeconds = sec; draft.enabled = draft.enabled || sec > 0"
            >
              {{ sec }}s
            </button>
          </div>
        </div>

        <!-- Outro section -->
        <div class="mb-6 transition-opacity" :class="draft.enabled ? 'opacity-100' : 'opacity-50'">
          <div class="flex items-center justify-between mb-2 px-1">
            <p class="text-xs font-semibold uppercase tracking-wider text-fg-muted">跳过片尾 (秒)</p>
            <span class="font-mono text-sm font-semibold text-sage">{{ draft.outroSeconds }}s</span>
          </div>
          <div class="flex items-center gap-2 bg-fg/5 rounded-2xl p-2 border border-border/50 mb-2.5">
            <button type="button" class="liquid-press h-10 w-10 rounded-xl bg-primary border border-border flex items-center justify-center text-fg" @click="stepOutro(-5)">
              <span class="material-symbols text-lg">remove</span>
            </button>
            <input
              v-model.number="draft.outroSeconds"
              type="number"
              min="0"
              max="600"
              class="flex-1 text-center bg-transparent font-mono text-xl font-semibold text-fg outline-none"
            />
            <button type="button" class="liquid-press h-10 w-10 rounded-xl bg-primary border border-border flex items-center justify-center text-fg" @click="stepOutro(5)">
              <span class="material-symbols text-lg">add</span>
            </button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="sec in presets"
              :key="`outro-${sec}`"
              type="button"
              class="liquid-press px-3 py-1.5 rounded-full font-mono text-xs font-medium transition-colors"
              :class="draft.outroSeconds === sec ? 'bg-sage text-white' : 'bg-fg/5 text-fg-muted hover:text-fg'"
              @click="draft.outroSeconds = sec; draft.enabled = draft.enabled || sec > 0"
            >
              {{ sec }}s
            </button>
          </div>
        </div>

        <div class="flex gap-2">
          <button
            v-if="scope === 'item' && hasItemOverride"
            type="button"
            class="liquid-press px-4 h-12 rounded-2xl border border-border text-sm font-medium text-fg-muted hover:text-error"
            @click="clearItemOverride"
          >
            恢复全局
          </button>
          <button
            type="button"
            class="liquid-press flex-1 h-12 rounded-2xl bg-terracotta text-white font-semibold text-sm shadow-md"
            @click="save"
          >
            保存设置
          </button>
        </div>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean,
    itemKey: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      scope: 'global',
      hasItemOverride: false,
      draft: {
        enabled: false,
        introSeconds: 0,
        outroSeconds: 0
      },
      presets: [0, 15, 30, 45, 60, 90, 120]
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  },
  watch: {
    value(val) {
      if (val) this.load()
    }
  },
  methods: {
    async load() {
      const globalSettings = await this.$localStore.getSkipSettings()
      if (this.itemKey) {
        const itemSettings = await this.$localStore.getItemSkipSettings(this.itemKey)
        if (itemSettings) {
          this.scope = 'item'
          this.hasItemOverride = true
          this.draft = { ...itemSettings }
          return
        }
      }
      this.scope = 'global'
      this.hasItemOverride = false
      this.draft = { ...globalSettings }
    },
    async switchScope(nextScope) {
      this.scope = nextScope
      if (nextScope === 'item' && this.itemKey) {
        const itemSettings = await this.$localStore.getItemSkipSettings(this.itemKey)
        const globalSettings = await this.$localStore.getSkipSettings()
        this.hasItemOverride = !!itemSettings
        this.draft = { ...(itemSettings || globalSettings) }
      } else {
        this.draft = { ...(await this.$localStore.getSkipSettings()) }
      }
    },
    stepIntro(delta) {
      const val = Math.max(0, Math.min(600, (Number(this.draft.introSeconds) || 0) + delta))
      this.draft.introSeconds = val
      if (val > 0) this.draft.enabled = true
    },
    stepOutro(delta) {
      const val = Math.max(0, Math.min(600, (Number(this.draft.outroSeconds) || 0) + delta))
      this.draft.outroSeconds = val
      if (val > 0) this.draft.enabled = true
    },
    async clearItemOverride() {
      if (!this.itemKey) return
      await this.$localStore.setItemSkipSettings(this.itemKey, null)
      this.hasItemOverride = false
      this.$toast.success('已恢复全局跳过设置')
      this.$emit('saved')
      this.show = false
    },
    async save() {
      await this.$hapticsImpact()
      const clean = {
        enabled: !!this.draft.enabled,
        introSeconds: Math.max(0, Math.min(600, Math.round(Number(this.draft.introSeconds) || 0))),
        outroSeconds: Math.max(0, Math.min(600, Math.round(Number(this.draft.outroSeconds) || 0)))
      }
      if (this.scope === 'item' && this.itemKey) {
        await this.$localStore.setItemSkipSettings(this.itemKey, clean)
        this.hasItemOverride = true
        this.$toast.success('已保存本书跳过设置')
      } else {
        await this.$localStore.setSkipSettings(clean)
        this.$toast.success('已保存全局跳过设置')
      }
      this.$emit('saved', clean)
      this.show = false
    }
  }
}
</script>
