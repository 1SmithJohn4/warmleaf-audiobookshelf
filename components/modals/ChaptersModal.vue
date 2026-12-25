<template>
  <modals-modal v-model="show" :width="400" max-width="92%" height="100%">
    <template #outer>
      <div v-if="currentChapter" class="absolute top-10 left-5 z-40 pt-1" style="max-width: 80%">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ chapters.length }} {{ $strings.LabelChapters }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div ref="container" class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] pb-6" style="max-height: 76%" @click.stop>
        <div class="sticky top-0 z-10 backdrop-blur-xl border-b border-fg/10 transition-shadow px-5 pt-3 pb-3" :class="{ 'shadow-sm': isScrolled }" style="background: var(--glass-bg-strong)">
          <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
          <div class="grid grid-cols-[1fr_auto_auto] gap-2">
            <div>
              <p class="text-fg-muted text-xs font-semibold uppercase tracking-wider">{{ $strings.LabelChapters }}</p>
            </div>
            <div class="text-right" style="min-width: 60px">
              <p class="text-fg-muted text-xs font-semibold uppercase tracking-wider">{{ $strings.LabelStart }}</p>
            </div>
            <div class="text-right" style="min-width: 60px">
              <p class="text-fg-muted text-xs font-semibold uppercase tracking-wider">{{ $strings.LabelDuration }}</p>
            </div>
          </div>
        </div>
        <ul class="h-full w-full divide-y divide-border/50" role="listbox" aria-labelledby="listbox-label">
          <li v-for="chapter in chapters" :key="chapter.id" :id="`chapter-row-${chapter.id}`" class="text-fg select-none relative cursor-pointer transition-colors" :class="currentChapterId === chapter.id ? 'bg-terracotta-soft/70' : 'hover:bg-secondary/60'" role="option" @click="clickedOption(chapter)">
            <div class="grid grid-cols-[1fr_auto_auto] gap-2 px-5 py-3.5 items-start">
              <p class="line-clamp-2 text-sm" :class="currentChapterId === chapter.id ? 'font-serif font-semibold text-terracotta' : 'font-normal text-fg'">{{ chapter.title }}</p>
              <div class="text-right" style="min-width: 60px">
                <span class="font-mono tabular-nums text-fg-muted text-xs">{{ $secondsToTimestamp(chapter.start / _playbackRate) }}</span>
              </div>
              <div class="text-right" style="min-width: 60px">
                <span class="font-mono tabular-nums text-fg-muted text-xs">{{ $secondsToTimestamp(Math.max(0, chapter.end - chapter.start) / _playbackRate) }}</span>
              </div>
            </div>

            <div v-show="chapter.id === currentChapterId" class="w-1 h-full absolute top-0 left-0 bg-terracotta" />
          </li>
        </ul>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean,
    chapters: {
      type: Array,
      default: () => []
    },
    currentChapter: {
      type: Object,
      default: () => null
    },
    playbackRate: Number
  },
  data() {
    return {
      isScrolled: false
    }
  },
  watch: {
    value(newVal) {
      if (newVal) {
        this.$nextTick(this.scrollToChapter)
      }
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
    },
    _playbackRate() {
      if (!this.playbackRate || isNaN(this.playbackRate)) return 1
      return this.playbackRate
    },
    currentChapterId() {
      return this.currentChapter?.id
    },
    currentChapterTitle() {
      return this.currentChapter?.title || null
    }
  },
  methods: {
    clickedOption(chapter) {
      this.$emit('select', chapter)
    },
    scrollToChapter() {
      if (!this.currentChapterId) return

      const container = this.$refs.container
      if (container) {
        const currChapterEl = document.getElementById(`chapter-row-${this.currentChapterId}`)
        if (currChapterEl) {
          const offsetTop = currChapterEl.offsetTop
          const containerHeight = container.clientHeight
          container.scrollTo({ top: offsetTop - containerHeight / 2 })
        }
      }
    },
    handleScroll() {
      const container = this.$refs.container
      if (container) {
        this.isScrolled = container.scrollTop > 0
      }
    }
  },
  mounted() {
    const container = this.$refs.container
    if (container) {
      container.addEventListener('scroll', this.handleScroll)
    }
  },
  beforeDestroy() {
    const container = this.$refs.container
    if (container) {
      container.removeEventListener('scroll', this.handleScroll)
    }
  }
}
</script>
