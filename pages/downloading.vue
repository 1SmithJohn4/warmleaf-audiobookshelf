<template>
  <div class="w-full h-full px-4 overflow-y-auto bg-transparent glass-scroll-pad">
    <div class="flex items-center justify-between mb-4 px-1">
      <h1 class="font-serif text-xl font-semibold text-fg">{{ $strings.HeaderDownloads }}</h1>
      <span class="px-2.5 py-1 rounded-full bg-terracotta-soft text-terracotta text-xs font-mono font-semibold">{{ downloadItemParts.length }}</span>
    </div>

    <div v-if="!downloadItemParts.length" class="liquid-glass rounded-3xl py-12 px-6 text-center text-fg-muted">
      <span class="material-symbols text-4xl opacity-40 mb-2 block">download_done</span>
      <p class="text-sm">No active downloads</p>
    </div>

    <div class="space-y-3">
      <div v-for="itemPart in downloadItemParts" :key="`${itemPart.downloadItemId}-${itemPart.id}`" class="liquid-glass rounded-2xl p-4">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" :class="itemPart.completed ? 'bg-sage/15 text-sage' : 'bg-terracotta-soft text-terracotta'">
            <span v-if="itemPart.completed" class="material-symbols fill text-xl">check_circle</span>
            <span v-else class="font-mono text-xs font-semibold">{{ Math.round(itemPart.progress) }}%</span>
          </div>
          <div class="flex-grow min-w-0">
            <p class="text-sm font-medium text-fg break-all line-clamp-2">{{ itemPart.filename }}</p>
          </div>
        </div>
        <div class="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
          <div class="h-full rounded-full transition-all duration-300" :class="itemPart.completed ? 'bg-sage' : 'bg-terracotta'" :style="{ width: Math.min(100, Math.round(itemPart.progress)) + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {}
  },
  computed: {
    downloadItems() {
      return this.$store.state.globals.itemDownloads
    },
    downloadItemParts() {
      let parts = []
      this.downloadItems.forEach((di) => parts.push(...di.downloadItemParts))
      return parts
    }
  },
  mounted() {},
  beforeDestroy() {}
}
</script>
