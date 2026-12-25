<template>
  <div class="w-full h-full px-4 overflow-y-auto bg-transparent glass-scroll-pad">
    <!-- Summary Banner -->
    <div class="liquid-glass rounded-3xl p-5 mb-5 flex items-center justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wider text-fg-muted mb-1">{{ $strings.HeaderDownloads }}</p>
        <p class="font-serif text-2xl font-semibold text-fg">{{ localLibraryItems.length }} <span class="text-sm font-sans font-normal text-fg-muted">items</span></p>
      </div>
      <div class="text-right">
        <p class="text-xs text-fg-muted mb-1">{{ $strings.LabelTotalSize }}</p>
        <p class="font-mono text-base font-semibold text-terracotta">
          {{ $bytesPretty(localLibraryItems.reduce((acc, item) => acc + item.size, 0)) }}
        </p>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!localLibraryItems.length" class="liquid-glass rounded-3xl py-12 px-6 text-center text-fg-muted">
      <span class="material-symbols text-4xl opacity-40 mb-2 block">offline_pin</span>
      <p class="text-sm">{{ $strings.HeaderDownloads }} (0)</p>
    </div>

    <!-- Downloaded Items -->
    <div class="w-full space-y-3">
      <template v-for="mediaItem in localLibraryItems">
        <nuxt-link :key="mediaItem.id" :to="`/localMedia/item/${mediaItem.id}`" class="warm-card rounded-2xl p-3 flex items-center gap-3 active:scale-[0.99] transition-transform">
          <div class="w-16 h-16 min-w-16 min-h-16 flex-none bg-secondary rounded-xl overflow-hidden border border-border/50 relative">
            <img v-if="mediaItem.coverPathSrc" :src="mediaItem.coverPathSrc" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center text-fg-muted">
              <span class="material-symbols text-2xl">auto_stories</span>
            </div>
          </div>
          <div class="flex-grow min-w-0">
            <p class="font-serif text-sm font-semibold text-fg truncate">{{ mediaItem.media.metadata.title }}</p>
            <div class="flex items-center gap-2 mt-1">
              <span v-if="mediaItem.mediaType == 'book'" class="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-fg-muted">{{ mediaItem.media.tracks.length }} {{ $strings.LabelTracks }}</span>
              <span v-else-if="mediaItem.mediaType == 'podcast'" class="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-fg-muted">{{ mediaItem.media.episodes.length }} {{ $strings.HeaderEpisodes }}</span>
              <span v-if="mediaItem.size" class="text-[11px] font-mono text-sage font-semibold">{{ $bytesPretty(mediaItem.size) }}</span>
            </div>
          </div>
          <div class="w-8 h-8 flex items-center justify-center rounded-full bg-secondary/70 text-fg-muted shrink-0">
            <span class="material-symbols text-xl">chevron_right</span>
          </div>
        </nuxt-link>
      </template>
    </div>
  </div>
</template>

<script>
import { Capacitor } from '@capacitor/core'

export default {
  data() {
    return {
      localLibraryItems: []
    }
  },
  methods: {
    getSize(item) {
      if (!item || !item.localFiles) return 0
      let size = 0
      for (let i = 0; i < item.localFiles.length; i++) {
        size += item.localFiles[i].size
      }
      return size
    },
    newLocalLibraryItem(item) {
      if (!item) return
      const itemIndex = this.localLibraryItems.findIndex((li) => li.id === item.id)
      const newItemObj = {
        ...item,
        size: this.getSize(item),
        coverPathSrc: item.coverContentUrl ? Capacitor.convertFileSrc(item.coverContentUrl) : null
      }
      if (itemIndex >= 0) {
        this.localLibraryItems.splice(itemIndex, 1, newItemObj)
      } else {
        this.localLibraryItems.push(newItemObj)
      }
    },
    async init() {
      var items = (await this.$db.getLocalLibraryItems()) || []
      this.localLibraryItems = items.map((lmi) => {
        console.log('Local library item', JSON.stringify(lmi))
        return {
          ...lmi,
          size: this.getSize(lmi),
          coverPathSrc: lmi.coverContentUrl ? Capacitor.convertFileSrc(lmi.coverContentUrl) : null
        }
      })
    }
  },
  mounted() {
    this.$eventBus.$on('new-local-library-item', this.newLocalLibraryItem)
    this.init()
  },
  beforeDestroy() {
    this.$eventBus.$off('new-local-library-item', this.newLocalLibraryItem)
  }
}
</script>

