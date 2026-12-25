<template>
  <modals-modal v-model="show" :width="width" height="100%">
    <template #outer>
      <div v-if="title" class="absolute top-10 left-5 z-40 pt-1 pb-1.5" style="max-width: 80%">
        <p class="text-white font-serif font-semibold text-xl truncate">{{ title }}</p>
      </div>
    </template>

    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div ref="container" class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] px-3 pt-3 pb-8" style="max-height: 76%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
        <ul class="h-full w-full space-y-0.5" role="listbox" aria-labelledby="listbox-label">
          <template v-for="item in itemsToShow">
            <slot :name="item.value" :item="item" :selected="item.value === selected">
              <li :key="item.value" :ref="`item-${item.value}`" class="text-fg select-none relative cursor-pointer rounded-2xl transition-colors" :class="selected === item.value ? 'bg-terracotta-soft text-terracotta font-semibold' : 'hover:bg-secondary'" :style="{ paddingTop: itemPaddingY, paddingBottom: itemPaddingY }" role="option" @click="clickedOption(item.value)">
                <div class="relative flex items-center px-4">
                  <span v-if="item.icon" class="material-symbols text-xl mr-3" :class="selected === item.value ? 'text-terracotta' : 'text-fg-muted'">{{ item.icon }}</span>
                  <p class="block truncate text-sm">{{ item.text }}</p>
                </div>
              </li>
            </slot>
          </template>
        </ul>
      </div>
    </div>
  </modals-modal>
</template>

<script>
export default {
  props: {
    value: Boolean,
    title: String,
    items: {
      type: Array,
      default: () => []
    },
    selected: [String, Number], // optional
    itemPaddingY: {
      type: String,
      default: '16px'
    },
    width: {
      type: [String, Number],
      default: 300
    }
  },
  data() {
    return {}
  },
  watch: {
    show: {
      immediate: true,
      handler(newVal) {
        if (newVal) this.$nextTick(this.init)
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
    itemsToShow() {
      return this.items.map((i) => {
        if (typeof i === 'string') {
          return {
            text: i,
            value: i
          }
        }
        return i
      })
    }
  },
  methods: {
    clickedOption(action) {
      this.$emit('action', action)
    },
    init() {
      if (this.selected && this.$refs[`item-${this.selected}`]?.[0]) {
        // Set scroll position so that selected item is in the center
        const containerOffset = this.$refs.container.offsetTop + this.$refs.container.clientHeight / 2
        const scrollAmount = this.$refs[`item-${this.selected}`][0].offsetTop - containerOffset
        this.$refs.container.scrollTo({
          top: scrollAmount
        })
      }
    }
  },
  mounted() {}
}
</script>
