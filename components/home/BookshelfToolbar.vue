<template>
  <div class="w-full relative z-20 px-3 pt-1 pb-2">
    <div id="bookshelf-toolbar" class="liquid-glass rounded-2xl w-full h-11 px-3 flex items-center gap-1.5">
      <div class="flex items-center w-full text-sm gap-1">
        <p v-show="!selectedSeriesName" class="font-serif font-semibold text-fg text-sm tracking-wide truncate">{{ $formatNumber(totalEntities) }} {{ entityTitle }}</p>
        <p v-show="selectedSeriesName" class="font-serif font-semibold text-fg text-sm truncate">{{ selectedSeriesName }} <span class="text-fg-muted font-sans font-normal">({{ $formatNumber(totalEntities) }})</span></p>
        <div class="flex-grow" />
        <nuxt-link v-if="!isPodcast && page === 'library'" to="/bookshelf/collections" class="liquid-press px-2 py-1 rounded-lg text-[11px] font-medium text-fg-muted hover:text-fg hover:bg-secondary/60 whitespace-nowrap">合集</nuxt-link>
        <nuxt-link v-if="!isPodcast && page === 'library'" to="/bookshelf/authors" class="liquid-press px-2 py-1 rounded-lg text-[11px] font-medium text-fg-muted hover:text-fg hover:bg-secondary/60 whitespace-nowrap">作者</nuxt-link>
        <button v-if="page == 'library' || seriesBookPage" type="button" class="liquid-press h-8 w-8 rounded-full flex items-center justify-center text-fg-muted hover:bg-secondary/70 hover:text-fg transition-colors" @click="changeView">
          <span class="material-symbols text-xl">{{ !bookshelfListView ? 'view_list' : 'grid_view' }}</span>
        </button>
        <template v-if="page === 'library'">
          <button type="button" class="liquid-press relative h-8 w-8 rounded-full flex items-center justify-center transition-colors" :class="hasFilters ? 'bg-terracotta-soft text-terracotta' : 'text-fg-muted hover:bg-secondary/70 hover:text-fg'" @click="showFilterModal = true">
            <span class="material-symbols text-xl">filter_alt</span>
            <div v-show="hasFilters" class="absolute top-1 right-1 w-2 h-2 rounded-full bg-terracotta shadow-sm pointer-events-none" />
          </button>
          <button type="button" class="liquid-press h-8 w-8 rounded-full flex items-center justify-center text-fg-muted hover:bg-secondary/70 hover:text-fg transition-colors" @click="showSortModal = true">
            <span class="material-symbols text-xl">sort</span>
          </button>
        </template>
        <button v-if="seriesBookPage" type="button" class="liquid-press h-8 w-8 rounded-full flex items-center justify-center text-fg-muted hover:bg-secondary/70 hover:text-fg transition-colors" @click="downloadSeries">
          <span class="material-symbols text-xl">download</span>
        </button>
        <button v-if="(page == 'library' && isBookLibrary) || seriesBookPage" type="button" class="liquid-press h-8 w-8 rounded-full flex items-center justify-center text-fg-muted hover:bg-secondary/70 hover:text-fg transition-colors" @click="showMoreMenuDialog = true">
          <span class="material-symbols text-xl">more_vert</span>
        </button>
      </div>
    </div>

    <modals-order-modal v-model="showSortModal" :order-by.sync="settings.mobileOrderBy" :descending.sync="settings.mobileOrderDesc" @change="updateOrder" />
    <modals-filter-modal v-model="showFilterModal" :filter-by.sync="settings.mobileFilterBy" @change="updateFilter" />
    <modals-dialog v-model="showMoreMenuDialog" :items="menuItems" @action="clickMenuAction" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      showSortModal: false,
      showFilterModal: false,
      settings: {},
      totalEntities: 0,
      showMoreMenuDialog: false
    }
  },
  computed: {
    bookshelfListView: {
      get() {
        return this.$store.state.globals.bookshelfListView
      },
      set(val) {
        this.$localStore.setBookshelfListView(val)
        this.$store.commit('globals/setBookshelfListView', val)
      }
    },
    currentLibraryMediaType() {
      return this.$store.getters['libraries/getCurrentLibraryMediaType']
    },
    isBookLibrary() {
      return this.currentLibraryMediaType === 'book'
    },
    hasFilters() {
      return this.$store.getters['user/getUserSetting']('mobileFilterBy') !== 'all'
    },
    page() {
      var routeName = this.$route.name || ''
      return routeName.split('-')[1]
    },
    seriesBookPage() {
      return this.$route.name == 'bookshelf-series-id'
    },
    routeQuery() {
      return this.$route.query || {}
    },
    entityTitle() {
      if (this.page === 'library') {
        return this.isPodcast ? this.$strings.LabelPodcasts : this.$strings.LabelBooks
      } else if (this.page === 'playlists') {
        return this.$strings.ButtonPlaylists
      } else if (this.page === 'series') {
        return this.$strings.LabelSeries
      } else if (this.page === 'collections') {
        return this.$strings.ButtonCollections
      } else if (this.page === 'authors') {
        return this.$strings.LabelAuthors
      }
      return ''
    },
    selectedSeriesName() {
      if (this.page === 'series' && this.$route.params.id && this.$store.state.globals.series) {
        return this.$store.state.globals.series.name
      }
      return null
    },
    isPodcast() {
      return this.$store.getters['libraries/getCurrentLibraryMediaType'] === 'podcast'
    },
    menuItems() {
      if (!this.isBookLibrary) return []

      if (this.seriesBookPage) {
        return [
          {
            text: this.$strings.LabelCollapseSeries,
            value: 'collapse_subseries',
            icon: this.settings.collapseBookSeries ? 'check_box' : 'check_box_outline_blank'
          }
        ]
      } else {
        return [
          {
            text: this.$strings.LabelCollapseSeries,
            value: 'collapse_series',
            icon: this.settings.collapseSeries ? 'check_box' : 'check_box_outline_blank'
          }
        ]
      }
    }
  },
  methods: {
    clickMenuAction(action) {
      this.showMoreMenuDialog = false
      if (action === 'collapse_series') {
        this.settings.collapseSeries = !this.settings.collapseSeries
        this.saveSettings()
      } else if (action === 'collapse_subseries') {
        this.settings.collapseBookSeries = !this.settings.collapseBookSeries
        this.saveSettings()
      }
    },
    updateOrder() {
      this.saveSettings()
    },
    updateFilter() {
      this.saveSettings()
    },
    saveSettings() {
      this.$store.dispatch('user/updateUserSettings', this.settings)
    },
    async init() {
      this.bookshelfListView = await this.$localStore.getBookshelfListView()
      this.settings = { ...this.$store.state.user.settings }
      this.bookshelfReady = true
    },
    settingsUpdated(settings) {
      for (const key in settings) {
        this.settings[key] = settings[key]
      }
    },
    setTotalEntities(total) {
      this.totalEntities = total
    },
    async changeView() {
      this.bookshelfListView = !this.bookshelfListView
      await this.$hapticsImpact()
    },
    downloadSeries() {
      console.log('Download Series click')
      this.$eventBus.$emit('download-series-click')
    }
  },
  mounted() {
    this.init()
    this.$eventBus.$on('bookshelf-total-entities', this.setTotalEntities)
    this.$eventBus.$on('user-settings', this.settingsUpdated)
  },
  beforeDestroy() {
    this.$eventBus.$off('bookshelf-total-entities', this.setTotalEntities)
    this.$eventBus.$off('user-settings', this.settingsUpdated)
  }
}
</script>

<style>
#bookshelf-toolbar {
  box-shadow: none;
}
</style>
