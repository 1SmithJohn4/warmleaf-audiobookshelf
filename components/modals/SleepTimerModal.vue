<template>
  <modals-modal v-model="show" :width="280" height="100%">
    <template #outer>
      <div class="absolute top-10 left-5 z-40">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ $strings.HeaderSleepTimer }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] px-5 pt-3 pb-8" style="max-height: 76%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-4"></div>
        <div v-if="manualTimerModal" class="p-1">
          <div class="flex items-center mb-4 cursor-pointer text-fg-muted hover:text-fg" @click="manualTimerModal = false">
            <span class="material-symbols text-2xl">arrow_back</span>
            <span class="ml-1 text-sm font-medium">{{ $strings.LabelCustomTime }}</span>
          </div>
          <div class="flex my-3 items-center justify-between bg-secondary rounded-2xl p-2 border border-border/60">
            <ui-btn @click="decreaseManualTimeout" class="w-10 h-10 rounded-xl" :padding-x="0" small style="max-width: 40px"><span class="material-symbols text-lg">remove</span></ui-btn>
            <p class="text-2xl font-mono font-semibold text-terracotta text-center">{{ manualTimeoutMin }} min</p>
            <ui-btn @click="increaseManualTimeout" class="w-10 h-10 rounded-xl" :padding-x="0" small style="max-width: 40px"><span class="material-symbols text-lg">add</span></ui-btn>
          </div>
          <ui-btn color="terracotta" @click="clickedOption(manualTimeoutMin)" class="w-full text-white rounded-2xl border-0 mt-2">{{ $strings.ButtonSetTimer }}</ui-btn>
        </div>
        <div v-else-if="!sleepTimerRunning" class="space-y-2" role="listbox" aria-labelledby="listbox-label">
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="timeout in timeouts"
              :key="timeout"
              type="button"
              role="option"
              class="py-3 rounded-2xl bg-secondary hover:bg-bg-hover text-fg font-mono text-sm font-semibold transition-all active:scale-95"
              @click="clickedOption(timeout)"
            >
              {{ timeout }} min
            </button>
          </div>
          <button v-if="currentEndOfChapterTime" type="button" role="option" class="w-full py-3 rounded-2xl bg-terracotta-soft text-terracotta font-semibold text-sm transition-all active:scale-95" @click="clickedChapterOption(timeout)">
            {{ $strings.LabelEndOfChapter }}
          </button>
          <button type="button" role="option" class="w-full py-3 rounded-2xl border border-border text-fg-muted hover:text-fg text-sm font-medium transition-colors" @click="manualTimerModal = true">
            {{ $strings.LabelCustomTime }}
          </button>
        </div>
        <div v-else class="p-1">
          <div class="flex my-3 items-center justify-between bg-sage/10 rounded-2xl p-2 border border-sage/20">
            <ui-btn @click="decreaseSleepTime" class="w-10 h-10 rounded-xl" :padding-x="0" small style="max-width: 40px"><span class="material-symbols text-lg">remove</span></ui-btn>
            <p class="text-2xl font-mono font-semibold text-sage text-center">{{ timeRemainingPretty }}</p>
            <ui-btn @click="increaseSleepTime" class="w-10 h-10 rounded-xl" :padding-x="0" small style="max-width: 40px"><span class="material-symbols text-lg">add</span></ui-btn>
          </div>

          <ui-btn color="error" @click="cancelSleepTimer" class="w-full text-white rounded-2xl border-0 mt-2">{{ isAuto ? $strings.ButtonDisableAutoTimer : $strings.ButtonCancelTimer }}</ui-btn>
        </div>
      </div>
    </div>
  </modals-modal>
</template>

<script>
import { Dialog } from '@capacitor/dialog'

export default {
  props: {
    value: Boolean,
    currentTime: Number,
    sleepTimerRunning: Boolean,
    currentEndOfChapterTime: Number,
    isAuto: Boolean
  },
  data() {
    return {
      manualTimerModal: false,
      manualTimeoutMin: 1
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(val) {
        if (!val) {
          this.manualTimerModal = false
        }
        this.$emit('input', val)
      }
    },
    timeouts() {
      return [5, 10, 15, 30, 45, 60, 90]
    },
    timeRemainingPretty() {
      if (this.currentTime <= 0) return '0:00'
      return this.$secondsToTimestamp(this.currentTime)
    },
    isIos() {
      return this.$platform === 'ios'
    }
  },
  methods: {
    async clickedChapterOption() {
      await this.$hapticsImpact()
      this.show = false
      this.$nextTick(() => this.$emit('change', { time: this.currentEndOfChapterTime * 1000, isChapterTime: true }))
    },
    async clickedOption(timeoutMin) {
      await this.$hapticsImpact()
      const timeout = timeoutMin * 1000 * 60
      this.show = false
      this.manualTimerModal = false
      this.$nextTick(() => this.$emit('change', { time: timeout, isChapterTime: false }))
    },
    async cancelSleepTimer() {
      if (this.isAuto) {
        const { value } = await Dialog.confirm({
          title: this.$strings.HeaderConfirm,
          message: this.$strings.MessageConfirmDisableAutoTimer
        })
        if (!value) return
      }

      await this.$hapticsImpact()
      this.$emit('cancel')
      this.show = false
    },
    async increaseSleepTime() {
      await this.$hapticsImpact()
      this.$emit('increase')
    },
    async decreaseSleepTime() {
      await this.$hapticsImpact()
      this.$emit('decrease')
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
