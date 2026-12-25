<template>
  <modals-modal v-model="show" @input="modalInput" :width="280" height="100%">
    <template #outer>
      <div class="absolute top-10 left-5 z-40">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ $strings.LabelPlaybackSpeed }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] px-5 pt-3 pb-8" style="max-height: 76%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-4"></div>
        <div class="grid grid-cols-3 gap-2.5 mb-4" role="listbox" aria-labelledby="listbox-label">
          <button
            v-for="rate in rates"
            :key="rate"
            type="button"
            role="option"
            class="py-2.5 rounded-2xl font-mono text-sm font-semibold transition-all active:scale-95"
            :class="rate === selected ? 'bg-terracotta text-white shadow-sm' : 'bg-secondary text-fg hover:bg-bg-hover'"
            @click="clickedOption(rate)"
          >
            {{ rate }}x
          </button>
        </div>
        <div class="flex items-center justify-center py-3 px-2 rounded-2xl bg-secondary border border-border/60">
          <button :disabled="!canDecrement" @click="decrement" class="icon-num-btn w-9 h-9 text-fg rounded-xl bg-primary border border-border flex items-center justify-center active:scale-95 transition-transform">
            <span class="material-symbols text-lg">remove</span>
          </button>
          <div class="w-24 text-center">
            <p class="text-2xl font-mono font-semibold text-terracotta">{{ playbackRate }}<span class="text-base ml-0.5">x</span></p>
          </div>
          <button :disabled="!canIncrement" @click="increment" class="icon-num-btn w-9 h-9 text-fg rounded-xl bg-primary border border-border flex items-center justify-center active:scale-95 transition-transform">
            <span class="material-symbols text-lg">add</span>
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
    playbackRate: Number
  },
  data() {
    return {
      currentPlaybackRate: 0,
      MIN_SPEED: 0.5,
      MAX_SPEED: 10
    }
  },
  watch: {
    show(newVal) {
      if (newVal) {
        this.currentPlaybackRate = this.selected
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
    selected: {
      get() {
        return this.playbackRate
      },
      set(val) {
        this.$emit('update:playbackRate', val)
      }
    },
    rates() {
      return [0.5, 1, 1.2, 1.5, 1.7, 2, 3]
    },
    canIncrement() {
      return this.playbackRate + 0.1 <= this.MAX_SPEED
    },
    canDecrement() {
      return this.playbackRate - 0.1 >= this.MIN_SPEED
    }
  },
  methods: {
    increment() {
      if (this.selected + 0.1 > this.MAX_SPEED) return
      var newPlaybackRate = this.selected + 0.1
      this.selected = Number(newPlaybackRate.toFixed(1))
    },
    decrement() {
      if (this.selected - 0.1 < this.MIN_SPEED) return
      var newPlaybackRate = this.selected - 0.1
      this.selected = Number(newPlaybackRate.toFixed(1))
    },
    modalInput(val) {
      if (!val) {
        if (this.currentPlaybackRate !== this.selected) {
          this.$emit('change', this.selected)
        }
      }
    },
    clickedOption(rate) {
      this.selected = Number(rate)
      this.show = false
      this.$emit('change', Number(rate))
    }
  },
  mounted() {}
}
</script>

<style>
button.icon-num-btn:disabled {
  cursor: not-allowed;
}
button.icon-num-btn:disabled::before {
  background-color: rgba(0, 0, 0, 0.2);
}
button.icon-num-btn:disabled span {
  color: #777;
}
</style>
