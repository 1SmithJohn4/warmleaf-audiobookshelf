<template>
  <modals-modal v-model="show" max-width="100%" height="100%">
    <template #outer>
      <div v-show="selected !== 'all'" class="absolute top-10 left-5 z-40">
        <button type="button" class="liquid-glass-pill liquid-press px-4 h-10 rounded-full text-sm font-semibold text-terracotta" @click="clearSelected">{{ $strings.ButtonClearFilter }}</button>
      </div>
    </template>
    <div class="w-full h-full overflow-hidden absolute top-0 left-0 flex items-end justify-center" @click="show = false">
      <div class="liquid-glass-sheet w-full overflow-x-hidden overflow-y-auto rounded-t-[32px] px-3 pt-3 pb-8" style="max-height: 76%" @click.stop>
        <div class="w-10 h-1 rounded-full bg-fg/20 mx-auto mb-3"></div>
        <ul v-show="!sublist" class="h-full w-full space-y-1" role="listbox" aria-labelledby="listbox-label">
          <template v-for="item in items">
            <li :key="item.value" class="liquid-press select-none relative py-3.5 px-4 rounded-2xl cursor-pointer flex items-center justify-between transition-colors" :class="item.value === selected ? 'bg-terracotta-soft text-terracotta font-semibold' : 'text-fg hover:bg-fg/5'" role="option" @click="clickedOption(item)">
              <span class="block truncate text-sm">{{ item.text }}</span>
              <span v-if="item.sublist" class="material-symbols text-xl text-fg-muted">chevron_right</span>
              <span v-else-if="item.value === selected" class="material-symbols fill text-lg text-terracotta">check_circle</span>
            </li>
          </template>
        </ul>
        <ul v-show="sublist" class="h-full w-full space-y-1" role="listbox" aria-labelledby="listbox-label">
          <li class="liquid-press text-fg select-none relative py-3 px-3 rounded-2xl cursor-pointer flex items-center gap-2 bg-fg/5 mb-2" role="option" @click="sublist = null">
            <span class="material-symbols text-xl">arrow_back</span>
            <span class="font-medium block truncate text-sm">{{ $strings.ButtonBack }}</span>
          </li>
          <li v-if="!sublistItems.length" class="text-fg-muted select-none relative px-2 py-8 text-center" role="option">
            <span class="text-sm">No {{ sublist }} items</span>
          </li>
          <template v-for="item in sublistItems">
            <li :key="item.value" class="liquid-press select-none relative px-4 py-3 rounded-2xl cursor-pointer flex items-center justify-between transition-colors" :class="`${sublist}.${item.value}` === selected ? 'bg-terracotta-soft text-terracotta font-semibold' : 'text-fg hover:bg-fg/5'" role="option" @click="clickedSublistOption(item.value)">
              <span class="truncate text-sm">{{ item.text }}</span>
              <span v-if="`${sublist}.${item.value}` === selected" class="material-symbols fill text-lg text-terracotta">check_circle</span>
            </li>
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
    filterBy: String
  },
  data() {
    return {
      sublist: null
    }
  },
  watch: {
    show(newVal) {
      if (!newVal) {
        if (this.sublist && !this.selectedItemSublist) this.sublist = null
        if (!this.sublist && this.selectedItemSublist) this.sublist = this.selectedItemSublist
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
        return this.filterBy
      },
      set(val) {
        this.$emit('update:filterBy', val)
      }
    },
    userCanAccessExplicitContent() {
      return this.$store.getters['user/getUserCanAccessExplicitContent']
    },
    bookItems() {
      const items = [
        {
          text: this.$strings.LabelAll,
          value: 'all'
        },
        {
          text: this.$strings.LabelGenre,
          value: 'genres',
          sublist: true
        },
        {
          text: this.$strings.LabelTag,
          value: 'tags',
          sublist: true
        },
        {
          text: this.$strings.LabelSeries,
          value: 'series',
          sublist: true
        },
        {
          text: this.$strings.LabelAuthor,
          value: 'authors',
          sublist: true
        },
        {
          text: this.$strings.LabelNarrator,
          value: 'narrators',
          sublist: true
        },
        {
          text: this.$strings.LabelLanguage,
          value: 'languages',
          sublist: true
        },
        {
          text: this.$strings.LabelProgress,
          value: 'progress',
          sublist: true
        },
        {
          text: this.$strings.LabelEbooks,
          value: 'ebooks',
          sublist: true
        },
        {
          text: this.$strings.ButtonIssues,
          value: 'issues',
          sublist: false
        },
        {
          text: this.$strings.LabelRSSFeedOpen,
          value: 'feed-open',
          sublist: false
        }
      ]

      if (this.userCanAccessExplicitContent) {
        items.push({
          text: this.$strings.LabelExplicit,
          value: 'explicit',
          sublist: false
        })
      }

      return items
    },
    podcastItems() {
      const items = [
        {
          text: this.$strings.LabelAll,
          value: 'all'
        },
        {
          text: this.$strings.LabelGenre,
          value: 'genres',
          sublist: true
        },
        {
          text: this.$strings.LabelTag,
          value: 'tags',
          sublist: true
        },
        {
          text: this.$strings.LabelRSSFeedOpen,
          value: 'feed-open',
          sublist: false
        }
      ]

      if (this.userCanAccessExplicitContent) {
        items.push({
          text: this.$strings.LabelExplicit,
          value: 'explicit',
          sublist: false
        })
      }

      return items
    },
    isPodcast() {
      return this.$store.getters['libraries/getCurrentLibraryMediaType'] === 'podcast'
    },
    items() {
      if (this.isPodcast) return this.podcastItems
      return this.bookItems
    },
    selectedItemSublist() {
      return this.selected && this.selected.includes('.') ? this.selected.split('.')[0] : false
    },
    genres() {
      return this.filterData.genres || []
    },
    tags() {
      return this.filterData.tags || []
    },
    series() {
      return this.filterData.series || []
    },
    authors() {
      return this.filterData.authors || []
    },
    narrators() {
      return this.filterData.narrators || []
    },
    languages() {
      return this.filterData.languages || []
    },
    progress() {
      return [
        {
          id: 'finished',
          name: this.$strings.LabelFinished
        },
        {
          id: 'in-progress',
          name: this.$strings.LabelInProgress
        },
        {
          id: 'not-started',
          name: this.$strings.LabelNotStarted
        },
        {
          id: 'not-finished',
          name: this.$strings.LabelNotFinished
        }
      ]
    },
    ebooks() {
      return [
        {
          id: 'ebook',
          name: this.$strings.LabelHasEbook
        },
        {
          id: 'supplementary',
          name: this.$strings.LabelHasSupplementaryEbook
        }
      ]
    },
    sublistItems() {
      const sublistItems = (this[this.sublist] || []).map((item) => {
        if (typeof item === 'string') {
          return {
            text: item,
            value: this.$encode(item)
          }
        } else {
          return {
            text: item.name,
            value: this.$encode(item.id)
          }
        }
      })
      if (this.sublist === 'series') {
        sublistItems.unshift({
          text: this.$strings.MessageNoSeries,
          value: this.$encode('no-series')
        })
      }
      return sublistItems
    },
    filterData() {
      return this.$store.state.libraries.filterData || {}
    }
  },
  methods: {
    async clearSelected() {
      await this.$hapticsImpact()
      this.selected = 'all'
      this.show = false
      this.$nextTick(() => this.$emit('change', 'all'))
    },
    clickedSublistOption(item) {
      this.clickedOption({ value: `${this.sublist}.${item}` })
    },
    async clickedOption(option) {
      if (option.sublist) {
        this.sublist = option.value
        return
      }

      var val = option.value
      if (this.selected === val) {
        this.show = false
        return
      }
      await this.$hapticsImpact()
      this.selected = val
      this.show = false
      this.$nextTick(() => this.$emit('change', val))
    }
  },
  mounted() {}
}
</script>

<style>
.filter-modal-wrapper {
  max-height: calc(100% - 320px);
}
</style>
