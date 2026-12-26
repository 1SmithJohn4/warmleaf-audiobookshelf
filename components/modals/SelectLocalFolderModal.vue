<template>
  <modals-modal v-model="show" max-width="100%" height="100%">
    <template #outer>
      <div class="absolute top-10 left-5 z-40" style="max-width: 75%">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ $strings.HeaderSelectDownloadLocation }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div ref="container" class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] px-3 pt-3 pb-8" style="max-height: 76%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
        <ul class="h-full w-full space-y-1" role="listbox" aria-labelledby="listbox-label">
          <template v-for="folder in localFolders">
            <li :key="folder.id" :id="`folder-${folder.id}`" class="liquid-press text-fg select-none relative py-4 px-4 rounded-2xl hover:bg-fg/5 cursor-pointer flex items-center gap-3" role="option" @click="clickedOption(folder)">
              <div class="h-9 w-9 rounded-xl bg-terracotta-soft text-terracotta flex items-center justify-center shrink-0">
                <span class="material-symbols fill text-xl">folder</span>
              </div>
              <p class="font-medium block truncate text-sm text-fg">{{ folder.name }}</p>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  data() {
    return {
      localFolders: []
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.$nextTick(this.init)
      }
    }
  },
  computed: {
    show: {
      get() {
        return this.$store.state.globals.showSelectLocalFolderModal
      },
      set(val) {
        this.$store.commit('globals/setShowSelectLocalFolderModal', val)
      }
    },
    modalData() {
      return this.$store.state.globals.localFolderSelectData || {}
    },
    callback() {
      return this.modalData.callback
    },
    mediaType() {
      return this.modalData.mediaType
    }
  },
  methods: {
    clickedOption(folder) {
      this.show = false
      if (!this.callback) {
        console.error('Callback not set')
        return
      }
      this.callback(folder)
    },
    async init() {
      const localFolders = (await this.$db.getLocalFolders()) || []

      if (!localFolders.some((lf) => lf.id === `internal-${this.mediaType}`)) {
        localFolders.push({
          id: `internal-${this.mediaType}`,
          name: this.$strings.LabelInternalAppStorage,
          mediaType: this.mediaType
        })
      }
      this.localFolders = localFolders.filter((lf) => lf.mediaType == this.mediaType)
    }
  },
  mounted() {}
}
</script>
