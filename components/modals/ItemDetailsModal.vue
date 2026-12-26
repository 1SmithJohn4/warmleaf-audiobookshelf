<template>
  <modals-modal v-model="show" :width="400" height="100%">
    <template #outer>
      <div class="absolute top-11 left-4 z-40">
        <p class="text-white text-2xl truncate">{{ $strings.HeaderDetails }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full rounded-t-[32px] px-5 pt-3 pb-7 overflow-y-auto" style="max-height: 75%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
        <h2 class="font-serif text-base font-semibold text-fg pb-3 mb-3 border-b border-fg/10">{{ $strings.HeaderDetails }}</h2>

        <p class="font-serif text-base font-semibold text-fg mb-3">{{ mediaMetadata.title }}</p>

        <div class="space-y-2.5 text-sm">
          <div v-if="size" class="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-fg/5">
            <span class="text-fg-muted">{{ $strings.LabelSize }}</span>
            <span class="font-mono text-fg font-medium">{{ $bytesPretty(size) }}</span>
          </div>

          <div class="px-3.5 py-2.5 rounded-2xl bg-fg/5">
            <div class="text-xs text-fg-muted mb-1">ID</div>
            <p class="text-xs font-mono text-fg break-all select-text">{{ _libraryItem.id }}</p>
          </div>
        </div>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean,
    libraryItem: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {}
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    _libraryItem() {
      return this.libraryItem || {}
    },
    media() {
      return this._libraryItem.media || {}
    },
    mediaMetadata() {
      return this.media.metadata || {}
    },
    size() {
      return this.media.size
    }
  },
  methods: {},
  mounted() {}
}
</script>
