<template>
  <modals-modal v-model="show" :width="200" height="100%">
    <template #outer>
      <div class="absolute top-8 left-4 z-40">
        <p class="text-white text-2xl truncate">{{ $strings.HeaderSleepTimer }}</p>
      </div>
    </template>

    <div
      class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center"
      @click="
        show = false
        manualTimerModal = false
      "
    >
      <div class="liquid-glass-sheet w-full rounded-t-[32px] px-4 pt-3 pb-7 overflow-y-auto" style="max-height: 75%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
        <div class="flex items-center gap-2 px-2 pb-3 mb-2 border-b border-fg/10">
          <button v-if="manualTimerModal" type="button" class="liquid-press h-8 w-8 rounded-full bg-fg/5 flex items-center justify-center text-fg" @click="manualTimerModal = false">
            <span class="material-symbols text-lg">arrow_back</span>
          </button>
          <h2 class="font-serif text-base font-semibold text-fg">{{ $strings.HeaderSleepTimer }}</h2>
        </div>

        <div v-if="manualTimerModal" class="px-2 py-2 space-y-4">
          <div class="flex items-center justify-between bg-fg/5 rounded-2xl p-2">
            <button type="button" class="liquid-press w-11 h-11 rounded-xl bg-primary border border-border/60 flex items-center justify-center text-fg" @click="decreaseManualTimeout">
              <span class="material-symbols">remove</span>
            </button>
            <p class="text-2xl font-mono font-semibold text-fg">{{ manualTimeoutMin }} <span class="text-sm font-normal text-fg-muted">min</span></p>
            <button type="button" class="liquid-press w-11 h-11 rounded-xl bg-primary border border-border/60 flex items-center justify-center text-fg" @click="increaseManualTimeout">
              <span class="material-symbols">add</span>
            </button>
          </div>
          <ui-btn color="accent" class="w-full" @click="clickedOption(manualTimeoutMin)">{{ $strings.ButtonSetTimer }}</ui-btn>
        </div>

        <div v-else class="space-y-1.5">
          <div class="grid grid-cols-3 gap-2 mb-2">
            <button
              v-for="timeout in timeouts"
              :key="timeout"
              type="button"
              class="liquid-press py-3 rounded-2xl bg-fg/5 hover:bg-terracotta-soft hover:text-terracotta text-fg font-mono text-sm font-medium transition-colors"
              @click="clickedOption(timeout)"
            >
              {{ timeout }} min
            </button>
          </div>
          <button type="button" class="liquid-press w-full py-3 px-4 rounded-2xl bg-fg/5 hover:bg-terracotta-soft hover:text-terracotta text-fg text-sm font-medium flex items-center justify-center gap-2 transition-colors" @click="clickedChapterOption">
            <span class="material-symbols text-lg text-terracotta">bookmark_flag</span>
            <span>{{ $strings.LabelEndOfChapter }}</span>
          </button>
          <button type="button" class="liquid-press w-full py-3 px-4 rounded-2xl bg-fg/5 hover:bg-terracotta-soft hover:text-terracotta text-fg text-sm font-medium flex items-center justify-center gap-2 transition-colors" @click="manualTimerModal = true">
            <span class="material-symbols text-lg text-fg-muted">tune</span>
            <span>{{ $strings.LabelCustomTime }}</span>
          </button>
        </div>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean
  },
  data() {
    return {
      manualTimerModal: null,
      manualTimeoutMin: 1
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
    timeouts() {
      return [5, 10, 15, 30, 45, 60, 90]
    }
  },
  methods: {
    async clickedChapterOption() {
      await this.$hapticsImpact()
      this.show = false
      this.$nextTick(() => this.$emit('change', 0))
    },
    async clickedOption(timeoutMin) {
      await this.$hapticsImpact()
      const timeout = timeoutMin * 1000 * 60
      this.show = false
      this.manualTimerModal = false
      this.$nextTick(() => this.$emit('change', timeout))
    },
    async increaseManualTimeout() {
      await this.$hapticsImpact()
      this.manualTimeoutMin++
    },
    async decreaseManualTimeout() {
      await this.$hapticsImpact()
      if (this.manualTimeoutMin > 1) this.manualTimeoutMin--
    }
  },
  mounted() {}
}
</script>
