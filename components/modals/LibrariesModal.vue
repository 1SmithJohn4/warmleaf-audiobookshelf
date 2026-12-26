<template>
  <modals-modal v-model="show" :width="420" :processing="processing" max-width="100%" height="100%">
    <template #outer>
      <div class="absolute top-10 left-5 z-40" style="max-width: 75%">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ $strings.HeaderLibraries }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full rounded-t-[32px] px-4 pt-3 pb-7 overflow-y-auto" style="max-height: 78%" @click.stop>
        <!-- Grab handle -->
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>

        <!-- Sheet Header + Manage Hidden Toggle -->
        <div class="flex items-center justify-between px-2 pb-3 mb-2 border-b border-fg/10">
          <div class="flex items-center gap-2">
            <h2 class="font-serif text-base font-semibold text-fg">{{ $strings.HeaderLibraries }}</h2>
            <span class="px-2 py-0.5 rounded-full bg-fg/5 text-fg-muted text-[11px] font-mono">{{ visibleLibraries.length }}</span>
          </div>
          <button
            type="button"
            class="liquid-press px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 transition-colors"
            :class="manageMode ? 'bg-terracotta text-white' : 'bg-fg/5 text-fg-muted hover:text-fg'"
            @click="toggleManageMode"
          >
            <span class="material-symbols text-sm">{{ manageMode ? 'check' : 'visibility_off' }}</span>
            <span>{{ manageMode ? '完成' : '管理隐藏' }}</span>
          </button>
        </div>

        <!-- Library List -->
        <ul class="w-full space-y-1.5" role="listbox" aria-labelledby="listbox-label">
          <li
            v-for="library in displayedLibraries"
            :key="library.id"
            class="liquid-press select-none relative rounded-2xl px-3.5 py-3 cursor-pointer flex items-center gap-3 transition-all"
            :class="[
              !manageMode && currentLibraryId === library.id ? 'bg-terracotta-soft/85 text-terracotta font-semibold' : 'hover:bg-fg/5 text-fg',
              manageMode && isHidden(library.id) ? 'opacity-50' : ''
            ]"
            role="option"
            @click="onRowClick(library)"
          >
            <div
              class="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors"
              :class="!manageMode && currentLibraryId === library.id ? 'bg-terracotta text-white shadow-sm' : 'bg-fg/5 text-fg-muted'"
            >
              <ui-library-icon :icon="library.icon" :size="4" font-size="base" />
            </div>

            <span class="block truncate text-sm flex-1" :class="!manageMode && currentLibraryId === library.id ? 'font-serif font-semibold' : 'font-medium'">
              {{ library.name }}
            </span>

            <!-- Normal Mode: Active check icon -->
            <span v-if="!manageMode && currentLibraryId === library.id" class="material-symbols fill text-terracotta text-xl shrink-0">check_circle</span>

            <!-- Manage Mode: Hide/Show eye button -->
            <button
              v-if="manageMode"
              type="button"
              class="h-8 px-2.5 rounded-full text-xs font-medium flex items-center gap-1 shrink-0 transition-colors"
              :class="isHidden(library.id) ? 'bg-fg/10 text-fg-muted' : 'bg-sage/15 text-sage'"
              @click.stop="toggleHideLibrary(library.id)"
            >
              <span class="material-symbols text-sm">{{ isHidden(library.id) ? 'visibility_off' : 'visibility' }}</span>
              <span>{{ isHidden(library.id) ? '已隐藏' : '显示' }}</span>
            </button>
          </li>
        </ul>

        <!-- Hint when some libraries are hidden -->
        <div v-if="!manageMode && hiddenCount > 0" class="mt-3 pt-2.5 border-t border-fg/10 flex items-center justify-between px-2 text-xs text-fg-muted">
          <span>已隐藏 {{ hiddenCount }} 个媒体库</span>
          <button type="button" class="text-terracotta font-medium hover:underline" @click="manageMode = true">恢复/管理</button>
        </div>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  data() {
    return {
      processing: false,
      manageMode: false,
      hiddenLibraryIds: []
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.manageMode = false
        this.loadHiddenLibraries()
      }
    }
  },
  computed: {
    show: {
      get() {
        return this.$store.state.libraries.showModal
      },
      set(val) {
        this.$store.commit('libraries/setShowModal', val)
      }
    },
    currentLibraryId() {
      return this.$store.state.libraries.currentLibraryId
    },
    libraries() {
      return this.$store.state.libraries.libraries || []
    },
    visibleLibraries() {
      return this.libraries.filter((lib) => lib.id === this.currentLibraryId || !this.hiddenLibraryIds.includes(lib.id))
    },
    displayedLibraries() {
      return this.manageMode ? this.libraries : this.visibleLibraries
    },
    hiddenCount() {
      return this.libraries.filter((lib) => this.hiddenLibraryIds.includes(lib.id) && lib.id !== this.currentLibraryId).length
    }
  },
  methods: {
    async loadHiddenLibraries() {
      this.hiddenLibraryIds = await this.$localStore.getHiddenLibraryIds()
    },
    isHidden(id) {
      return this.hiddenLibraryIds.includes(id)
    },
    async toggleManageMode() {
      await this.$hapticsImpact()
      this.manageMode = !this.manageMode
    },
    async toggleHideLibrary(id) {
      await this.$hapticsImpact()
      if (id === this.currentLibraryId) {
        this.$toast.info('当前正在使用的媒体库无法隐藏')
        return
      }
      const next = this.isHidden(id)
        ? this.hiddenLibraryIds.filter((hid) => hid !== id)
        : [...this.hiddenLibraryIds, id]
      this.hiddenLibraryIds = next
      await this.$localStore.setHiddenLibraryIds(next)
    },
    async onRowClick(lib) {
      if (this.manageMode) {
        await this.toggleHideLibrary(lib.id)
        return
      }
      await this.clickedOption(lib)
    },
    async clickedOption(lib) {
      await this.$hapticsImpact()
      this.show = false
      if (lib.id === this.currentLibraryId) return
      await this.$store.dispatch('libraries/fetch', lib.id)
      this.$eventBus.$emit('library-changed', lib.id)
      this.$localStore.setLastLibraryId(lib.id)
    }
  },
  mounted() {
    this.loadHiddenLibraries()
  }
}
</script>
